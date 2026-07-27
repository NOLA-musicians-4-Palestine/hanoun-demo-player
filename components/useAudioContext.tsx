import { asset } from "@demo-player/components/asset"
import { useCallback, useEffect, useState, useMemo, createContext, useContext, useRef, ReactNode } from "react"

interface BaseTrack {
  name: string
  arabicName: string
  url: string
  duration: number
}

export interface Track extends BaseTrack {
  position: number
}

// Titles as published on Bandcamp. The spaces inside each title are U+00A0
// (non-breaking) so words never split across lines; keep them when editing.
const baseTracks: BaseTrack[] = [
  {
    name: "Ana Dammi Falastini",
    arabicName: "انا دمي فلسطيني",
    url: asset("audio/ana_dammi_falastini.webm"),
    duration: 345,
  },
  {
    name: "Shamaali / Ya Tal‘aeen",
    arabicName: "شمالي / يا طالعين",
    url: asset("audio/tarweedeh.webm"),
    duration: 247,
  },
  {
    name: "Ya Habibi Koullama / Chirak",
    arabicName: "يا حبيبي كلما / شيراك",
    url: asset("audio/bil_afrah.webm"),
    duration: 337,
  },
  {
    name: "Ya Zareef / Del‘aouna / Wein ‘A Ramallah",
    arabicName: "ياظريف / دلعونة / وين ع رام الله",
    url: asset("audio/folk_medley.webm"),
    duration: 425,
  },
  { name: "Zeina", arabicName: "زينة", url: asset("audio/zeina.webm"), duration: 307 },
  { name: "Bahlam Beek", arabicName: "بحلم بيك", url: asset("audio/bahlam_beek.webm"), duration: 345 },
  { name: "Enta 'Omri", arabicName: "إنت عمري", url: asset("audio/enta_omry.webm"), duration: 255 },
  { name: "Leve Palestina", arabicName: "تحيا فلسطين", url: asset("audio/leve_palestina.webm"), duration: 347 },
]

export type AudioContextType = {
  tracks: Track[]
  playing?: Track
  paused: boolean
  position: number
  totalDuration: number
  play: (_: Track) => void
  pause: () => void
  toggle: () => void
  seek: (_: number) => void
  prev: () => void
  next: () => void
}

const tracks: Track[] = baseTracks.map((track, idx) => ({ ...track, position: idx + 1 }))

const totalDuration = tracks.reduce((duration, t) => duration + t.duration, 0)

const AudioContext = createContext<AudioContextType>({} as unknown as AudioContextType)

export const AudioProvider = ({ children }: { children: ReactNode }) => {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [position, setPosition] = useState(0)
  const [paused, setPaused] = useState(false)
  const [playing, setPlaying] = useState<Track | undefined>()

  const seek = useCallback(
    (percent: number) => {
      if (!audioRef.current) return
      if (!playing) return

      audioRef.current.currentTime = playing.duration * percent
    },
    [audioRef, playing]
  )

  const play = useCallback(
    (track: Track) => {
      if (!audioRef.current) return

      audioRef.current.src = track.url
      audioRef.current.play()

      setPlaying(track)
      setPaused(false)
    },
    [setPlaying, setPaused, audioRef]
  )

  const pause = useCallback(() => {
    if (!audioRef.current) return

    if (!audioRef.current.paused) audioRef.current.pause()
    setPaused(true)
  }, [audioRef, setPaused])

  const toggle = useCallback(() => {
    if (!audioRef.current) return

    if (!playing) return play(tracks[0])

    if (paused) {
      setPaused(false)
      audioRef.current.play()
      return
    }

    setPaused(true)
    audioRef.current.pause()
  }, [play, playing, paused, setPaused])

  const prev = useCallback(() => {
    if (!playing) return

    const track = tracks[playing.position - 2]

    if (!track) {
      play(playing)
      return
    }

    play(track)
  }, [playing, play])

  const next = useCallback(() => {
    if (!playing) return

    const track = tracks[playing.position]

    if (!track) return

    play(track)
  }, [playing, play])

  const onTimeUpdate = useCallback(
    (e: React.SyntheticEvent<HTMLAudioElement>) => {
      e.preventDefault()

      setPosition(e.currentTarget.currentTime)
    },
    [setPosition]
  )

  const onClick = useCallback(
    (e: MouseEvent) => {
      const element = e.target
      if (!(element instanceof HTMLElement || element instanceof SVGElement)) return
      if (!Array.from(element.classList).includes("playable")) return
      e.preventDefault()

      const track = tracks[Number(element.dataset.track) - 1]
      if (!track) return
      play(track)
    },
    [play]
  )

  useEffect(() => {
    window.addEventListener("click", onClick)
    return () => window.removeEventListener("click", onClick)
  }, [onClick])

  useEffect(() => {
    if (!playing) return

    const track = tracks[playing.position - 1]

    if (!track) return
    if (!tracks[playing.position]) return

    if (track.duration - 1 <= position) {
      setPosition(0)
      next()
    }
  }, [position, playing, next, setPosition])

  const value = useMemo(
    () => ({
      tracks,
      seek,
      play,
      pause,
      paused,
      totalDuration,
      prev,
      next,
      toggle,
      playing,
      position,
    }),
    [play, seek, pause, paused, toggle, prev, next, playing, position]
  )

  return (
    <>
      <audio ref={audioRef} onTimeUpdate={onTimeUpdate} onPause={pause} />
      <AudioContext.Provider value={value}>{children}</AudioContext.Provider>
    </>
  )
}

export const useAudioContext = () => useContext(AudioContext)
