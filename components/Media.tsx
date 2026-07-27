import ReactPlayer from "react-player"
import BackIcon from "./BackIcon"

const QuoteIcon = () => (
  <svg
    className='w-4 h-4 text-neutral-500 mb-4'
    aria-hidden='true'
    xmlns='http://www.w3.org/2000/svg'
    fill='currentColor'
    viewBox='0 0 18 14'
  >
    <path d='M6 0H2a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h4v1a3 3 0 0 1-3 3H2a1 1 0 0 0 0 2h1a5.006 5.006 0 0 0 5-5V2a2 2 0 0 0-2-2Zm10 0h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h4v1a3 3 0 0 1-3 3h-1a1 1 0 0 0 0 2h1a5.006 5.006 0 0 0 5-5V2a2 2 0 0 0-2-2Z' />
  </svg>
)

const veriteBrassBand = "https://veritenews.org/2025/06/02/nola-musicians-for-palestine-brass-band/"

const links = [
  {
    url: "https://www.theguardian.com/us-news/2024/feb/13/mardi-gras-new-orleans-carnival-palestine",
    title: "“No Mardi Gras mask can hide genocide”: the pro-Palestine activism of this year’s carnival",
    source: "The Guardian · Adria R Walker · 13 Feb 2024",
    quote:
      "“Procession for Palestine” marchers brought Arabic instruments, kites, faux birds, watermelons and other imagery signifying solidarity with Palestine, while select attendees gave speeches about Palestinian people and culture. Overall, Moushabeck said, about 500 people took part in the demonstration.",
  },
  {
    url: veriteBrassBand,
    title: "“Liberation songs”",
    source: "Verite News · Arielle Robinson · 2 Jun 2025",
    quote:
      "Black New Orleanians have been using music as a form of resistance for centuries, from enslaved people gathering to drum in Congo Square to the free and collective improvising of jazz musicians to musicians taking to the streets to protest city ordinances and hip-hop artists using their songs to voice frustrations with the government. Members of the band operate in a way that continues that tradition.",
  },
  {
    url: "https://rhythmpassport.com/daily-discovery-hanoun-brass-band-shamaali-ya-talaeen/",
    title: "Daily Discovery: Hanoun Brass Band – Shamaali / Ya Tal‘aeen",
    source: "Rhythm Passport · 11 Jun 2026",
    quote:
      "During the Ottoman and, later, British occupation of Palestine, Palestinian women developed the mlolah to pass messages through prison walls: a vocal technique that disguises meaning by inserting “la” syllables throughout the lyrics, converting what sounds like a love song into a carrier of news, plans, and coded solidarity for those on the other side. Hanoun Brass Band’s “Shamaali / Ya Tal’aeen,” the second track on their debut album From New Orleans to Palestine, takes two songs from that tradition and plays them through New Orleans brass: trumpets, cornets, trombones, saxophones, sousaphone, and percussions.",
  },
]

const ArrowIcon = () => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    fill='none'
    viewBox='0 0 24 24'
    strokeWidth='1.5'
    stroke='currentColor'
    className='h-8 w-8 pl-2 shrink-0'
  >
    <path
      strokeLinecap='round'
      strokeLinejoin='round'
      d='M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25'
    />
  </svg>
)

const Quote = ({ url, title, source, quote }: { url: string; title: string; source: string; quote: string }) => (
  <div className='py-6 first:pt-2'>
    {/* target=_blank so following a press link doesn't unload the page and stop playback */}
    <a href={url} className='flex items-start gap-1 font-bold underline' target='_blank' rel='noreferrer'>
      <span>{title}</span>
      <ArrowIcon />
    </a>
    <div className='text-sm text-neutral-400 pt-1'>{source}</div>
    <blockquote className='ml-2 full-content:ml-8 p-4 my-3 text-left border-s-4 border-neutral-600 bg-neutral-800'>
      <QuoteIcon />
      <p className='text-sm italic font-medium leading-relaxed text-neutral-100'>{quote}</p>
    </blockquote>
  </div>
)

const videos = [
  {
    url: "https://www.youtube.com/watch?v=SJGui7vqqCY",
    label: "“Tarweedeh” — Mardi Gras 2025",
  },
  {
    url: "https://www.youtube.com/watch?v=BxjYvDB-zs8",
    label: "“Bill Afrah Meddley” — Jan. 6, 2024",
  },
] as const

const VideoItem = ({ url, label }: { url: string; label: string }) => (
  <div className='pb-4 flex justify-center w-full'>
    <div className='grid justify-items-center p-2 w-full'>
      {/* aspect-video holds the 16:9 box; the player just fills it. */}
      <div className='w-full aspect-video'>
        <ReactPlayer width='100%' height='100%' src={url} />
      </div>
      <p className='text-xl pt-2 text-center'>{label}</p>
    </div>
  </div>
)

const Media = () => {
  return (
    <div className='text-neutral-200 grid justify-center'>
      <div className='p-3 bg-neutral-900 text-justify p-4'>
        <div className='py-2 text-3xl font-bold'>Press</div>
        <div className='divide-y divide-neutral-700'>
          {links.map((args, idx) => (
            <Quote key={idx} {...args} />
          ))}
        </div>
        <div className='py-2 pt-6 text-3xl font-bold'>Videos</div>
        <div>
          {videos.map((params, idx) => (
            <VideoItem key={idx} {...params} />
          ))}
        </div>
        <div className='bg-white p-2 text-black justify-center flex rounded-b-xl hover:bg-neutral-200'>
          <button onClick={() => (location.hash = "")} className='cursor-pointer w-full h-full'>
            <BackIcon /> Back
          </button>
        </div>
      </div>
    </div>
  )
}

export default Media
