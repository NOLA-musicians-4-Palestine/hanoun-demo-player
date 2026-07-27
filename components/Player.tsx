import { asset } from "@demo-player/components/asset"
import { useAudioContext, type Track } from "@demo-player/components/useAudioContext"
import dateFormat from "dateformat"
import { useRef, useEffect, useState, useMemo, useCallback } from "react"
import SVG from "react-inlinesvg"
import BackIcon from "./BackIcon"

const prettyTime = (t: number) => dateFormat(new Date(t * 1000), "MM:ss")

const Track = ({ track }: { track: Track }) => {
  const { play, toggle, playing } = useAudioContext()
  const { name, arabicName, position } = track
  const isPlaying = playing && playing.position === track.position

  const onClick = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      e.preventDefault()

      if (isPlaying) return toggle()

      play(track)
    },
    [play, toggle, isPlaying, track]
  )

  return (
    <li
      onClick={onClick}
      className={`cursor-pointer flex items-center space-x-3 ${
        isPlaying ? "bg-gray-700" : ""
      } hover:bg-gray-500 pt-0.5 pb-0.5 pl-2 h-8`}
    >
      <div className='shrink-0'>{position}</div>
      <div className='flex-1 flex items-center justify-between gap-3 min-w-0'>
        <span className='truncate'>{name}</span>
        <span dir='rtl' className='truncate'>
          {arabicName}
        </span>
      </div>
      <div className='text-xs pr-4'>{prettyTime(track.duration)}</div>
    </li>
  )
}

type PositionEvent = React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>

const draggingUpdateEvents = ["mousemove", "touchmove"] as const
const draggingEndEvents = ["mouseup", "touchend"] as const

const Position = () => {
  const container = useRef<HTMLDivElement>(null)
  const { playing, seek, position } = useAudioContext()
  const dragging = useRef({ status: false, pos: undefined as number | undefined })
  const [width, setWidth] = useState(0)
  const duration = playing?.duration

  const seekPosition = useMemo(() => ({ width: `${100 * width}%` }), [width])

  useEffect(() => {
    if (dragging.current.status) return
    if (!duration) return

    setWidth(position / duration)
  }, [position, duration, dragging])

  const draggingStart = useCallback(
    (e: PositionEvent) => {
      e.preventDefault()
      dragging.current.pos = undefined
      dragging.current.status = true
    },
    [dragging]
  )

  const draggingUpdate = useCallback(
    (e: MouseEvent | TouchEvent) => {
      if (!dragging.current.status) return
      if (!container.current) return
      if (!playing) return

      const x = e instanceof MouseEvent ? e.pageX : e.touches[0].pageX
      const pos = (x - container.current.offsetLeft) / container.current.offsetWidth

      if (pos < 0 || 1 < pos) return

      dragging.current.pos = pos
      setWidth(dragging.current.pos)
    },
    [setWidth, dragging, playing, container]
  )

  const draggingEnds = useCallback(() => {
    if (!dragging.current.status) return
    if (dragging.current.pos === undefined) return

    seek(dragging.current.pos)
    dragging.current.status = false
  }, [seek, dragging])

  const draggingStartEvents = useMemo(
    () => ({
      onMouseDown: draggingStart,
      onTouchStart: draggingStart,
    }),
    [draggingStart]
  )

  useEffect(() => {
    draggingUpdateEvents.forEach(event => window.addEventListener(event, draggingUpdate))
    draggingEndEvents.forEach(event => window.addEventListener(event, draggingEnds))
    return () => {
      draggingUpdateEvents.forEach(event => window.removeEventListener(event, draggingUpdate))
      draggingEndEvents.forEach(event => window.removeEventListener(event, draggingEnds))
    }
  }, [draggingUpdate, draggingEnds, container])

  const onBarClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (dragging.current.status) return
      e.preventDefault()

      const x = e.nativeEvent.pageX
      seek((x - e.currentTarget.offsetLeft) / e.currentTarget.offsetWidth)
    },
    [dragging, seek]
  )

  return (
    <div
      ref={container}
      onClick={onBarClick}
      className={`relative ${playing ? "cursor-pointer" : ""} h-1 bg-gray-200 mx-1 side-player:mx-0 rounded-full`}
    >
      <div
        style={seekPosition}
        {...draggingStartEvents}
        className='absolute h-full bg-green-500 flex items-center min-w-[0.7rem] justify-end'
      >
        <div className='rounded-full w-3 h-3 bg-white shadow-sm'></div>
      </div>
    </div>
  )
}

export const PlayControls = () => {
  const { playing, toggle, prev, next, position, paused } = useAudioContext()

  const onPrev = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      e.preventDefault()
      prev()
    },
    [prev]
  )

  const onToggle = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      e.preventDefault()
      toggle()
    },
    [toggle]
  )

  const onNext = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      e.preventDefault()
      next()
    },
    [next]
  )

  return (
    <div className='bg-neutral-900 text-neutral-200 w-full'>
      <div className='flex justify-between text-xs font-semibold px-4 py-0.5'>
        <div className='pt-8'>{playing ? prettyTime(position) : null}</div>
        <div className='flex space-x-3 p-2'>
          <button onClick={onPrev} className='cursor-pointer focus:outline-hidden'>
            <SVG className='w-4 h-4 fill-neutral-900 hover:fill-neutral-200' src={asset("img/prev.svg")} />
          </button>
          <button
            onClick={onToggle}
            className='cursor-pointer group rounded-full w-8 h-8 flex items-center justify-center pl-0.5 ring-2 ring-gray-100 focus:outline-hidden hover:bg-neutral-200'
          >
            <SVG
              className='w-5 h-5 fill-neutral-900 group-hover:fill-neutral-200 stroke-neutral-200 group-hover:stroke-neutral-900'
              src={!playing || paused ? asset("img/play.svg") : asset("img/pause.svg")}
            />
          </button>
          <button onClick={onNext} className='cursor-pointer focus:outline-hidden'>
            <SVG className='w-4 h-4 fill-neutral-900 hover:fill-neutral-200' src={asset("img/next.svg")} />
          </button>
        </div>
        <div className='pt-8'>{playing ? prettyTime(playing.duration) : null}</div>
      </div>
      <div>
        <Position />
      </div>
    </div>
  )
}

const Player = () => {
  const { tracks, totalDuration } = useAudioContext()
  return (
    <div className='bg-neutral-900 text-neutral-200'>
      <div className='flex justify-end w-full py-2 px-6'>
        <div className='pt-1'>Total Duration: {prettyTime(totalDuration)}</div>
      </div>
      <div className='grid justify-center w-full'>
        <div className='text-justify w-full'>
          <div className='min-h-[7px]'>
            <ul className='scrollbar-thumb-rounded-full scrollbar-track-rounded-full scrollbar scrollbar-thumb-green-500 scrollbar-track-neutral-200 overflow-y-scroll  overflow-auto max-h-max text-xs sm:text-base divide-y border-t cursor-default w-[100vw] full-content:w-[var(--panel-width)]'>
              {tracks.map(track => (
                <Track key={track.position} track={track} />
              ))}
            </ul>
          </div>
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

export default Player
