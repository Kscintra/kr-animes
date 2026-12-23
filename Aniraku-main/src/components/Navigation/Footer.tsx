import { Link } from 'react-router-dom';
import { BRAND_LOGO } from '../../lib/brand';
import { useTheme } from '../ThemeContext';

const THEMES = ['dark', 'anilist', 'catppuccin'] as const;
type ThemeName = (typeof THEMES)[number];

const THEME_LABELS: Record<ThemeName, string> = {
  dark: 'Dark',
  anilist: 'AniList',
  catppuccin: 'Catppuccin',
};

const Footer = () => {
  const { theme, setTheme } = useTheme();

  return (
    <footer className='siteFooter'>
      <Link to='/' className='footerBrand' aria-label='Página inicial do KR animes'>
        <img src={BRAND_LOGO} alt='' width='40' height='40' />
        <span>KR animes</span>
      </Link>

      <p className='footerDisclaimer'>
        O KR animes não hospeda, armazena nem distribui arquivos de mídia. Todo o conteúdo é
        fornecido por serviços de terceiros. Catálogo de animes e plataforma de reprodução de código aberto.
      </p>

      <nav className='footerNav' aria-label='Rodapé'>
        <Link to='/about'>Sobre</Link>
        <Link to='/faq'>FAQ</Link>
        <Link to='/privacy'>Privacidade</Link>
        <Link to='/cookies'>Cookies</Link>
        <Link to='/terms'>Termos</Link>
        <Link to='/dmca'>DMCA</Link>
        <Link to='/license'>Licença AGPL</Link>
        <Link to='/community-guidelines'>Diretrizes da comunidade</Link>
      </nav>

      <div className='footerMeta'>
        <span>© 2026 KR animes · AGPL-3.0 · v2.1.0</span>
        <details className='footerTheme'>
          <summary>Tema</summary>
          <div className='footerThemeOptions'>
            {THEMES.map((name) => (
              <button
                key={name}
                type='button'
                onClick={() => setTheme(name as never)}
                data-current={theme === name}
                aria-pressed={theme === name}
              >
                {THEME_LABELS[name]}
              </button>
            ))}
          </div>
        </details>
      </div>

      <p className='footerAttribution'>
        Este produto utiliza o TMDB e suas APIs, mas não é endossado, certificado
        nem aprovado pelo TMDB. Não possui afiliação com o AniList ou qualquer
        estúdio.
      </p>
    </footer>
  );
};

export default Footer;
