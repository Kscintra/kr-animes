import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiX, FiHome, FiTrendingUp, FiCalendar, FiClock, FiSettings, FiLogIn, FiUserPlus } from 'react-icons/fi';
import { useTheme } from '../ThemeContext';
import { useAuth } from '../../client/useAuth';
import { useAuth as useSupabaseAuth } from '../../hooks/useAuth';
import { avatarUrl, defaultAvatar } from '../../lib/avatars';
import { BRAND_LOGO } from '../../lib/brand';

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const THEMES = ['dark', 'anilist', 'catppuccin'] as const;
type ThemeName = (typeof THEMES)[number];

const THEME_LABELS: Record<ThemeName, string> = {
  dark: 'Dark',
  anilist: 'AniList',
  catppuccin: 'Catppuccin',
};

const NAV_ITEMS = [
  { name: 'Início', path: '/', icon: FiHome },
  { name: 'Em alta', path: '/trending', icon: FiTrendingUp },
  { name: 'Programação', path: '/schedule', icon: FiCalendar },
  { name: 'Histórico', path: '/history', icon: FiClock },
];

const SideMenu = ({ isOpen, onClose }: SideMenuProps) => {
  const location = useLocation();
  const { theme, setTheme } = useTheme();
  const { isLoggedIn, userData } = useAuth();
  // Supabase account state (null outside provider = guest)
  const supabaseAuth = useSupabaseAuth();
  const supabaseUser = supabaseAuth?.user ?? null;
  const supabaseProfile = supabaseAuth?.profile ?? null;
  const supabaseAvatar: string | null =
    supabaseUser &&
    (supabaseAuth?.uploadedAvatarUrl ||
      avatarUrl(supabaseProfile?.avatar_url) ||
      defaultAvatar(supabaseUser.id).url);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setMounted(true);
    } else {
      const timer = setTimeout(() => setMounted(false), 400);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  return (
    <>
      {mounted && (
        <div
          className={`sideMenuBackdrop ${isOpen ? 'open' : ''}`}
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <div className={`sideMenu ${isOpen ? 'open' : ''}`} role="dialog" aria-label="Menu lateral">
        <div className="sideMenuHeader">
          <Link to="/" className="sideMenuLogo" onClick={onClose} title="KR animes">
            <img src={BRAND_LOGO} alt="KR animes" />
          </Link>
          <button
            className="sideMenuClose"
            onClick={onClose}
            aria-label="Fechar menu"
            tabIndex={-1}
          >
            <FiX />
          </button>
        </div>

        <nav className="sideMenuNav" aria-label="Side navigation">
          <div className="navList">
            {(supabaseUser
              ? NAV_ITEMS
              : [
                  ...NAV_ITEMS,
                  { name: 'Entrar', path: '/login', icon: FiLogIn },
                  { name: 'Cadastrar-se', path: '/signup', icon: FiUserPlus },
                ]
            ).map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`navItem ${isActive ? 'active' : ''}`}
                  onClick={onClose}
                >
                  <Icon className="navIcon" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        <div className="themeSection">
          <div className="themeButtons">
            {THEMES.map((t) => (
              <button
                key={t}
                className="themeBtn"
                onClick={() => setTheme(t)}
                title={THEME_LABELS[t].toUpperCase()}
                aria-label={`Switch to ${THEME_LABELS[t]} theme`}
                data-current={theme === t ? 'true' : 'false'}
              >
                {THEME_LABELS[t]}
              </button>
            ))}
          </div>
        </div>

        <div className="bottomSection">
          <div className="profileRow">
            <Link
              to="/profile"
              className="profileLink"
              onClick={onClose}
              aria-label="Perfil"
            >
              {supabaseAvatar ? (
                <img
                  src={supabaseAvatar}
                  alt={
                    supabaseProfile?.display_name ||
                    supabaseProfile?.username ||
                    'Perfil'
                  }
                  className="profileAvatar"
                  referrerPolicy="no-referrer"
                />
              ) : isLoggedIn && userData?.avatar ? (
                <img
                  src={userData.avatar.large}
                  alt={userData.name || 'Perfil'}
                  className="profileAvatar"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <img src={BRAND_LOGO} alt="" className="profileFallback" />
              )}
              <div className="profileNameGroup">
                <span className="profileName">
                  {supabaseUser
                    ? supabaseProfile?.display_name ||
                      supabaseProfile?.username ||
                      'Perfil'
                    : userData?.name || 'Perfil'}
                </span>
                {supabaseUser && (
                  <span className="profileMeta">Conectado ao KR Animes</span>
                )}
              </div>
            </Link>
            <Link
              to="/profile/settings"
              className="settingsBtn"
              onClick={onClose}
              aria-label="Configurações"
              title="Configurações"
            >
              <FiSettings />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default SideMenu;
