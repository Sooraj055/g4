import { useEffect, useState, type ComponentType } from 'react'
import { weddingData, type SectionId, type WeddingData } from './data/weddingData'
import { coupleDisplay, longDate } from './lib/format'
import { Cover } from './components/opening/Cover'
import { MusicToggle } from './components/navigation/MusicToggle'
import { Gallery } from './components/gallery/Gallery'
import { Hero } from './components/sections/Hero'
import { Welcome } from './components/sections/Welcome'
import { Countdown } from './components/sections/Countdown'
import { Invitation } from './components/sections/Invitation'
import { Ceremony } from './components/sections/Ceremony'
import { Story } from './components/sections/Story'
import { Timeline } from './components/sections/Timeline'
import { RecoveryDay } from './components/sections/RecoveryDay'

const registry: Record<SectionId, ComponentType<{ data: WeddingData; opened?: boolean }>> = {
  hero: Hero,
  welcome: Welcome,
  countdown: Countdown,
  invitation: Invitation,
  ceremony: Ceremony,
  story: Story,
  timeline: Timeline,
  recoveryDay: RecoveryDay,
  gallery: Gallery,
}

export default function App({ data = weddingData }: { data?: WeddingData }) {
  const [opened, setOpened] = useState(false)

  useEffect(() => {
    document.title = `${coupleDisplay(data)} | ${longDate(data.wedding.date, data.wedding.locale)}`
    document.documentElement.lang = data.wedding.locale.split('-')[0]
  }, [data])

  return (
    <>
      <Cover data={data} onOpen={() => setOpened(true)} />
      <main className="invitation">
        {data.sections.map((id) => {
          const Section = registry[id]
          return <Section key={id} data={data} opened={opened} />
        })}
      </main>
      <MusicToggle url={data.extras.musicUrl} started={opened} />
    </>
  )
}
