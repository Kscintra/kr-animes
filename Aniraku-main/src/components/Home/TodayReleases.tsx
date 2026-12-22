import { useEffect, useMemo, useState } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { fetchAiringDay, type AiringEntry } from '../../hooks/useApi';
import { filterAdult, useNsfw } from '../../hooks/useNsfw';
import { resolveDisplayTitle } from '../../lib/displayLanguage';
import { infoPathFor } from '../../utils/animePaths';

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  width: 100%;
`;

const Heading = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;

  h2 {
    margin: 0;
    color: var(--global-text);
    font-size: 1.25rem;
    font-weight: 700;
  }

  a {
    color: var(--primary-accent);
    font-size: 0.85rem;
    font-weight: 600;
    text-decoration: none;
  }
`;

const Rail = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 10rem), 1fr));
  gap: 0.85rem;
`;

const ReleaseCard = styled(Link)`
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  color: var(--global-text);
  text-decoration: none;
  background: var(--surface-1);
  border: 1px solid var(--global-border-color);
  border-radius: var(--radius-md);
  transition: transform 0.18s ease, border-color 0.18s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: var(--global-text-muted);
  }

  img {
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    background: var(--global-primary-skeleton);
  }

  .details {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    padding: 0.65rem;
  }

  .title {
    overflow: hidden;
    font-size: 0.88rem;
    font-weight: 650;
    line-height: 1.35;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }

  .episode {
    color: var(--global-text-muted);
    font-size: 0.78rem;
  }
`;

const Empty = styled.p`
  margin: 0;
  padding: 1rem;
  color: var(--global-text-muted);
  background: var(--surface-1);
  border-radius: var(--radius-md);
`;

function getTodayWindow() {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  return {
    greater: Math.floor(start.getTime() / 1000) - 1,
    lesser: Math.floor(end.getTime() / 1000),
  };
}

export const TodayReleases = () => {
  const [entries, setEntries] = useState<AiringEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const { nsfwEnabled } = useNsfw();

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const { greater, lesser } = getTodayWindow();
        const result = await fetchAiringDay(greater, lesser, 1, 50);
        if (!cancelled) {
          setEntries(result.entries);
          setFailed(false);
        }
      } catch (error) {
        console.error('Falha ao carregar lançamentos de hoje:', error);
        if (!cancelled) setFailed(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const visibleEntries = useMemo(
    () => filterAdult(entries, nsfwEnabled),
    [entries, nsfwEnabled],
  );

  return (
    <Section aria-labelledby='todayReleasesTitle'>
      <Heading>
        <h2 id='todayReleasesTitle'>Lançamentos de hoje</h2>
        <Link to='/schedule'>Ver calendário</Link>
      </Heading>
      {loading ? (
        <Empty>Carregando episódios previstos para hoje...</Empty>
      ) : failed ? (
        <Empty>Não foi possível carregar os lançamentos agora.</Empty>
      ) : visibleEntries.length === 0 ? (
        <Empty>Nenhum episódio previsto para hoje.</Empty>
      ) : (
        <Rail>
          {visibleEntries.map((entry) => {
            const anime = entry.anime;
            const title = resolveDisplayTitle(anime.title);
            return (
              <ReleaseCard
                key={`${anime.id}-${entry.episode}-${entry.airingAt}`}
                to={infoPathFor({ id: anime.id, title: anime.title })}
              >
                {anime.image ? <img src={anime.image} alt={title} loading='lazy' /> : <img alt='' />}
                <span className='details'>
                  <span className='title'>{title}</span>
                  <span className='episode'>Episódio {entry.episode} · {new Date(entry.airingAt * 1000).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span>
                </span>
              </ReleaseCard>
            );
          })}
        </Rail>
      )}
    </Section>
  );
};

export default TodayReleases;
