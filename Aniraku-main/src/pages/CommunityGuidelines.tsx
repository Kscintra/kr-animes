// Community guidelines content.
import { Link } from 'react-router-dom';
import LegalPage from '../components/LegalPage';
import { useSeo, breadcrumbLd } from '../utils/seo';

const sections = [
  { id: 'be-human', label: 'Respeito entre pessoas' },
  { id: 'not-allowed', label: 'O que não é permitido' },
  { id: 'reports', label: 'Denúncias' },
  { id: 'privacy', label: 'Privacidade e segurança' },
];

const CommunityGuidelines = () => {
  useSeo({
    title: 'Diretrizes da comunidade | KR Animes',
    description:
      'Community guidelines for KR animes — how to take part in comments, replies, profiles, and ratings, what is not allowed, and how reports work.',
    canonicalPath: '/community-guidelines',
    jsonLd: breadcrumbLd('Diretrizes da comunidade', '/community-guidelines'),
  });

  return (
    <LegalPage
      title='Diretrizes da comunidade'
      eyebrow='Comunidade e segurança'
      revision='August 29, 2026'
      intro='KR animes’s community should make it easier to talk about anime, not harder to feel safe. These guidelines apply to comments, replies, profiles, ratings, and any other community contribution.'
      sections={sections}
    >
      <h2 id='be-human'>1. Respeito entre pessoas</h2>
      <p>Talk about the show, the scene, or the idea. Disagree without targeting the person. Keep spoilers clearly marked when a reasonable viewer could encounter them before watching. Give other users room to enjoy different genres, languages, dubs, subtitles, and opinions. These guidelines apply wherever KR animes provides a community surface, including comments, replies, profiles, ratings, reports, and reactions.</p>

      <h2 id='not-allowed'>2. O que não é permitido</h2>
      <ul>
        <li>Harassment, threats, hate, sexual exploitation, or content involving minors.</li>
        <li>Doxxing, personal information, impersonation, or attempts to identify private users.</li>
        <li>Spam, scams, referral abuse, malware, phishing, or links intended to compromise devices.</li>
        <li>Copyright-infringing uploads, stolen personal material, or instructions to attack the service.</li>
        <li>Repeated spoilers, deliberate misinformation, brigading, or attempts to evade a moderation action.</li>
      </ul>
      <p>GIF reactions are optional decoration. Choose them as you would choose words: do not use them to harass someone, evade filters, or post content that would violate these guidelines if written out.</p>

      <h2 id='reports'>3. Denúncias e moderação</h2>
      <p>Report a community post or reply when it violates these guidelines. For copyright notices, use the <Link to='/dmca'>página de denúncias de direitos autorais e conteúdo</Link>.</p>
      <p>Reports should include the relevant URL, a concise description, and only the information needed to investigate. Maintainers may remove content, limit posting, suspend accounts, or take no action when a report does not establish a violation. Actions may be temporary or permanent and may be applied without public discussion to protect privacy or safety. Do not use public issues to post passwords, private legal documents, or personal contact details.</p>

      <h2 id='privacy'>4. Privacidade e segurança</h2>
      <p>Do not publish your email address, location, school, phone number, account credentials, private messages, or another person’s personal information. Community contributions may be visible to other users and may be retained when needed for moderation, security, or legal obligations. Read the <Link to='/privacy'>Privacy Policy</Link> to understand account data and local storage, and use Settings to clear supported history or delete your account.</p>
    </LegalPage>
  );
};

export default CommunityGuidelines;
