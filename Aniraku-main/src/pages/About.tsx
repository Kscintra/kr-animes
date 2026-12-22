import { FaCheckCircle } from 'react-icons/fa';
import { useSeo, breadcrumbLd } from '../utils/seo';

const FEATURES = [
  {
    title: 'A deep catalog',
    body: 'Old classics and current seasons sit on the same shelf, powered by AniList metadata.',
  },
  {
    title: 'Sub and dub',
    body: 'Choose the audio track and subtitle language that fit the way you watch.',
  },
  {
    title: 'Built for the couch',
    body: 'A cinematic desktop layout and a thumb-friendly phone layout, from the same source.',
  },
  {
    title: 'Your list follows you',
    body: 'Sign in only when you want to sync bookmarks, history and ratings across devices.',
  },
  {
    title: 'No account required',
    body: 'Browse, search and watch as a guest. An account is optional, not a toll gate.',
  },
  {
    title: 'Clean experience',
    body: 'Focused on the catalog and playback, without clutter or unnecessary distractions.',
  },
];

const About = () => {
  useSeo({
    title: 'About KR animes — Free Anime Streaming',
    description:
      'What KR animes is and how it works. A free anime streaming client powered by AniList metadata, with no ads and no required account.',
    canonicalPath: '/about',
    jsonLd: breadcrumbLd('About', '/about'),
  });

  return (
    <div className='pageShell editorialPage'>
      <header className='pageIntro editorialIntro'>
        <p className='pageKicker'>About KR animes</p>
        <h1 className='pageTitle'>A quieter place to watch anime.</h1>
        <p className='pageLede'>
          KR animes is a free client for finding and watching anime. It is built
          around the catalog, not the clutter: one clear shelf, a player that
          stays out of the way, and an account you only need when you want one.
        </p>
      </header>

      <div className='editorialSplit'>
        <section className='editorialCard'>
          <h2>What this is</h2>
          <p>
            KR animes is an anime streaming site where you can watch in HD with
            subtitles or dubbing without creating an account. Titles, artwork,
            scores and airing data come from AniList; playback comes from
            third-party sources.
          </p>
          <h2>Is it safe?</h2>
          <p>
            No payment details, no identity documents and no advertising. Guest
            activity stays in your browser.
          </p>
          <h2>Why it exists</h2>
          <p>
            The project started as a cleaner way to browse and watch anime.
            Everything is built around a fast, distraction-free experience.
          </p>
        </section>
      </div>

      <section className='editorialCard featureSection'>
        <h2>What you get</h2>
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
