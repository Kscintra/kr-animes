// DMCA page content.
import { useSeo, breadcrumbLd } from '../utils/seo';
import LegalPage from '../components/LegalPage';

const sections = [
  { id: 'scope', label: 'O que controlamos' },
  { id: 'notice', label: 'Enviar uma denúncia' },
  { id: 'review', label: 'Processo de análise' },
  { id: 'counter', label: 'Contr notificação' },
  { id: 'community', label: 'Conteúdo da comunidade' },
];

const Dmca = () => {
  useSeo({
    title: 'Direitos autorais e notificações DMCA | KR Animes',
    description:
      'Copyright and DMCA notices for KR animes — how to submit a copyright concern or community-content report, and how reviews and counter-notices work.',
    canonicalPath: '/dmca',
    jsonLd: breadcrumbLd('Direitos autorais e DMCA', '/dmca'),
  });

  return (
    <LegalPage
      title='Direitos autorais e DMCA'
      eyebrow='Direitos autorais e denúncias de conteúdo'
      revision='August 29, 2026'
      intro='This page explains how to report a copyright concern or community-content issue to KR animes. It is written for transparency and intake; it is not a promise that every notice creates a legal obligation in every jurisdiction.'
      sections={sections}
    >
      <h2 id='scope'>1. O que o KR Animes controla</h2>
      <p>KR animes is a discovery and playback client. It uses third-party metadata and source-resolution paths; it does not intentionally host or maintain a permanent library of episode files on KR animes servers. We cannot delete a file from an unrelated third-party host through a KR animes notice.</p>
      <p>When a valid concern identifies a specific KR animes-controlled page, metadata record, resolver path, comment, profile, or other project-controlled surface, we can review what the client or service exposes and may restrict, correct, or remove that surface where appropriate.</p>

      <h2 id='notice'>2. O que incluir em uma denúncia de direitos autorais</h2>
      <p>A useful notice should include all of the following:</p>
      <ol>
        <li>Your name, organization, and contact information.</li>
        <li>A description or identification of the copyrighted work you represent.</li>
        <li>The exact KR animes URL, title, anime ID, episode reference, or comment URL at issue. Screenshots may help, but a screenshot alone is not a precise location.</li>
        <li>A good-faith statement that the challenged use is not authorized by the copyright owner, its agent, or the law.</li>
        <li>A statement that the information is accurate and, where applicable, that you are authorized to act for the owner.</li>
        <li>Your physical or electronic signature.</li>
      </ol>
      <p>Do not send passwords, payment details, identity documents, or unrelated private information. Use a professional contact address and redact sensitive material unless it is genuinely needed for review.</p>

      <h2 id='review'>3. Análise e resposta</h2>
      <p>We may acknowledge receipt, request missing information, compare the report with the relevant project data, and take proportionate action. Possible actions include correcting or hiding a metadata link, restricting a resolver path, removing community content, or explaining why the reported material is not controlled by KR animes. A notice sent here is not automatically a notice to a third-party provider or a substitute for that provider’s own reporting process.</p>
      <p>We cannot guarantee a response time, a particular remedy, or removal from third-party hosts. Repeat, fraudulent, incomplete, or abusive notices may be declined. When appropriate, we may preserve records needed to investigate abuse or comply with law.</p>

      <h2 id='counter'>4. Counter-notices</h2>
      <p>If a KR animes-controlled page or community item was restricted in error, you may reply with the specific material, the reason you believe the action was mistaken, your contact information, and any statement or signature required by the law that applies to your situation. A counter-notice may be shared with the reporting party where required or appropriate. A formal DMCA counter-notice can carry legal consequences, so obtain qualified legal advice before submitting one.</p>

      <h2 id='community'>5. Denúncias da comunidade e segurança</h2>
      <p>Read the <a href='/community-guidelines'>Community Guidelines</a> first. Emergency or immediate safety concerns should be reported to the appropriate local emergency or law-enforcement service; KR animes is not an emergency-response channel.</p>
    </LegalPage>
  );
};

export default Dmca;
