import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';

// Genre collection strip under the hero. The structural role matches the
// familiar "browse by source" band on film/TV services, but the tiles are
// Aniraku's own genre fields rather than another site's provider branding.

const COLLECTIONS = [
  { value: 'Action', label: 'Ação', bg: '#2b1510', ink: '#ff9c82' },
  { value: 'Adventure', label: 'Aventura', bg: '#1b2415', ink: '#d4ecb4' },
  { value: 'Comedy', label: 'Comédia', bg: '#2b2312', ink: '#f2d48a' },
  { value: 'Drama', label: 'Drama', bg: '#211a25', ink: '#dcc2ee' },
  { value: 'Fantasy', label: 'Fantasia', bg: '#12262a', ink: '#a7e0e5' },
  { value: 'Horror', label: 'Terror', bg: '#241214', ink: '#f1a5aa' },
  { value: 'Mecha', label: 'Mecha', bg: '#151f2b', ink: '#a7c6ea' },
  { value: 'Mystery', label: 'Mistério', bg: '#1c2015', ink: '#d6dfa6' },
  { value: 'Romance', label: 'Romance', bg: '#29151d', ink: '#f0b0c6' },
  { value: 'Sci-Fi', label: 'Ficção científica', bg: '#10221f', ink: '#9fe0ce' },
  { value: 'Slice of Life', label: 'Cotidiano', bg: '#272114', ink: '#eed49a' },
  { value: 'Sports', label: 'Esportes', bg: '#12231b', ink: '#9fd9b6' },
];

export const BrowseStrip = () => (
  <section className='browseStripSection' aria-labelledby='browse-genres'>
    <div className='browseStripHead'>
      <h2 id='browse-genres'>Explore por gênero</h2>
      <Link to='/search?sort=POPULARITY_DESC'>Ver todos</Link>
    </div>
    <div className='browseStripRow'>
      {COLLECTIONS.map((collection) => (
        <Link
          key={collection.label}
          to={`/search?genres=${encodeURIComponent(collection.value)}&sort=POPULARITY_DESC`}
          className='browseTile'
          style={
            {
              '--tile-bg': collection.bg,
              '--tile-ink': collection.ink,
            } as CSSProperties
          }
        >
          {collection.label}
        </Link>
      ))}
    </div>
  </section>
);

export default BrowseStrip;
