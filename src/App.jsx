import { useEffect, useState } from 'react';
import TerritoryDemo from './TerritoryDemo.jsx';

const IOS_URL = 'https://apps.apple.com/us/app/move-fat-potato/id6760516218';
const ANDROID_URL = 'https://play.google.com/store/apps/details?id=com.louisnot.movefatpotato';

// Resolve public assets against Vite's base so they work under /mfp/ on Pages.
const asset = (file) => `${import.meta.env.BASE_URL}${file}`;
const ICON_URL = asset('icon.png');

// Potator is "Fat Potator Board" in both stores. A null here shows a "Soon" badge instead.
const POTATOR_IOS_URL = 'https://apps.apple.com/us/app/fat-potator-board/id6840457882';
const POTATOR_ANDROID_URL = 'https://play.google.com/store/apps/details?id=com.louisnot.potator';

// Policy pages live in the steps-privacy repo (louisnot.github.io/steps-privacy).
const PAGES = 'https://louisnot.github.io/steps-privacy';
const LINKS = {
  privacy: `${PAGES}/`,
  potatorPrivacy: `${PAGES}/potator/`,
  potatorSupport: `${PAGES}/potator/support.html`,
  deleteAccount: `${PAGES}/delete-account/`,
};

const HOW = [
  { icon: '🚶', tint: 'blue', title: 'Just walk', body: 'Your steps come straight from your phone’s health app. Every bit of ground you walk in real life turns into a square on the map.' },
  { icon: '🎨', tint: 'red', title: 'Claim the map', body: 'Every square you walk becomes yours, in your own color. Whoever walked it last owns it, so anyone can take it from you, your friends included.' },
  { icon: '🏆', tint: 'gold', title: 'Win the season', body: 'A season lasts about two months. When it ends, the player holding the most squares is crowned. Then the map is wiped and everyone starts over.' },
];

// The words follow the in-game rules sheet (potator MenuView.swift, "How to play").
const POTATOR_MOVES = [
  { mark: 'dot', title: 'Split', body: 'Move to a green dot next to your potato. It splits in two, and both stay.' },
  { mark: 'ring', title: 'Leap', body: 'Jump to a green ring two squares away, straight up, down, left or right. The potato lands there and leaves a gap behind.' },
  { mark: 'recruit', title: 'Recruit', body: 'Every enemy touching the square you land on joins your side, diagonals included.' },
];

const POTATOR_SHOTS = [
  { file: 'potator-menu.jpg', alt: 'Potator menu: the big potato, a Daily Potato streak of 3, and the ways to play, online included', caption: 'Pick a game' },
  { file: 'potator-board.jpg', alt: 'A Potator board: green dots and rings show where the selected potato can go', caption: 'Green dot to split, green ring to leap' },
  { file: 'potator-studio.jpg', alt: 'The potato studio: bodies, eyes, mouths, hair and hats to choose from', caption: 'Dress up your potatoes' },
];

const POTATOR_MODES = [
  { icon: '🤖', title: 'Play the computer', body: 'Easy, Medium or Hard. Practice as much as you like.' },
  { icon: '🥔', title: 'Daily Potato', body: 'Everyone gets the same garden each day, a Hard one at weekends. Win it to keep your streak. Lose it, and 7,500 steps in Move Fat Potato earn you a second try.' },
  { icon: '📱', title: 'Pass and play', body: 'Two players, one phone.' },
  { icon: '🌍', title: 'Play online', body: 'Climb the leaderboard in ranked games, or invite a friend with a code.' },
];

// The game's season dates, the same as SEASON_CALENDAR in the backend's seasonService.js.
// Add the next season here once its dates are set. Past the last one, no countdown shows.
const SEASONS = [
  { number: 3, startsAt: Date.UTC(2026, 11, 3, 15), endsAt: Date.UTC(2027, 1, 1, 15) },
];

// What the hero counts down to: the end of the season being played, or the start of the next one.
function seasonCountdown(now) {
  const season = SEASONS.find((s) => now < s.endsAt);
  if (!season) return null;
  const started = now >= season.startsAt;
  const left = (started ? season.endsAt : season.startsAt) - now;
  return {
    label: `Season\u00a0${season.number} ${started ? 'ends' : 'starts'} in`,
    units: [
      ['Days', Math.floor(left / 86400000)],
      ['Hrs', Math.floor((left % 86400000) / 3600000)],
      ['Min', Math.floor((left % 3600000) / 60000)],
      ['Sec', Math.floor((left % 60000) / 1000)],
    ],
  };
}

function SeasonCountdown() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const countdown = seasonCountdown(now);
  if (!countdown) return null;
  return (
    <div className="season">
      <span className="season__label">🏆 {countdown.label}</span>
      <div className="countdown">
        {countdown.units.map(([unit, value]) => (
          <div className="countdown__unit" key={unit}>
            <span className="countdown__num">{String(value).padStart(2, '0')}</span>
            <span className="countdown__lbl">{unit}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701z" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M3.609 1.814L13.792 12 3.609 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.61-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 010 1.73l-2.808 1.626L15.397 12l2.301-2.491zM5.864 2.658L16.802 8.99l-2.302 2.302L5.864 2.658z" />
    </svg>
  );
}

// A store with no link yet shows a dimmed "Soon on the …" badge instead of a dead link.
function StoreButtons({ ios = IOS_URL, android = ANDROID_URL }) {
  const stores = [
    { key: 'ios', url: ios, Icon: AppleIcon, live: 'Download on the', soon: 'Soon on the', name: 'App Store' },
    { key: 'android', url: android, Icon: PlayIcon, live: 'Get it on', soon: 'Soon on', name: 'Google Play' },
  ];
  return (
    <div className="stores">
      {stores.map(({ key, url, Icon, live, soon, name }) => {
        const inner = (
          <>
            <Icon />
            <span className="store__text">
              <small>{url ? live : soon}</small>
              <strong>{name}</strong>
            </span>
          </>
        );
        return url ? (
          <a key={key} className={`store store--${key}`} href={url} target="_blank" rel="noopener noreferrer">{inner}</a>
        ) : (
          <span key={key} className={`store store--${key} store--soon`}>{inner}</span>
        );
      })}
    </div>
  );
}

function Hero() {
  return (
    <header className="hero">
      <span className="confetti" aria-hidden="true" />
      <div className="hero__inner">
        <img className="hero__icon" src={ICON_URL} alt="Move Fat Potato" width="132" height="132" />
        <span className="brand">Move Fat Potato</span>

        <h1 className="hero__title">
          You do 10k steps a day?
          <span className="hero__accent">What about actually getting some.</span>
        </h1>

        <p className="hero__sub">
          It&rsquo;s a walking game. Every street you walk gets colored in as yours. Make a group
          with your friends: whoever walks the most is crowned King, whoever walks the least is
          the Fatboy, and the King sets the Fatboy a dare.
        </p>

        <StoreButtons />

        <a className="hero__potator" href="#potator">
          <img src={asset('potator-icon.png')} alt="" width="30" height="30" />
          <span><b>New</b> Meet Potator, our board game</span>
          <span className="hero__potator__arrow" aria-hidden="true">↓</span>
        </a>

        <SeasonCountdown />
      </div>
    </header>
  );
}

function HowItWorks() {
  return (
    <section className="how">
      <h2 className="how__title">How it works</h2>
      <p className="how__lead">Three moves. Your legs do all of them.</p>
      <div className="how__grid">
        {HOW.map((step, i) => (
          <article className={`step step--${step.tint}`} key={step.title}>
            <span className="step__num">{i + 1}</span>
            <span className="step__icon" aria-hidden="true">{step.icon}</span>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Map() {
  return (
    <section className="map">
      <h2 className="map__title">Give it a try</h2>
      <p className="map__lead">
        Pick your color and take some squares. Two rivals are already walking this map, and they
        will take yours back.
      </p>
      <TerritoryDemo />
    </section>
  );
}

function Potator() {
  return (
    <section className="potator" id="potator">
      <div className="potator__inner">
        <img className="potator__icon" src={asset('potator-icon.png')} alt="Potator" width="104" height="104" />
        <span className="potator__kicker">A Move Fat Potato game</span>
        <h2 className="potator__title">Potator</h2>
        <p className="potator__lead">
          For when your legs need a rest. Spread your potatoes across the garden, win over the
          other side&rsquo;s, and hold the most when the board fills up.
        </p>

        <div className="potator__shots">
          {POTATOR_SHOTS.map((shot) => (
            <figure className="shot" key={shot.file}>
              <img src={asset(shot.file)} alt={shot.alt} width="506" height="1100" loading="lazy" />
              <figcaption>{shot.caption}</figcaption>
            </figure>
          ))}
        </div>

        <h3 className="potator__sub">Each turn, move one potato</h3>
        <div className="how__grid potator__moves">
          {POTATOR_MOVES.map((move) => (
            <article className="step step--sprout" key={move.title}>
              <span className={`pmark pmark--${move.mark}`} aria-hidden="true" />
              <h3>{move.title}</h3>
              <p>{move.body}</p>
            </article>
          ))}
        </div>
        <p className="potator__rules">
          Nobody can land on a pit, but a potato can leap over one. The fire is your turn timer.
          When the board is full, <strong>most potatoes wins</strong>.
        </p>

        <h3 className="potator__sub">Ways to play</h3>
        <div className="potator__modes">
          {POTATOR_MODES.map((mode) => (
            <article className="pmode" key={mode.title}>
              <span className="pmode__icon" aria-hidden="true">{mode.icon}</span>
              <div>
                <h4>{mode.title}</h4>
                <p>{mode.body}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="potator__account">
          <img src={asset('potator-icon.png')} alt="" width="56" height="56" />
          <p>
            <strong>No account needed to start.</strong> Download it and play, even offline. You only
            sign in to play people online. Win games to unlock new outfits in the potato studio.
          </p>
        </div>

        <StoreButtons ios={POTATOR_IOS_URL} android={POTATOR_ANDROID_URL} />

        <nav className="potator__links" aria-label="Potator help">
          <a href={LINKS.potatorPrivacy}>Privacy policy</a>
          <a href={LINKS.potatorSupport}>Support</a>
          <a href={LINKS.deleteAccount}>Delete your account</a>
        </nav>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <span className="footer__brand">
        <img className="footer__icon" src={ICON_URL} alt="" width="34" height="34" /> Move Fat Potato
      </span>
      <p className="footer__tag">Walk. Take the map. Repeat.</p>
      <StoreButtons />
      <nav className="footer__links" aria-label="Policies">
        <a href={LINKS.privacy}>Privacy policy</a>
        <a href={LINKS.potatorPrivacy}>Potator privacy</a>
        <a href={LINKS.potatorSupport}>Potator support</a>
        <a href={LINKS.deleteAccount}>Delete your account</a>
      </nav>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Hero />
      <main>
        <HowItWorks />
        <Map />
        <Potator />
      </main>
      <Footer />
    </>
  );
}
