import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  FiBell,
  FiCalendar,
  FiClock,
  FiDownload,
  FiLogIn,
  FiSearch,
  FiSettings,
  FiShuffle,
  FiUser,
  FiUserPlus,
  FiVideo,
} from 'react-icons/fi';
import Notifications, { useNotifications } from '../Notifications';
import { useAuth } from '../../client/useAuth';
import { useAuth as useSupabaseAuth } from '../../hooks/useAuth';
import { avatarUrl, defaultAvatar } from '../../lib/avatars';
import { BRAND_LOGO } from '../../lib/brand';
import { pickRandomAnime, warmRandomPool } from '../../lib/randomAnime';
import { setUnreadFavicon } from '../../lib/faviconBadge';
import { infoPathFor } from '../../utils/animePaths';
import { showToast } from '../Toaster';

// Public-facing chrome: a brand lockup on the left and one floating nav
// island on the right. The island mirrors the page architecture users
// expect from a modern film/TV service while keeping KR animes's routes,
// account state and notification drawer intact.

const PRIMARY_LINKS = [
  { to: '/', label: 'Início', end: true },
  { to: '/movies', label: 'Filmes' },
  { to: '/series', label: 'Séries' },
];

const LIST_LINK = { to: '/lists', label: 'Minha lista' };

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [pickingRandom, setPickingRandom] = useState(false);
  const settingsRef = useRef<HTMLDivElement>(null);

  const { isLoggedIn, userData } = useAuth();
  const supabaseAuth = useSupabaseAuth();
  const supabaseUser = supabaseAuth?.user ?? null;
  const supabaseProfile = supabaseAuth?.profile ?? null;
  const { unreadCount, refresh: refreshUnread } = useNotifications();

  // Mirror unread state onto the browser-tab favicon.
  useEffect(() => {
    setUnreadFavicon(unreadCount > 0);
  }, [unreadCount]);

  const displayName =
    supabaseProfile?.display_name ||
    supabaseProfile?.username ||
    userData?.name ||
    'Membro do KR animes';
  const displayEmail = supabaseUser?.email || '';
  const avatar =
    (supabaseUser &&
      (supabaseAuth?.uploadedAvatarUrl ||
        avatarUrl(supabaseProfile?.avatar_url) ||
        defaultAvatar(supabaseUser.id).url)) ||
    userData?.avatar?.large ||
    null;
  const signedIn = Boolean(supabaseUser || isLoggedIn);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleRandom = async () => {
    if (pickingRandom) return;
    setPickingRandom(true);
    try {
      const anime = await pickRandomAnime();
      if (!anime) {
        showToast('Não foi possível escolher um anime aleatório. Tente novamente.', {
          type: 'error',
        });
        return;
      }
      setShowSettings(false);
      navigate(infoPathFor(anime));
    } catch {
      showToast('Não foi possível escolher um anime aleatório. Tente novamente.', {
        type: 'error',
      });
    } finally {
      setPickingRandom(false);
    }
  };

  useEffect(() => {
    setShowSettings(false);
    setShowNotifications(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (
        settingsRef.current &&
        !settingsRef.current.contains(event.target as Node)
      ) {
        setShowSettings(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowSettings(false);
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    const openNotifications = () => {
      refreshUnread();
      setShowNotifications(true);
    };
    window.addEventListener('global-shortcuts:open-notifications', openNotifications);
    return () =>
      window.removeEventListener(
        'global-shortcuts:open-notifications',
        openNotifications,
      );
  }, [refreshUnread]);

  useEffect(() => {
    const focusSearch = () => navigate('/search');
    window.addEventListener('global-shortcuts:focus-search', focusSearch);
    return () =>
      window.removeEventListener('global-shortcuts:focus-search', focusSearch);
  }, [navigate]);

  return (
    <>
      <header className={`topBar${scrolled ? ' scrolled' : ''}`}>
        <Link to='/' className='brandLockup' aria-label='Página inicial do KR animes'>
          <img src={BRAND_LOGO} alt='' width='35' height='35' />
          <span>KR animes</span>
        </Link>

        <div className='navIsland'>
          <nav className='navPrimary' aria-label='Navegação principal'>
            {PRIMARY_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `navLink${isActive ? ' active' : ''}`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <button
              type='button'
              className='navLink navRandom'
              onClick={() => void handleRandom()}
              onPointerEnter={() => void warmRandomPool().catch(() => {})}
              onFocus={() => void warmRandomPool().catch(() => {})}
              disabled={pickingRandom}
              title='Escolher um anime aleatório'
            >
              <FiShuffle
                aria-hidden='true'
                className={pickingRandom ? 'is-spinning' : undefined}
              />
              Random
            </button>
            <NavLink
              to={LIST_LINK.to}
              end
              className={({ isActive }) =>
                `navLink${isActive ? ' active' : ''}`
              }
            >
              {LIST_LINK.label}
            </NavLink>
          </nav>

          <div className='navActions'>
            <button
              type='button'
              className='navIconButton navRandomMobile'
              aria-label='Escolher um anime aleatório'
              title='Escolher um anime aleatório'
              onClick={() => void handleRandom()}
              onPointerEnter={() => void warmRandomPool().catch(() => {})}
              onFocus={() => void warmRandomPool().catch(() => {})}
              disabled={pickingRandom}
            >
              <FiShuffle
                aria-hidden='true'
                className={pickingRandom ? 'is-spinning' : undefined}
              />
            </button>
            <button
              type='button'
              className='navIconButton'
              aria-label='Buscar'
              onClick={() => navigate('/search')}
            >
              <FiSearch aria-hidden='true' />
            </button>

            <div className='settingsWrap' ref={settingsRef}>
              <button
                type='button'
                className='navIconButton'
                aria-label={
                  unreadCount > 0
                    ? `Settings — ${unreadCount} unread notification${
                        unreadCount === 1 ? '' : 's'
                      }`
                    : 'Configurações'
                }
                aria-expanded={showSettings}
                aria-controls='global-settings-menu'
                onClick={() => setShowSettings((open) => !open)}
              >
                <FiSettings aria-hidden='true' />
                {unreadCount > 0 && (
                  <span className='navNotifDot' aria-hidden='true' />
                )}
              </button>

              <div
                id='global-settings-menu'
                className={`settingsMenu${showSettings ? ' show' : ''}`}
                role='menu'
                aria-label='Menu da conta e do site'
              >
                <div className='menuAccount'>
                  {avatar ? (
                    <img
                      src={avatar}
                      alt=''
                      referrerPolicy='no-referrer'
                      className='menuAvatar'
                    />
                  ) : (
                    <span className='menuAvatar' aria-hidden='true'>
                      <FiUser size={16} />
                    </span>
                  )}
                  <div className='menuAccountText'>
                    <strong>{signedIn ? displayName : 'Bem-vindo ao KR animes'}</strong>
                    <span>
                      {signedIn
                        ? displayEmail || 'Conectado'
                        : 'Entre para sincronizar sua lista'}
                    </span>
                  </div>
                </div>

                {signedIn ? (
                  <Link to='/profile' className='menuItem' role='menuitem'>
                    <FiUser aria-hidden='true' />
                    Profile
                  </Link>
                ) : (
                  <>
                    <Link
                      to='/login'
                      className='menuItem'
                      role='menuitem'
                    >
                      <FiLogIn aria-hidden='true' />
                      Login
                    </Link>
                    <Link
                      to='/signup'
                      className='menuItem'
                      role='menuitem'
                    >
                      <FiUserPlus aria-hidden='true' />
                      Create account
                    </Link>
                  </>
                )}

                <button
                  type='button'
                  className='menuItem'
                  role='menuitem'
                  onClick={() => {
                    setShowSettings(false);
                    refreshUnread();
                    setShowNotifications(true);
                  }}
                >
                  <FiBell aria-hidden='true' />
                  Notifications
                  {unreadCount > 0 && (
                    <span className='menuCount'>
                      {unreadCount > 99 ? '99+' : unreadCount}
                    </span>
                  )}
                </button>
                <div className='menuDivider' />
                <Link to='/settings' className='menuItem' role='menuitem'>
                  <FiSettings aria-hidden='true' />
                  Settings
                </Link>
                <Link to='/history' className='menuItem' role='menuitem'>
                  <FiClock aria-hidden='true' />
                  Watch History
                </Link>
                <Link to='/schedule' className='menuItem' role='menuitem'>
                  <FiCalendar aria-hidden='true' />
                  Calendar
                </Link>
                <Link to='/shorts' className='menuItem' role='menuitem'>
                  <FiVideo aria-hidden='true' />
                  Shorts
                </Link>
                <div className='menuDivider' />
                <button
                  type='button'
                  className='menuItem'
                  role='menuitem'
                  onClick={() => {
                    setShowSettings(false);
                    window.dispatchEvent(new Event('kr-animes:open-install'));
                  }}
                >
                  <FiDownload aria-hidden='true' />
                  Install app
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <Notifications
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
      />
    </>
  );
};

export default Navbar;
