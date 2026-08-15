import { useEffect, useState } from 'react';
import TerritoryDemo from './TerritoryDemo.jsx';

const IOS_URL = 'https://apps.apple.com/us/app/move-fat-potato/id6760516218';
const ANDROID_URL = 'https://play.google.com/store/apps/details?id=com.louisnot.movefatpotato';

// Resolve public assets against Vite's base so they work under /mfp/ on Pages.
const ICON_URL = `${import.meta.env.BASE_URL}icon.png`;

const HOW = [
  { icon: '🚶', tint: 'blue', title: 'Just walk', body: 'Your steps come straight from your phone’s health app. Every bit of ground you walk in real life turns into a square on the map.' },
  { icon: '🎨', tint: 'red', title: 'Claim the map', body: 'Every square you walk turns your team’s color — red, blue, or yellow. Whoever walked it last owns it, so steal your friends’ squares right back.' },
  { icon: '🏆', tint: 'gold', title: 'Win the season', body: 'Squares stay yours for the whole season. When it ends, the team with the most colored-in map wins. Then it resets and everyone starts over.' },
];

function useCountdown(target) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, target - now);
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff % 86400000) / 3600000),
    m: Math.floor((diff % 3600000) / 60000),
    s: Math.floor((diff % 60000) / 1000),
  };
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

function StoreButtons() {
  return (
    <div className="stores">
      <a className="store store--ios" href={IOS_URL} target="_blank" rel="noopener noreferrer">
        <AppleIcon />
        <span className="store__text">
          <small>Download on the</small>
          <strong>App Store</strong>
        </span>
      </a>
      <a className="store store--android" href={ANDROID_URL} target="_blank" rel="noopener noreferrer">
        <PlayIcon />
        <span className="store__text">
          <small>Get it on</small>
          <strong>Google Play</strong>
        </span>
      </a>
    </div>
  );
}

function Hero() {
  // Matches the backend's real Season 1 start (seasonService.js FIRST_SEASON_START):
  // 2026-09-01T14:00:00Z = 10 AM Eastern.
  const { d, h, m, s } = useCountdown(Date.UTC(2026, 8, 1, 14, 0, 0));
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
          It&rsquo;s a walking game. Every street you walk gets colored in for your team.
          Out-walk your friends, take over the map, and be on top when the season ends.
        </p>

        <StoreButtons />

        <div className="season">
          <span className="season__label">🏆 Season&nbsp;1 kicks off in</span>
          <div className="countdown">
            {[['Days', d], ['Hrs', h], ['Min', m], ['Sec', s]].map(([u, v]) => (
              <div className="countdown__unit" key={u}>
                <span className="countdown__num">{String(v).padStart(2, '0')}</span>
                <span className="countdown__lbl">{u}</span>
              </div>
            ))}
          </div>
        </div>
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
        Pick a team and color in the squares &mdash; the other teams are already going for it.
        Grab this map and take it over.
      </p>
      <TerritoryDemo />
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
      </main>
      <Footer />
    </>
  );
}
