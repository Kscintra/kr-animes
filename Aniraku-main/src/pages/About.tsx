import { FaCheckCircle } from 'react-icons/fa';
import { useSeo, breadcrumbLd } from '../utils/seo';

const FEATURES = [
  {
    title: 'Um catálogo completo',
    body: 'Old classics and current seasons sit on the same shelf, powered by AniList metadata.',
  },
  {
    title: 'Legendado e dublado',
    body: 'Choose the audio track and subtitle language that fit the way you watch.',
  },
  {
    title: 'Feito para assistir na TV',
    body: 'A cinematic desktop layout and a thumb-friendly phone layout, from the same source.',
  },
  {
    title: 'Sua lista acompanha você',
    body: 'Sign in only when you want to sync bookmarks, history and ratings across devices.',
  },
  {
    title: 'Não precisa criar conta',
    body: 'Browse, search and watch as a guest. An account is optional, not a toll gate.',
  },
  {
    title: 'Uma experiência simples',
    body: 'Focused on the catalog and playback, without clutter or unnecessary distractions.',
  },
];

const About = () => {
  useSeo({
    title: 'Sobre o KR Animes — Streaming de animes',
    description:
      'What KR animes is and how it works. A free anime streaming client powered by AniList metadata, with no ads and no required account.',
    canonicalPath: '/about',
    jsonLd: breadcrumbLd('About', '/about'),
  });

  return (
    <div className='pageShell editorialPage'>
      <header className='pageIntro editorialIntro'>
        <p className='pageKicker'>Sobre o KR Animes</p>
        <h1 className='pageTitle'>Seu lugar para assistir animes com tranquilidade.</h1>
        <p className='pageLede'>
          KR animes is a free client for finding and watching anime. It is built
          around the catalog, not the clutter: one clear shelf, a player that
          stays out of the way, and an account you only need when you want one.
        </p>
      </header>

      <div className='editorialSplit'>
        <section className='editorialCard'>
          <h2>O que é o KR Animes</h2>
          <p>
            KR animes is an anime streaming site where you can watch in HD with
            subtitles or dubbing without creating an account. Titles, artwork,
            scores and airing data come from AniList; playback comes from
            third-party sources.
          </p>
          <h2>É seguro?</h2>
          <p>
            No payment details, no identity documents and no advertising. Guest
            activity stays in your browser.
          </p>
          <h2>Por que existe</h2>
          <p>
            The project started as a cleaner way to browse and watch anime.
            Everything is built around a fast, distraction-free experience.
          </p>
        </section>
      </div>

      <section className='editorialCard featureSection'>
        <h2>O que você encontra</h2>
        <div className='featureGrid'>
          {FEATURES.map((feature) => (
            <div className='featureRow' key={feature.title}>
              <FaCheckCircle aria-hidden='true' />
              <div>
                <strong>{feature.title}</strong>
                <p>{feature.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
