import { asset } from "@demo-player/components/asset"
import Player, { PlayControls } from "@demo-player/components/Player"
import Bio from "@demo-player/components/Bio"
import Media from "@demo-player/components/Media"
import { useHash } from "@demo-player/components/useHash"

const PlayIcon = () => (
  <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='currentColor' className='w-8 h-8 mr-3'>
    <path
      fillRule='evenodd'
      d='M8 15A7 7 0 1 0 8 1a7 7 0 0 0 0 14Zm-.847-9.766A.75.75 0 0 0 6 5.866v4.268a.75.75 0 0 0 1.153.633l3.353-2.134a.75.75 0 0 0 0-1.266L7.153 5.234Z'
      clipRule='evenodd'
    />
  </svg>
)

const MediaIcon = () => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    fill='none'
    viewBox='0 0 24 24'
    strokeWidth={1.5}
    stroke='currentColor'
    className='w-8 h-8 mr-3'
  >
    <path
      strokeLinecap='round'
      strokeLinejoin='round'
      d='M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z'
    />
  </svg>
)

const YoutubeIcon = () => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    height='800'
    width='1200'
    viewBox='-35.20005 -41.33325 305.0671 247.9995'
    className='w-8 h-8 mr-2 inline'
  >
    <path
      d='M229.763 25.817c-2.699-10.162-10.65-18.165-20.748-20.881C190.716 0 117.333 0 117.333 0S43.951 0 25.651 4.936C15.553 7.652 7.6 15.655 4.903 25.817 0 44.236 0 82.667 0 82.667s0 38.429 4.903 56.85C7.6 149.68 15.553 157.681 25.65 160.4c18.3 4.934 91.682 4.934 91.682 4.934s73.383 0 91.682-4.934c10.098-2.718 18.049-10.72 20.748-20.882 4.904-18.421 4.904-56.85 4.904-56.85s0-38.431-4.904-56.85'
      fill='red'
    />
    <path d='M93.333 117.559l61.333-34.89-61.333-34.894z' fill='#fff' />
  </svg>
)

const InstagramIcon = () => (
  <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' className='w-8 h-8 mr-2 inline'>
    <linearGradient id='a' x1='255.531' x2='255.531' y1='117.176' y2='406.065' gradientUnits='userSpaceOnUse'>
      <stop offset='0' stopColor='#ea8928'></stop>
      <stop offset='1' stopColor='#cf2b8f'></stop>
    </linearGradient>
    <path
      fill='url(#a)'
      d='M326.1 104.1H185c-47.9 0-86.9 39-86.9 86.9v141c0 47.9 39 86.9 86.9 86.9h141c47.9 0 86.9-39 86.9-86.9V191c0-47.9-38.9-86.9-86.8-86.9zm58.9 228c0 32.5-26.4 58.9-58.9 58.9H185c-32.5 0-58.9-26.4-58.9-58.9V191c0-32.5 26.4-58.9 58.9-58.9h141c32.5 0 58.9 26.4 58.9 58.9l.1 141.1z'
    ></path>
    <linearGradient id='b' x1='255.531' x2='255.531' y1='117.176' y2='406.065' gradientUnits='userSpaceOnUse'>
      <stop offset='0' stopColor='#ea8928'></stop>
      <stop offset='1' stopColor='#cf2b8f'></stop>
    </linearGradient>
    <path
      fill='url(#b)'
      d='M255.5 180.4c-44.7 0-81.1 36.4-81.1 81.1 0 44.7 36.4 81.1 81.1 81.1s81.1-36.4 81.1-81.1c0-44.7-36.3-81.1-81.1-81.1zm0 134.3c-29.3 0-53.2-23.9-53.2-53.2 0-29.3 23.9-53.2 53.2-53.2s53.2 23.9 53.2 53.2c0 29.4-23.8 53.2-53.2 53.2z'
    ></path>
    <linearGradient id='c' x1='340.043' x2='340.043' y1='117.176' y2='406.065' gradientUnits='userSpaceOnUse'>
      <stop offset='0' stopColor='#ea8928'></stop>
      <stop offset='1' stopColor='#cf2b8f'></stop>
    </linearGradient>
    <path
      fill='url(#c)'
      d='M340 156.7c-5.4 0-10.7 2.2-14.5 6-3.8 3.8-6 9.1-6 14.5s2.2 10.7 6 14.5c3.8 3.8 9.1 6 14.5 6s10.7-2.2 14.5-6c3.8-3.8 6-9.1 6-14.5s-2.2-10.7-6-14.5c-3.8-3.8-9.1-6-14.5-6z'
    ></path>
  </svg>
)

const BioIcon = () => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    fill='none'
    viewBox='0 0 24 24'
    strokeWidth={1.5}
    stroke='currentColor'
    className='w-8 h-8 mr-2'
  >
    <path
      strokeLinecap='round'
      strokeLinejoin='round'
      d='M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25'
    />
  </svg>
)

const Main = () => {
  return (
    <div className='text-neutral-200 grid justify-center w-[100vw] full-content:w-[var(--panel-width)]'>
      <div className='p-3 bg-neutral-900 w-[100vw] full-content:w-[var(--panel-width)] p-4'>
        <h1 className='text-3xl'>Hanoun Brass Band</h1>
        <p className='text-xl'>New Orleans musicians organizing and playing together for a free Palestine 🇵🇸</p>
        <p className='text-xl'>
          <a className='underline' href='https://nolamusicians4palestine.net/'>
            nolamusicians4palestine.net
          </a>
        </p>
      </div>
      <div className='bg-white p-3 grid pl-12 border-b hover:bg-neutral-200'>
        <span className='text-black text-2xl'>
          <button
            onClick={() => {
              location.hash = "biography"
            }}
            className='cursor-pointer flex w-full h-full'
          >
            <BioIcon /> <span className='pt-1'>Press Release</span>
          </button>
        </span>
      </div>
      <div className='bg-white p-3 grid pl-12 border-b hover:bg-neutral-200'>
        <span className='text-black text-2xl'>
          <button onClick={() => (location.hash = "player")} className='cursor-pointer flex w-full h-full'>
            <PlayIcon /> <span className='pt-1'>Listen</span>
          </button>
        </span>
      </div>
      <div className='bg-white p-3 grid pl-12 border-b hover:bg-neutral-200'>
        <span className='text-black text-2xl'>
          <button
            onClick={() => {
              location.hash = "media"
            }}
            className='cursor-pointer flex w-full h-full'
          >
            <MediaIcon /> <span className='pt-1'>Press &amp; Live Videos</span>
          </button>
        </span>
      </div>
      <div className='bg-white p-3 grid pl-12 border-b hover:bg-neutral-200'>
        <span className='text-black text-2xl'>
          <a
            href='https://www.youtube.com/watch?v=byQ7HqHa4Sc'
            className='cursor-pointer flex w-full h-full'
            target='_blank'
            rel='noreferrer'
          >
            <YoutubeIcon /> <span className='pt-1'>Ana Dammi Falastini Studio Video</span>
          </a>
        </span>
      </div>
      <div className='bg-white p-3 grid pl-12 border-b rounded-b-xl hover:bg-neutral-200'>
        <span className='text-black text-2xl'>
          <a
            href='https://www.instagram.com/nolamusicians4palestine/'
            className='cursor-pointer flex w-full h-full'
            target='_blank'
            rel='noreferrer'
          >
            <InstagramIcon /> <span className='pt-1'>@nolamusicians4palestine</span>
          </a>
        </span>
      </div>
    </div>
  )
}

const Panel = () => {
  const showing = useHash()

  const style = {
    gridRowStart: 1,
  }

  return (
    <div className='grid h-screen'>
      <div
        style={{ ...style, backgroundImage: `url(${asset("img/bg.jpg")})` }}
        className='row-span-1 col-start-1 col-span-1 bg-cover blur-sm z-0 w-full h-full'
      ></div>
      <div
        style={style}
        className='row-span-1 col-start-1 col-span-1 z-10 w-full overflow-y-scroll grid place-items-center'
      >
        <div className='w-[100vw] full-content:w-[var(--panel-width)] bg-black'>
          <img
            src={asset("img/main.webp")}
            className='rounded-t-xl object-contain w-screen full-content:w-[var(--panel-width)] max-h-[70vh]'
          />
          <PlayControls />
          <div className='w-[100vw] full-content:w-[var(--panel-width)]'>
            {showing === "" && <Main />}
            {showing === "biography" && <Bio />}
            {showing === "media" && <Media />}
            {showing === "player" && <Player />}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Panel
