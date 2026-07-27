import { asset } from "@demo-player/components/asset"
import BackIcon from "./BackIcon"

const musicians = [
  ["Trumpets", "Abulaila Schwartz, Romain Beauxis"],
  ["Saxophones", "Cory Diane, Lexxxi Pink"],
  ["Cornets", "Amanda Blackshaw, Azad Safavi"],
  ["Trombones", "Glennon Davalos Stanton, Riley Goodemote, Susan Sakash"],
  ["Mid-horn", "Shaye Cohn"],
  ["Accordion", "Simon Moushabeck"],
  ["Derboukas", "Marco Saah, Jennifer Whitney"],
  ["Percussions", "Saiya"],
  ["Snare", "Carl Patrick"],
  ["Bass drum", "Godzilla McGillicuddy"],
  ["Sousaphone", "Adam Lessnau"],
  ["Guitar, vocals", "Ahmed Hosam Refai"],
  ["Vocals", "Anisah Sahibul"],
] as const

const production = [
  ["Cover art", "Godzilla McGillicuddy"],
  ["Recording engineer", "Kevin Millen"],
  ["Mixing engineer", "Adam Keil"],
  ["Master", "Kevin Nix"],
  ["Production", "Romain Beauxis & Hanoun Brass Band"],
] as const

const Credits = ({ title, rows }: { title: string; rows: readonly (readonly [string, string])[] }) => (
  <div className='pb-3'>
    <div className='font-bold pb-1'>{title}</div>
    <dl>
      {rows.map(([role, people]) => (
        <div key={role} className='flex gap-2 py-0.5'>
          <dt className='shrink-0 text-neutral-400'>{role}:</dt>
          <dd>{people}</dd>
        </div>
      ))}
    </dl>
  </div>
)

const Bio = () => {
  return (
    <div className='text-neutral-200 grid justify-center'>
      <div className='p-3 bg-neutral-900 text-justify text-lg p-4'>
        <div className='w-full grid place-content-center'>
          <span className='text-2xl font-bold text-center'>
            Hanoun Brass Band — <em>From New Orleans to Palestine</em>
          </span>
          <img src={asset("img/press-photo.webp")} className='w-full py-4' />
        </div>
        <p className='pb-3'>
          On January 6th, 2024, working musicians and hundreds of New Orleans community members commandeered the route
          for a parade that rings in the first night of Carnival season revelry. The sound of brass instruments and
          Arabic drums filled the air, punctuated with chants like “Resistance is justified, when people face genocide!”
          and “From the river to the sea, Palestine will be free!” This procession marked the inception of the
          collective, New Orleans Musicians for Palestine (NM4P).
        </p>
        <p className='pb-3'>
          NM4P took to the streets that night to draw attention to Israel’s attacks on Gaza and declare solidarity with
          Palestinian resistance and liberation. Since then, the collective has expanded, and now includes the Hanoun
          Brass Band; a Carnival krewe called Krewe of Zeitoun; and a network of individual bands and musicians in
          solidarity. Together, they led a vibrant “right of return” parade last Lundi Gras, bringing Palestinian and
          Arabic music, culture, and a spirit of resistance to Mardi Gras.
        </p>
        <img src={asset("img/studio.webp")} className='float-right w-2/3 max-w-96 pl-4 pb-2' />
        <p className='pb-3'>
          On March 20th, 2026, Hanoun Brass Band released their debut album,{" "}
          <strong>
            <em>From New Orleans to Palestine</em>
          </strong>
          , now available for digital purchase. “Hanoun” is a Palestinian word for poppy flower, which has long
          symbolized Palestinian national identity, culture, resistance, and every Palestinian martyred by settlers and
          the occupation forces.
        </p>
        <p className='pb-3'>
          The album was recorded at the Material Institute in May 2025 and mixed by Adam Keil. The songs were arranged
          by Simon Moushabeck, Ashlae Blum’e and Romain Beauxis. All proceeds from the release will be donated to
          organizations supporting Palestinian rights. The album includes arrangements based on songs like Mohammed
          Assaf’s “Ana Dammi Falastini,” which asserts the immutability of Palestinian identity; the traditional folk
          song, “Ya Zareef At-Toul,” about a handsome man yearning to leave their town, that has taken a more modern
          significance in the context of the ongoing Palestinian displacement and resistance struggle; and George Totari
          and Kofia’s “Leve Palestina,” which declares an unwavering solidarity with Palestinian liberation and an
          unapologetic rejection of Zionism.
        </p>
        <img src={asset("img/band.webp")} className='clear-both w-full py-4' />
        <p className='pb-3'>
          Playing their renditions of these songs, the group has spent the last two years supporting protests, crashing
          parades and festivals, fundraising for Palestinian groups locally and abroad, and infusing joyous and
          unflinching solidarity with Palestine into the local music scene, the touristed streets of the French Quarter,
          and the public meetings of war profiteers. Through these songs, Hanoun asserts that, from New Orleans to
          Palestine, marginalized communities everywhere deserve to live free of the violence of occupation, genocide,
          state-sanctioned abductions, and any systemic attack designed to limit or erase the autonomy, humanity, and
          existence of any group of people.
        </p>
        <p className='pb-3'>
          With this album release, Hanoun Brass Band welcomes listeners to a confluence of Palestinian and Arabic music,
          New Orleans brass band instrumentation, and protest chanting — all contextualized in a lineage of defiance,
          steadfastness, and a fierce and joyful love for life.
        </p>
        <div className='clear-both text-left text-base pt-2 border-t border-neutral-700'>
          <div className='font-bold text-lg py-3'>Release credits</div>
          <Credits title='Musicians' rows={musicians} />
          <Credits title='Recorded at the Material Institute, May 2025' rows={production} />
          <div className='pb-3'>
            <div className='font-bold pb-1'>Contact</div>
            <div className='flex gap-2 py-0.5'>
              <span className='shrink-0 text-neutral-400'>Instagram:</span>
              <a className='underline' href='https://www.instagram.com/nolamusicians4palestine/'>
                @NolaMusicians4Palestine
              </a>
            </div>
            <div className='flex gap-2 py-0.5'>
              <span className='shrink-0 text-neutral-400'>Email:</span>
              <a className='underline' href='mailto:nolamusicians4palestine@gmail.com'>
                nolamusicians4palestine@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className='bg-white p-2 text-black justify-center flex rounded-b-xl hover:bg-neutral-200'>
        <button onClick={() => (location.hash = "")} className='cursor-pointer w-full h-full'>
          <BackIcon /> Back
        </button>
      </div>
    </div>
  )
}

export default Bio
