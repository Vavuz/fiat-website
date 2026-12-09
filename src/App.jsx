import { useEffect, useState } from 'react'
import { HashRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import ashPhoto from './assets/artists/ash.png'
import lorisCaldoPhoto from './assets/artists/loris caldo.png'
import lucianPhoto from './assets/artists/lucian.png'
import maiBarzottoPhoto from './assets/artists/mai barzotto.png'
import martinAstonPhoto from './assets/artists/martin aston.png'
import melogvanoPhoto from './assets/artists/melogvano.png'
import piccoloStronzoPhoto from './assets/artists/piccolo stronzo.png'
import emmeDPhoto from './assets/artists/emmed.png'
import masCalzonePhoto from './assets/artists/màs calzone.png'
import giannaPhoto from './assets/artists/gianna.png'
import dinaLampaPhoto from './assets/artists/dina lampa.png'
import bolloFrancoPhoto from './assets/artists/bollo franco.png'
import { artistChallenges, lyricsByTitle, lyricChallenges, normalizeSongTitle } from './content/lyrics'
import './App.css'

const tracks = [
  { title: 'Fiat Mobi', artists: 'Gianna, Dina Lampa, Bollo Franco, Mai Barzotto, Martin Aston, Piccolo Str*nzo', producer: 'wxrst', duration: '2:47', videoId: 'uMsSZ9f_As0' },
  { title: 'Fiat Bravo', artists: 'Martin Aston, Piccolo Str*nzo', producer: 'RICHIEGOINCRAZY', duration: '2:11', videoId: 'ltCIXIwKOqg' },
  { title: 'Fiat Siena', artists: 'Piccolo Str*nzo, Martin Aston, Mai Barzotto', producer: 'wxrst', duration: '2:26', videoId: 'Hn3t7AFhrXE' },
  { title: 'Fiat Tempra', artists: 'Mai Barzotto, Martin Aston, Piccolo Str*nzo', producer: 'Distro', duration: '2:30', videoId: '7gDnGcEkyv0' },
  { title: 'Fiat Regata', artists: 'Piccolo Str*nzo, Martin Aston', producer: '1177', duration: '1:47', videoId: 'lA3DTQZXS8Q' },
  { title: 'Fiat Strada', artists: 'Martin Aston, Piccolo Str*nzo', producer: 'Requiem Cult', duration: '2:33', videoId: 'wPcIQkNInvc' },
  { title: 'Fiat Topolino', artists: 'EmmeD, Màs Calzone, Mai Barzotto, Piccolo Str*nzo, Martin Aston', duration: '3:18', videoId: 'tk5FholWXOY' },
  { title: 'Fiat Mirafiori', artists: 'Martin Aston, Piccolo Str*nzo', producer: 'Reign Beats', duration: '1:40', videoId: 'TqchiHQS6AI' },
  { title: 'Fiat Coupé', artists: 'Piccolo Str*nzo, Mai Barzotto, Martin Aston', producer: 'wxrst', duration: '3:05', videoId: 'D8LNZIiQKKk' },
  { title: 'Fiat Croma', artists: 'Martin Aston, Mai Barzotto, Piccolo Str*nzo', producer: 'wxrst', duration: '1:56', videoId: 'HYZVw-Rv4Fg' },
  { title: 'Fiat Panda', artists: 'MelogVano, Piccolo Str*nzo, Martin Aston, Mai Barzotto', producer: 'wxrst', duration: '3:30', videoId: '40lY_z8efTE' },
  { title: 'Fiat Penny', artists: 'Mai Barzotto, Martin Aston', producer: 'wxrst', duration: '2:08', videoId: '4jJDQGnC9Qg' },
  { title: 'Fiat Idea', artists: 'Martin Aston, Mai Barzotto', producer: 'wxrst', duration: '1:00', videoId: '0WDzgXFvevU' },
  { title: 'Fiat Brevetti', artists: 'Mai Barzotto, Martin Aston', producer: 'wxrst', duration: '2:07', videoId: 'xJ-CilAaf28' },
  { title: 'Fiat Grande Punto', artists: 'Lucian, Martin Aston, Mai Barzotto, Piccolo Str*nzo', producer: 'wxrst', duration: '3:07', videoId: 'cUni1qQIP6s' },
  { title: 'Fiat Oggi', artists: 'Mai Barzotto, Martin Aston', producer: 'wxrst', duration: '2:32', videoId: 'pPDDo4yNUMY' },
  { title: 'Fiat Marea', artists: 'Piccolo Str*nzo, Mai Barzotto, Martin Aston', producer: 'David Linhof', duration: '3:12', videoId: '23y07tQGG9s' },
  { title: 'Fiat Scudo', artists: 'Martin Aston, Piccolo Str*nzo', producer: 'wxrst', duration: '2:37', videoId: 'c2tjxmLgPmg' },
  { title: 'Fiat Multipla', artists: 'Loris Caldo, Martin Aston, Mai Barzotto', producer: 'wxrst', duration: '2:59', videoId: 'xWIgPdfEuoc' },
  { title: 'Fiat Marengo', artists: 'Piccolo Str*nzo, Martin Aston', producer: 'wxrst', duration: '2:37', videoId: '2GudihdRshE' },
  { title: 'Fiat Uno', artists: 'Mai Barzotto, Martin Aston', producer: 'wxrst', duration: '2:06', videoId: '8zz5M1bQoQg' },
  { title: 'Fiat Dino', artists: 'Martin Aston, Piccolo Str*nzo', producer: 'wxrst', duration: '2:06', videoId: 'jo-GiI-4QsQ' },
  { title: 'Fiat Duna', artists: 'Piccolo Str*nzo, Martin Aston', producer: 'trabbey', duration: '1:51', videoId: 'XfssLvCxvgQ' },
]

const lyricSpeakerNames = new Set([
  'Martin Aston',
  'Mai Barzotto',
  'Piccolo Str*nzo',
  'Lucian',
  'MelogVano',
  'EmmeD',
  'Màs Calzone',
  'Gianna',
  'Dina Lampa',
  'Bollo Franco'
])

function getHookLineIndexes(lines) {
  const hookLineIndexes = new Set()
  let insideHook = false

  lines.forEach((line, lineIndex) => {
    if (/^Hook(?:\s*\([^)]*\))?\s*:/i.test(line.trim())) insideHook = true
    if (!line.trim()) {
      insideHook = false
      return
    }
    if (insideHook) hookLineIndexes.add(lineIndex)
  })

  return hookLineIndexes
}

const crew = [
  {
    name: 'Martin Aston',
    image: martinAstonPhoto,
    role: 'Co-founder · Artist · Mixing',
    tagline: 'The baroque stream-of-consciousness technician.',
    description: 'Martin is probably the most linguistically obsessive of the group. His writing frequently abandons conventional narrative in favour of phonetic associations, unexpected connections and increasingly obscure references. Italian and English constantly bleed into each other, while literature, cinema, geography, music and general cultural trivia are thrown into the mix. His verses feel like surrealist free association disguised as technical rap.',
    style: 'Extremely dense wordplay, internal rhymes, multilingual puns, associative writing, stream of consciousness.',
    influences: 'Abstract/underground hip-hop, literary surrealism, avant-garde humour, cinema, literature and an apparently unhealthy amount of general cultural trivia.',
    featured: true,
  },
  {
    name: 'Piccolo Str*nzo',
    image: piccoloStronzoPhoto,
    role: 'Co-founder · Artist',
    tagline: 'The blunt-force punchline rapper.',
    description: 'Where Martin tends to spiral into increasingly complicated associations, Piccolo is much more direct. His writing is built around short, aggressive setups and immediate punchlines. There\'s a lot of physicality to his imagery: fire, cars, violence, speed, bodily humour, sex and money. He repeatedly establishes himself as the guy who walks into the verse and starts causing problems.',
    style: 'Direct punchlines, aggressive humour, crude imagery, simple premises taken to absurd extremes.',
    influences: 'Battle rap, street-rap bravado, comedy rap, vulgar internet humour and classic “say something outrageous and keep escalating” writing.',
    featured: true,
  },
  {
    name: 'CameraLady',
    role: 'Camera · Direction',
    tagline: 'The best there is',
    description: 'We do not even know what her face looks like, but even though we do not pay her, she always captures the moment with the instincts of a great director. Natural, weird, and somehow done in one take: she never needs more.',
    featured: true,
  },
  {
    name: 'Ash',
    image: ashPhoto,
    role: 'Pet artist · Video cameo',
    tagline: 'The feline executive producer.',
    description: 'Ash appears when the moment is right, usually with no warning and absolutely no interest in doing another take. She brings quiet authority, impeccable timing and the kind of natural screen presence that cannot be taught.',
    style: 'Unscripted entrances, silent judgement, effortless star quality.',
    influences: 'Sunbeams, cardboard boxes and the ancient art of appearing exactly where she should not be.',
    featured: true,
  },
  {
    name: 'Mai Barzotto',
    image: maiBarzottoPhoto,
    role: 'Artist',
    tagline: 'The technical vulgarist / surrealist.',
    description: 'Mai\'s writing constantly jumps between everyday Italian, obscure references, double meanings, insults, and completely deranged imagery. He seems particularly interested in making unexpected linguistic connections and pushing an idea until it becomes funny. There\'s a strong interest in wordplay, phonetics and cultural references, often mixing highbrow material with extremely crude humour. His Italian occasionally incorporates Veronese dialect and regional expressions, adding another layer to his vocabulary and humour without being a constant feature of his writing.',
    style: 'Dense wordplay, absurdist imagery, vulgar humour, cultural references, linguistic games.',
    influences: 'Italian underground rap, surrealist comedy, internet humour, Italian regional culture, literary/cultural references, and the tradition of deliberately excessive punchline writing.',
    featured: true,
  },
  {
    name: 'Bollo Franco',
    image: bolloFrancoPhoto,
    monochrome: true,
    role: 'Collaborating artist',
    tagline: '???',
    description: '???',
    style: '???',
    influences: '???',
  },
  {
    name: 'Dina Lampa',
    image: dinaLampaPhoto,
    monochrome: true,
    role: 'Collaborating artist',
    tagline: '???',
    description: '???',
    style: '???',
    influences: '???',
  },
  {
    name: 'Gianna',
    image: giannaPhoto,
    monochrome: true,
    role: 'Collaborating artist',
    tagline: '???',
    description: '???',
    style: '???',
    influences: '???',
  },
  {
    name: 'EmmeD',
    image: emmeDPhoto,
    monochrome: true,
    role: 'Collaborating artist',
    tagline: 'The bilingual pop-culture punchline technician.',
    description: 'EmmeD flips between Italian and English, mixing place names, cartoon and music references, and gleefully absurd punchlines. The verse swerves from playful to explicit, with quick rhymes tying its collage of images together.',
    style: 'Italian-English code-switching, pop-culture allusions, internal rhyme, absurd and explicit punchlines.',
    influences: 'Cartoons, pop music, Italian and English wordplay, and irreverent internet-era humour.',
  },
  {
    name: 'Màs Calzone',
    image: masCalzonePhoto,
    monochrome: true,
    role: 'Collaborating artist',
    tagline: 'The punchline-first FIAT mechanic.',
    description: 'Màs Calzone builds his verse around the Topolino, moving from a family-car memory into quick-fire jokes about repairs, food and everyday absurdity. Short, conversational lines and a repeated title keep the performance playful and direct.',
    style: 'Compact rhymes, direct punchlines, car and food imagery, vulgar humour, repetition.',
    influences: 'Italian comedy rap, everyday car culture, food references, and the crew\'s irreverent humour.',
  },
  {
    name: 'MelogVano',
    image: melogvanoPhoto,
    monochrome: true,
    role: 'Collaborating artist',
    tagline: 'The atmospheric absurdist.',
    description: 'MelogVano brings an introspective, cinematic presence to the crew, balancing a thoughtful atmosphere with an offbeat sense of humor. His distinctive energy adds contrast and texture to FIAT\'s collaborative sound.',
    style: 'Atmospheric, narrative-focused rap with understated delivery, surreal humor and memorable hooks.',
    influences: 'Italian underground hip-hop, absurdist comedy and cinematic storytelling.',
  },
  {
    name: 'Lucian',
    image: lucianPhoto,
    role: 'Collaborating artist',
    tagline: 'The minimalist / atmosphere guy.',
    description: 'Lucian\'s writing is more stripped-down and understated than the other main rappers, focusing more on rhythm, attitude and concise imagery than linguistic overload. He provides a more restrained contrast to the denser writing elsewhere in the crew.',
    style: 'Sparse, rhythmic, understated, atmospheric.',
    influences: 'Contemporary rap flows, minimalist writing, street imagery and the more repetitive/hypnotic side of hip-hop.',
  },
  {
    name: 'Loris Caldo',
    image: lorisCaldoPhoto,
    role: 'Collaborating artist',
    tagline: 'The wildcard / crew presence.',
    description: 'Loris brings a looser, more chaotic energy to the crew, and his presence sits naturally within FIAT\'s absurdist, unserious and high-velocity world. He adds an element of unpredictability without losing the group\'s tone. ',
    style: 'Chaotic crew energy, absurdist humour, irreverence.',
    influences: 'The crew\'s shared underground/comedy-rap aesthetic and internet humour.',
  },
]

function normalizeLyricAnswer(answer) {
  return answer
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .trim()
    .replace(/\s+/g, ' ')
}

function isSimilarAnswer(answer, expectedAnswer, minimumSimilarity = 0.93) {
  const normalizedAnswer = normalizeLyricAnswer(answer)
  const normalizedExpected = normalizeLyricAnswer(expectedAnswer)
  const longestLength = Math.max(normalizedAnswer.length, normalizedExpected.length)

  if (!normalizedAnswer || !normalizedExpected || !longestLength) return false
  if (Math.min(normalizedAnswer.length, normalizedExpected.length) / longestLength < 0.88) return false

  let previousRow = Array.from({ length: normalizedExpected.length + 1 }, (_, index) => index)

  for (let answerIndex = 1; answerIndex <= normalizedAnswer.length; answerIndex += 1) {
    const currentRow = [answerIndex]

    for (let expectedIndex = 1; expectedIndex <= normalizedExpected.length; expectedIndex += 1) {
      const substitutionCost = normalizedAnswer[answerIndex - 1] === normalizedExpected[expectedIndex - 1] ? 0 : 1
      currentRow[expectedIndex] = Math.min(
        currentRow[expectedIndex - 1] + 1,
        previousRow[expectedIndex] + 1,
        previousRow[expectedIndex - 1] + substitutionCost,
      )
    }

    previousRow = currentRow
  }

  return 1 - previousRow[normalizedExpected.length] / longestLength >= minimumSimilarity
}

const CERTIFICATE_SCORE_TARGET = 20

function useMinigameScore() {
  const [score, setScore] = useState(0)
  const [attempts, setAttempts] = useState(0)
  const [certificateUnlocked, setCertificateUnlocked] = useState(false)

  const recordAnswer = (correct) => {
    const nextAttempts = attempts + 1
    const nextScore = score + Number(correct)
    setAttempts(nextAttempts)
    setScore(nextScore)
    if (nextAttempts === CERTIFICATE_SCORE_TARGET && nextScore === CERTIFICATE_SCORE_TARGET) {
      setCertificateUnlocked(true)
    }
  }

  return { score, attempts, certificateUnlocked, recordAnswer }
}

function pickLyricChallenge(previousId) {
  const challengesWithWordContext = lyricChallenges.filter((challenge) => challenge.answer.trim().split(/\s+/).length >= 5)
  const availableChallenges = challengesWithWordContext.filter((challenge) => challenge.id !== previousId)
  const choices = availableChallenges.length ? availableChallenges : challengesWithWordContext
  const selectedChallenge = choices[Math.floor(Math.random() * choices.length)]
  const words = selectedChallenge.answer.trim().split(/\s+/)
  const firstHiddenWord = Math.floor(Math.random() * (words.length - 4)) + 1
  const maxHiddenWords = Math.min(6, words.length - firstHiddenWord - 1)
  const hiddenWordCount = Math.floor(Math.random() * (maxHiddenWords - 2)) + 3

  return {
    ...selectedChallenge,
    previousLine: words.slice(0, firstHiddenWord).join(' '),
    answer: words.slice(firstHiddenWord, firstHiddenWord + hiddenWordCount).join(' '),
    nextLine: words.slice(firstHiddenWord + hiddenWordCount).join(' '),
  }
}

function pickArtistChallenge(previousId) {
  const availableChallenges = artistChallenges.filter((challenge) => challenge.id !== previousId)
  const choices = availableChallenges.length ? availableChallenges : artistChallenges
  return choices[Math.floor(Math.random() * choices.length)]
}

function pickMixedChallenge(previousChallenge) {
  const types = ['lyrics', 'artist', 'song']
  const type = types[Math.floor(Math.random() * types.length)]

  if (type === 'lyrics') {
    const previousId = previousChallenge?.type === type ? previousChallenge.id : undefined
    return { ...pickLyricChallenge(previousId), type }
  }

  const previousId = previousChallenge?.type === type ? previousChallenge.id : undefined
  return { ...pickArtistChallenge(previousId), type }
}

function ScrollToLocation() {
  const { hash, pathname } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }

    document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
  }, [hash, pathname])

  return null
}

function SiteHeader() {
  return (
    <>
      <header className="site-header">
        <Link className="wordmark" to="/" aria-label="FIAT home">
          FIAT<span className="wordmark-period">.</span>
        </Link>
        <span className="header-note">Rap archive / Est. 2026</span>
      </header>
      <nav className="site-nav" aria-label="Main navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About FIAT</NavLink>
        <NavLink to="/crew">Meet the Crew</NavLink>
        <NavLink to="/minigames">Minigames</NavLink>
        <Link to="/#contact">Contact us</Link>
      </nav>
    </>
  )
}

function HomePage() {
  return (
    <main>
      <section className="intro" aria-labelledby="intro-title">
        <div className="intro-copy">
          <p className="eyebrow">Independent rap collective</p>
          <h1 id="intro-title">FIATs.<br />One take. No brakes.</h1>
          <p className="intro-description">
            A home for every track we make together, inspired by our love of rap and Fiats.
          </p>
        </div>
        <div className="sound-art" aria-hidden="true">
          <span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span />
        </div>
        <span className="intro-index">01 / FIAT SOUNDS</span>
      </section>

      <section className="collection" aria-labelledby="collection-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">The music</p>
            <h2 id="collection-title">Our collection</h2>
          </div>
          <span className="collection-count">{tracks.length} tracks</span>
        </div>
        <ol className="track-list">
          {tracks.map((track, index) => (
            <TrackRow key={track.videoId} track={track} index={index} />
          ))}
        </ol>
      </section>
    </main>
  )
}

function TrackRow({ track, index }) {
  const [lyricsOpen, setLyricsOpen] = useState(false)
  const songLyrics = lyricsByTitle[normalizeSongTitle(track.title.replace(/^Fiat\s+/i, ''))]
  const lyricLines = songLyrics?.original.split('\n') ?? []
  const hookLineIndexes = getHookLineIndexes(lyricLines)
  const lyricsId = `lyrics-${track.videoId}`

  return (
    <li className="track-entry">
      <div className="track-row">
        <span className="track-number">{String(tracks.length - index).padStart(2, '0')}</span>
        <img
          className="track-thumbnail"
          src={`https://i.ytimg.com/vi/${track.videoId}/mqdefault.jpg`}
          alt=""
          loading="lazy"
        />
        <div className="track-info">
          <h3>{track.title}</h3>
          <p>{track.artists}</p>
          {track.producer && <span>Prod. {track.producer}</span>}
        </div>
        <span className="track-duration">{track.duration}</span>
        <div className="track-actions">
          <a
            className="track-link"
            href={`https://www.youtube.com/watch?v=${track.videoId}`}
            target="_blank"
            rel="noreferrer"
            aria-label={`Listen to ${track.title} on YouTube`}
          >
            Listen <span aria-hidden="true">↗</span>
          </a>
          <button
            className="lyrics-toggle"
            type="button"
            aria-expanded={lyricsOpen}
            aria-controls={lyricsId}
            onClick={() => setLyricsOpen(!lyricsOpen)}
          >
            {lyricsOpen ? 'Hide lyrics' : 'Lyrics'}
          </button>
        </div>
      </div>
      {lyricsOpen && (
        <section className="lyrics-panel" id={lyricsId} aria-label={`${track.title} lyrics`}>
          <div className="lyrics-panel-heading">
            <p className="eyebrow">Lyrics</p>
            <span>Original</span>
          </div>
          {songLyrics ? (
            <pre className="lyrics-text">
              {lyricLines.map((line, lineIndex) => {
                const isHookLine = hookLineIndexes.has(lineIndex)
                const hookHeading = line.match(/^(Hook(?:\s*\([^)]*\))?)\s*:(.*)$/i)
                const isSpeaker = lyricSpeakerNames.has(line.replace(/:$/, '')) && line.endsWith(':')

                return (
                  <span className={isHookLine ? 'lyrics-hook-line' : undefined} key={`${lineIndex}-${line}`}>
                    {hookHeading ? (
                      <>
                        <strong className="lyrics-hook-label">{hookHeading[1]}:</strong>{hookHeading[2]}
                      </>
                    ) : isSpeaker ? <strong>{line}</strong> : line}
                    {lineIndex < lyricLines.length - 1 && !isHookLine ? '\n' : ''}
                  </span>
                )
              })}
            </pre>
          ) : (
            <p className="lyrics-pending">Lyrics coming soon.</p>
          )}
        </section>
      )}
    </li>
  )
}

function AboutPage() {
  return (
    <main>
      <section className="about-page-intro" aria-labelledby="about-title">
        <p className="eyebrow">Who we are</p>
        <h1 id="about-title">About FIAT</h1>
        <p className="about-intro">
          FIAT is a music project started by Martin Aston and Piccolo Str*nzo. Every song follows the same carefully kept workflow, from the first beat to the finished video.
        </p>
      </section>

      <section className="about" aria-labelledby="workflow-title">
        <p className="eyebrow">The process</p>
        <h2 id="workflow-title">Our workflow</h2>
        <ol className="workflow-list">
          <li>
            <span className="workflow-number">01</span>
            <div className="workflow-copy">
              <h3>Pick a beat</h3>
              <p>
                We choose a beat from{' '}
                <a href="https://www.beatstars.com" target="_blank" rel="noreferrer">
                  BeatStars ↗
                </a>
                .
              </p>
            </div>
          </li>
          <li>
            <span className="workflow-number">02</span>
            <div className="workflow-copy">
              <h3>Write it down</h3>
              <p>
                With the beat looping, we grab a piece of paper and write. We like to keep it quick: our shortest songs took about 10 minutes, and our longest around 35.
              </p>
            </div>
          </li>
          <li>
            <span className="workflow-number">03</span>
            <div className="workflow-copy">
              <h3>Record the song</h3>
              <p>
                Once everyone is ready, we aim for as few takes as possible. When we can get all the words right, we add a catchy or weird chorus and some ad-libs.
              </p>
            </div>
          </li>
          <li>
            <span className="workflow-number">04</span>
            <div className="workflow-copy">
              <h3>Shoot the video</h3>
              <p>Our CameraLady captures us in a single take, keeping things as natural and weird as they come.</p>
            </div>
          </li>
          <li>
            <span className="workflow-number">05</span>
            <div className="workflow-copy">
              <h3>Mix and release</h3>
              <p>
                Martin Aston brings it all together with his mixing skills, and the finished song and video are ready to release in a very short time.
              </p>
            </div>
          </li>
        </ol>
        <p className="about-outro">
          We love our Fiats: they are funny to make, but the workflow is part of what makes them feel right, so we try not to disrupt it. You will hear Italian, English, Italian dialects, and a little Spanish in our songs. We have not had an international guest feature yet, but brothers and sisters from anywhere are very welcome. We would love to rap in more languages together.
        </p>
      </section>

    </main>
  )
}

function CrewPage() {
  return (
    <main>
      <section className="crew-section crew-page" aria-labelledby="crew-title">
        <p className="eyebrow">The people behind the tracks</p>
        <h1 id="crew-title">Meet the crew</h1>
        <p className="crew-intro">The artists and collaborators who bring each FIAT to life.</p>
        <ul className="crew-list">
          {crew.map((member) => (
            <li className={`crew-member ${member.featured ? 'crew-member-featured' : ''}`} key={member.name}>
              <div className="crew-identity">
                {member.image ? (
                  <img className={`crew-image${member.monochrome ? ' crew-image-monochrome' : ''}`} src={member.image} alt={`${member.name} portrait`} loading="lazy" />
                ) : (
                  <div className="crew-avatar-placeholder" role="img" aria-label={`Anonymous profile icon for ${member.name}`}>
                    <span className="anonymous-icon" aria-hidden="true" />
                  </div>
                )}
                <h2>{member.name}</h2>
                <p className="crew-role">{member.role}</p>
              </div>
              <div className="crew-details">
                <p className="crew-tagline">{member.tagline}</p>
                <p className="crew-bio">{member.description}</p>
                {member.style && <p><strong>Style:</strong> {member.style}</p>}
                {member.influences && <p><strong>Influences:</strong> {member.influences}</p>}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}

const minigameOptions = [
  { id: 'lyrics', number: '01', title: 'Guess the lyrics', description: 'Fill in the missing line from a song.' },
  { id: 'artist', number: '02', title: 'Guess the artist', description: 'Name the artist behind a short lyric excerpt.' },
  { id: 'song', number: '03', title: 'Guess the song', description: 'Identify the song from a few lyric words.' },
  { id: 'mixed', number: '04', title: 'Mixed mode', description: 'Take on all three kinds of lyric challenge.' },
]

const certificateThemes = {
  lyrics: {
    mark: '01',
    title: 'Lyric Line Champion',
    description: 'For filling every lyric gap in a perfect run.',
    pdfTitle: 'LYRIC LINE CHAMPION',
    gameName: 'Guess the Lyrics',
    color: [216, 50, 36],
    motif: 'lyrics',
  },
  artist: {
    mark: '02',
    title: 'Artist Spotter',
    description: 'For recognizing every voice in a perfect run.',
    pdfTitle: 'ARTIST SPOTTER',
    gameName: 'Guess the Artist',
    color: [22, 114, 69],
    motif: 'artist',
  },
  song: {
    mark: '03',
    title: 'FIAT Title Expert',
    description: 'For naming every track in a perfect run.',
    pdfTitle: 'FIAT TITLE EXPERT',
    gameName: 'Guess the Song',
    color: [163, 100, 23],
    motif: 'song',
  },
  mixed: {
    mark: '04',
    title: 'FIAT Minigame Champion',
    description: 'For mastering every kind of FIAT challenge.',
    pdfTitle: 'FIAT MINIGAME CHAMPION',
    gameName: 'Mixed Mode',
    color: [28, 27, 25],
    motif: 'mixed',
  },
}

function MinigamesPage() {
  const [selectedGame, setSelectedGame] = useState(null)

  return (
    <main>
      <section className="minigames-page" aria-labelledby="minigames-title">
        <div className="minigames-heading">
          <div>
            <p className="eyebrow">The FIAT archive</p>
            <h1 id="minigames-title">Minigames</h1>
            <p className="minigames-intro">Pick a game.</p>
          </div>
        </div>

        {selectedGame ? (
          <>
            <button className="back-to-minigames" type="button" onClick={() => setSelectedGame(null)}>
              ← All minigames
            </button>
            {selectedGame === 'lyrics' && <GuessLyricsGame />}
            {selectedGame === 'artist' && <GuessArtistGame />}
            {selectedGame === 'song' && <GuessSongGame />}
            {selectedGame === 'mixed' && <MixedMinigame />}
          </>
        ) : (
          <div className="minigame-choices" aria-label="Choose a minigame">
            {minigameOptions.map((game) => (
              <button
                className="minigame-choice"
                key={game.id}
                type="button"
                onClick={() => setSelectedGame(game.id)}
              >
                <span className="minigame-choice-number">{game.number}</span>
                <span className="minigame-choice-copy">
                  <strong>{game.title}</strong>
                  <span>{game.description}</span>
                </span>
                <span className="minigame-choice-arrow" aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

function GuessLyricsGame() {
  const [challenge, setChallenge] = useState(() => pickLyricChallenge())
  const [answer, setAnswer] = useState('')
  const [result, setResult] = useState(null)
  const { score, attempts, certificateUnlocked, recordAnswer } = useMinigameScore()

  const checkAnswer = (event) => {
    event.preventDefault()
    if (!answer.trim() || result !== null) return

    const correct = isSimilarAnswer(answer, challenge.answer)
    setResult(correct)
    recordAnswer(correct)
  }

  const nextChallenge = () => {
    setChallenge(pickLyricChallenge(challenge.id))
    setAnswer('')
    setResult(null)
  }

  return (
    <section aria-labelledby="lyrics-game-title">
      <div className="minigame-secondary-heading">
        <div>
          <p className="eyebrow">01 / Wordplay</p>
          <h2 id="lyrics-game-title">Guess the lyrics</h2>
          <p>Fill in the missing words.</p>
        </div>
        <div className="minigame-score" aria-live="polite">
          <span>Score</span>
          <strong>{score}/{attempts}</strong>
        </div>
      </div>

      <section className="lyric-game" aria-label="Guess the lyrics game">
        <p className="lyric-game-song">FIAT / {challenge.songTitle}</p>
        <div className="lyric-prompt" aria-live="polite">
          <p>
            {challenge.previousLine}{' '}
            <span
              className={`lyric-gap${result === null ? '' : result ? ' is-correct' : ' is-incorrect'}`}
              aria-label={result === null ? 'Missing lyric words' : 'Revealed lyric words'}
            >
              {result === null ? '_______' : challenge.answer}
            </span>
            {' '}{challenge.nextLine}
          </p>
        </div>

        {result === null ? (
          <form className="lyric-answer-form" onSubmit={checkAnswer}>
            <label htmlFor="lyric-answer">Missing words</label>
            <div className="lyric-answer-controls">
              <input
                id="lyric-answer"
                type="text"
                autoComplete="off"
                value={answer}
                onChange={(event) => setAnswer(event.target.value)}
                placeholder="Type the missing words"
              />
              <button type="submit" disabled={!answer.trim()}>Check answer</button>
            </div>
            <p className="lyric-answer-hint">Minor typos and very close wording count.</p>
          </form>
        ) : (
          <div className={`lyric-result ${result ? 'is-correct' : 'is-incorrect'}`} aria-live="polite">
            <p>{result ? 'Correct!' : 'Not quite.'}</p>
            <button type="button" onClick={nextChallenge}>Next line</button>
          </div>
        )}
      </section>
      <FanCertificate unlocked={certificateUnlocked} target={CERTIFICATE_SCORE_TARGET} gameType="lyrics" />
    </section>
  )
}

  function GuessArtistGame() {
    const [challenge, setChallenge] = useState(() => pickArtistChallenge())
    const [answer, setAnswer] = useState('')
    const [result, setResult] = useState(null)
    const { score, attempts, certificateUnlocked, recordAnswer } = useMinigameScore()

    const checkAnswer = (event) => {
      event.preventDefault()
      if (!answer.trim() || result !== null) return

      const correct = isSimilarAnswer(answer, challenge.artist, 0.90)
      setResult(correct)
      recordAnswer(correct)
    }

    const nextChallenge = () => {
      setChallenge(pickArtistChallenge(challenge.id))
      setAnswer('')
      setResult(null)
    }

    return (
      <section className="minigame-secondary-section" aria-labelledby="artist-game-title">
        <div className="minigame-secondary-heading">
          <div>
            <p className="eyebrow">02 / Who said it?</p>
            <h2 id="artist-game-title">Guess the artist</h2>
            <p>Read a few words and name the artist behind them.</p>
          </div>
          <div className="minigame-score" aria-live="polite">
            <span>Score</span>
            <strong>{score}/{attempts}</strong>
          </div>
        </div>

        <div className="lyric-game artist-guess-panel">
          <p className="lyric-game-song">FIAT / {challenge.songTitle}</p>
          <blockquote className="minigame-snippet">{challenge.snippet}</blockquote>

          {result === null ? (
            <form className="lyric-answer-form" onSubmit={checkAnswer}>
              <label htmlFor="artist-answer">Who wrote this?</label>
              <div className="lyric-answer-controls">
                <input
                  id="artist-answer"
                  type="text"
                  autoComplete="off"
                  value={answer}
                  onChange={(event) => setAnswer(event.target.value)}
                  placeholder="Type an artist name"
                />
                <button type="submit" disabled={!answer.trim()}>Check answer</button>
              </div>
              <p className="lyric-answer-hint">Minor spelling mistakes count.</p>
            </form>
          ) : (
            <div className={`lyric-result ${result ? 'is-correct' : 'is-incorrect'}`} aria-live="polite">
              <p>{result ? 'Correct artist:' : 'Not quite. The artist was:'}</p>
              <p className="minigame-answer-reveal">{challenge.artist}</p>
              <button type="button" onClick={nextChallenge}>Next excerpt</button>
            </div>
          )}
        </div>
        <FanCertificate unlocked={certificateUnlocked} target={CERTIFICATE_SCORE_TARGET} gameType="artist" />
      </section>
    )
  }

function GuessSongGame() {
  const [challenge, setChallenge] = useState(() => pickArtistChallenge())
  const [answer, setAnswer] = useState('')
  const [result, setResult] = useState(null)
  const { score, attempts, certificateUnlocked, recordAnswer } = useMinigameScore()

  const checkAnswer = (event) => {
    event.preventDefault()
    if (!answer.trim() || result !== null) return

    const answerWithoutFiat = answer.trim().replace(/^fiat\s+/i, '')
    const correct = isSimilarAnswer(answerWithoutFiat, challenge.songTitle, 0.92)
    setResult(correct)
    recordAnswer(correct)
  }

  const nextChallenge = () => {
    setChallenge(pickArtistChallenge(challenge.id))
    setAnswer('')
    setResult(null)
  }

  return (
    <section className="minigame-secondary-section" aria-labelledby="song-game-title">
      <div className="minigame-secondary-heading">
        <div>
          <p className="eyebrow">03 / Name that FIAT</p>
          <h2 id="song-game-title">Guess the song</h2>
          <p>Read a few words and name the song they come from.</p>
        </div>
        <div className="minigame-score" aria-live="polite">
          <span>Score</span>
          <strong>{score}/{attempts}</strong>
        </div>
      </div>

      <div className="lyric-game minigame-guess-panel">
        <p className="lyric-game-song">A lyric from the archive</p>
        <blockquote className="minigame-snippet">{challenge.snippet}</blockquote>

        {result === null ? (
          <form className="lyric-answer-form" onSubmit={checkAnswer}>
            <label htmlFor="song-answer">Which song is this from?</label>
            <div className="lyric-answer-controls">
              <input
                id="song-answer"
                type="text"
                autoComplete="off"
                value={answer}
                onChange={(event) => setAnswer(event.target.value)}
                placeholder="Type the song title"
              />
              <button type="submit" disabled={!answer.trim()}>Check answer</button>
            </div>
            <p className="lyric-answer-hint">92% similarity counts. You can include or skip “Fiat”.</p>
          </form>
        ) : (
          <div className={`lyric-result ${result ? 'is-correct' : 'is-incorrect'}`} aria-live="polite">
            <p>{result ? 'Correct song:' : 'Not quite. The song was:'}</p>
            <p className="minigame-answer-reveal">FIAT {challenge.songTitle}</p>
            <button type="button" onClick={nextChallenge}>Next excerpt</button>
          </div>
        )}
      </div>
      <FanCertificate unlocked={certificateUnlocked} target={CERTIFICATE_SCORE_TARGET} gameType="song" />
    </section>
  )
}

function MixedMinigame() {
  const [challenge, setChallenge] = useState(() => pickMixedChallenge())
  const [answer, setAnswer] = useState('')
  const [result, setResult] = useState(null)
  const { score, attempts, certificateUnlocked, recordAnswer } = useMinigameScore()

  const checkAnswer = (event) => {
    event.preventDefault()
    if (!answer.trim() || result !== null) return

    const correct = challenge.type === 'lyrics'
      ? isSimilarAnswer(answer, challenge.answer)
      : challenge.type === 'artist'
        ? isSimilarAnswer(answer, challenge.artist, 0.90)
        : isSimilarAnswer(answer.trim().replace(/^fiat\s+/i, ''), challenge.songTitle, 0.92)

    setResult(correct)
    recordAnswer(correct)
  }

  const nextChallenge = () => {
    setChallenge(pickMixedChallenge(challenge))
    setAnswer('')
    setResult(null)
  }

  const question = {
    lyrics: 'Fill in the missing words.',
    artist: 'Who wrote this?',
    song: 'Which song is this from?',
  }[challenge.type]

  const expectedAnswer = {
    lyrics: challenge.answer,
    artist: challenge.artist,
    song: `FIAT ${challenge.songTitle}`,
  }[challenge.type]

  return (
    <section className="minigame-secondary-section" aria-labelledby="mixed-game-title">
      <div className="minigame-secondary-heading">
        <div>
          <p className="eyebrow">04 / All in</p>
          <h2 id="mixed-game-title">Mixed mode</h2>
          <p>Each round brings a random kind of lyric challenge.</p>
        </div>
        <div className="minigame-score" aria-live="polite">
          <span>Score</span>
          <strong>{score}/{attempts}</strong>
        </div>
      </div>

      <div className="lyric-game minigame-guess-panel">
        <p className="lyric-game-song">
          {challenge.type === 'lyrics' || challenge.type === 'artist'
            ? `FIAT / ${challenge.songTitle}`
            : 'A lyric from the archive'}
        </p>

        {challenge.type === 'lyrics' ? (
          <div className="lyric-prompt" aria-live="polite">
            <p>
              {challenge.previousLine}{' '}
              <span
                className={`lyric-gap${result === null ? '' : result ? ' is-correct' : ' is-incorrect'}`}
                aria-label={result === null ? 'Missing lyric words' : 'Revealed lyric words'}
              >
                {result === null ? '_______' : challenge.answer}
              </span>
              {' '}{challenge.nextLine}
            </p>
          </div>
        ) : (
          <blockquote className="minigame-snippet">{challenge.snippet}</blockquote>
        )}

        {result === null ? (
          <form className="lyric-answer-form" onSubmit={checkAnswer}>
            <label htmlFor="mixed-answer">{question}</label>
            <div className="lyric-answer-controls">
              <input
                id="mixed-answer"
                type="text"
                autoComplete="off"
                value={answer}
                onChange={(event) => setAnswer(event.target.value)}
                placeholder={question}
              />
              <button type="submit" disabled={!answer.trim()}>Check answer</button>
            </div>
            <p className="lyric-answer-hint">
              {challenge.type === 'lyrics'
                ? 'Minor typos and very close wording count.'
                : challenge.type === 'artist'
                  ? 'Minor spelling mistakes count.'
                  : '92% similarity counts. You can include or skip “Fiat”.'}
            </p>
          </form>
        ) : (
          <div className={`lyric-result ${result ? 'is-correct' : 'is-incorrect'}`} aria-live="polite">
            <p>{result ? 'Correct!' : 'Not quite.'}</p>
            {challenge.type !== 'lyrics' && <p className="minigame-answer-reveal">{expectedAnswer}</p>}
            <button type="button" onClick={nextChallenge}>Next round</button>
          </div>
        )}
      </div>
      <FanCertificate unlocked={certificateUnlocked} target={CERTIFICATE_SCORE_TARGET} gameType="mixed" />
    </section>
  )
}

function FanCertificate({ unlocked, target, gameType }) {
  const [recipient, setRecipient] = useState('')
  const [createCertificate, setCreateCertificate] = useState(null)
  const [preparedDownload, setPreparedDownload] = useState(null)
  const [downloadError, setDownloadError] = useState(false)
  const theme = certificateThemes[gameType]

  useEffect(() => {
    if (!unlocked) return undefined

    let active = true
    import('./utils/fanCertificate')
      .then((module) => {
        if (active) setCreateCertificate(() => module.createFanCertificatePdf)
      })
      .catch(() => {
        if (active) setDownloadError(true)
      })

    return () => {
      active = false
    }
  }, [unlocked])

  useEffect(() => {
    if (!preparedDownload) return undefined
    return () => URL.revokeObjectURL(preparedDownload.url)
  }, [preparedDownload])

  if (!unlocked) return null

  const handlePrepareDownload = () => {
    setDownloadError(false)

    try {
      const { pdf, filename } = createCertificate(recipient.trim(), target, theme)
      const url = URL.createObjectURL(pdf.output('blob'))
      setPreparedDownload({ url, filename })
    } catch {
      setDownloadError(true)
    }
  }

  return (
    <section className={`perfect-run-certificate certificate-${gameType}`} aria-labelledby="certificate-title">
      <span className="certificate-emblem" aria-hidden="true">{theme.mark}</span>
      <div className="perfect-run-copy">
        <p className="eyebrow">Perfect run / {target} of {target}</p>
        <h3 id="certificate-title">{theme.title}</h3>
        <p>{theme.description}</p>
      </div>
      <div className="certificate-controls">
        <label htmlFor="certificate-recipient">Name on certificate</label>
        <input
          id="certificate-recipient"
          type="text"
          maxLength={48}
          value={recipient}
          onChange={(event) => {
            setRecipient(event.target.value)
            setPreparedDownload(null)
          }}
          placeholder="Your name"
        />
        {preparedDownload ? (
          <a
            className="certificate-download-link"
            href={preparedDownload.url}
            download={preparedDownload.filename}
            target="_blank"
            rel="noreferrer"
          >
            Download PDF
          </a>
        ) : (
          <button
            type="button"
            disabled={!recipient.trim() || !createCertificate}
            onClick={handlePrepareDownload}
          >
            {createCertificate ? 'Create certificate PDF' : 'Preparing certificate...'}
          </button>
        )}
        {downloadError && <p role="alert">The certificate could not be created. Please try again.</p>}
      </div>
    </section>
  )
}

function SiteFooter() {
  const handleBackToTop = (event) => {
    event.preventDefault()
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
    if (document.documentElement) {
      document.documentElement.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
    }
    if (document.body) {
      document.body.scrollTop = 0
    }
  }

  return (
    <footer className="site-footer" id="contact">
      <div className="footer-contact">
        <p className="eyebrow">Stay in the loop</p>
        <h2>Contact us</h2>
        <p className="contact-copy">
          Eager to feature on one of our songs? Get in touch and tell us a little about your sound. Brothers and sisters from anywhere in the world are very welcome; we love rapping in more languages and discovering new voices.
        </p>
        <a className="footer-email" href="mailto:fiatraparchive@gmail.com">
          Fiat Crew · fiatraparchive@gmail.com
        </a>
      </div>
      <a href="#" className="back-to-top" onClick={handleBackToTop}>Back to top ↑</a>
      <div className="footer-meta">
        <span>© {new Date().getFullYear()} FIAT. All rights reserved.</span>
        <span>
          Developed by{' '}
          <strong>
            <a href="https://cricketdev.github.io/cricket-dev-website/" target="_blank" rel="noreferrer">
              CricketDev
            </a>
          </strong>
        </span>
      </div>
    </footer>
  )
}

function App() {
  return (
    <HashRouter>
      <ScrollToLocation />
      <SiteHeader />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/crew" element={<CrewPage />} />
        <Route path="/minigames" element={<MinigamesPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
      <SiteFooter />
    </HashRouter>
  )
}

export default App
