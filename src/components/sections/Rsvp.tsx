import { useState, type FormEvent } from 'react'
import type { WeddingData } from '../../data/weddingData'
import { upperDate } from '../../lib/format'
import { Reveal } from '../animations/Reveal'
import { Envelope, SendIcon, Topiary, UsersIcon } from '../decorations/Illustrations'

type Status = 'idle' | 'sending' | 'done' | 'error'

export function Rsvp({ data }: { data: WeddingData }) {
  const { rsvp, wedding } = data
  const [attending, setAttending] = useState<'yes' | 'no'>('yes')
  const [shuttle, setShuttle] = useState<'yes' | 'no'>('yes')
  const [status, setStatus] = useState<Status>('idle')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const payload = {
      name: form.get('name'),
      attending,
      dietary: form.get('dietary'),
      shuttle: rsvp.shuttle.enabled ? shuttle : undefined,
      message: form.get('message'),
    }
    setStatus('sending')
    try {
      if (rsvp.endpoint) {
        const res = await fetch(rsvp.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
        if (!res.ok) throw new Error(String(res.status))
      }
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="section rsvp" id="rsvp">
      <Reveal className="rsvp-head">
        <Envelope />
        <h2 className="display h2" style={{ letterSpacing: '0.12em' }}>{rsvp.title}</h2>
        <hr className="rule" />
        <p className="label" style={{ lineHeight: 1.9 }}>
          {rsvp.deadlineLabel}
          <br />
          <span className="oldnum">{upperDate(rsvp.deadline, wedding.locale)}</span>
        </p>
      </Reveal>

      {status === 'done' ? (
        <div className="thanks" role="status">
          <p className="display" style={{ fontSize: '1.5rem' }}>
            {attending === 'yes' ? rsvp.thankYou : rsvp.thankYouDeclined}
          </p>
        </div>
      ) : (
        <Reveal>
          <form onSubmit={onSubmit} aria-label="RSVP">
            <div className="field">
              <label htmlFor="rsvp-name">Full name *</label>
              <input id="rsvp-name" name="name" className="input" placeholder="Enter your full name" required autoComplete="name" />
            </div>

            <fieldset className="field" style={{ border: 0, padding: 0, margin: '1.7rem 0 0' }}>
              <legend className="q" style={{ padding: 0, marginBottom: '.6rem' }}>Will you be attending? *</legend>
              <label className="radio">
                <input type="radio" name="attending" checked={attending === 'yes'} onChange={() => setAttending('yes')} />
                <span>Joyfully accepts</span>
              </label>
              <label className="radio">
                <input type="radio" name="attending" checked={attending === 'no'} onChange={() => setAttending('no')} />
                <span>Regretfully declines</span>
              </label>
            </fieldset>

            <p className="note"><UsersIcon />{rsvp.adultsOnlyNote}</p>

            {attending === 'yes' && (
              <>
                <div className="field">
                  <label htmlFor="rsvp-diet" className="q big">{rsvp.dietaryPrompt}</label>
                  <textarea id="rsvp-diet" name="dietary" className="area" placeholder="Allergies or dietary requirements" />
                </div>

                {rsvp.shuttle.enabled && (
                  <fieldset className="field" style={{ border: 0, padding: 0, margin: '1.7rem 0 0' }}>
                    <legend className="q big" style={{ padding: 0, marginBottom: '.6rem' }}>{rsvp.shuttle.prompt}</legend>
                    <label className="radio">
                      <input type="radio" name="shuttle" checked={shuttle === 'yes'} onChange={() => setShuttle('yes')} />
                      <span>{rsvp.shuttle.yes}</span>
                    </label>
                    <label className="radio">
                      <input type="radio" name="shuttle" checked={shuttle === 'no'} onChange={() => setShuttle('no')} />
                      <span>{rsvp.shuttle.no}</span>
                    </label>
                  </fieldset>
                )}
              </>
            )}

            <div className="field">
              <label htmlFor="rsvp-msg">{rsvp.messageLabel}</label>
              <textarea id="rsvp-msg" name="message" className="area" placeholder={rsvp.messagePlaceholder} />
            </div>

            {status === 'error' && <p role="alert" className="note" style={{ color: '#9a4a5a' }}>Something went wrong — please try again.</p>}
            <button className="btn" type="submit" disabled={status === 'sending'}>
              <SendIcon /> {status === 'sending' ? '…' : rsvp.submitLabel}
            </button>
          </form>
        </Reveal>
      )}
      <div className="rsvp-corner" style={{ top: '25.5rem' }} aria-hidden><Topiary /></div>
    </section>
  )
}
