import { Link } from '@/i18n/routing';

export const CLIENT_NEEDS = [
  { id: 'audit', title: 'Je ne sais pas par où commencer', service: 'Audit IA', text: 'Faire le point sur vos tâches, vos outils et les premières pistes utiles.', examples: 'Priorités · données · premier cas d’usage' },
  { id: 'integration', title: 'Je veux automatiser une tâche', service: 'Intégration', text: 'Relier vos outils et cadrer un processus concret à améliorer.', examples: 'E-mails · documents · CRM · suivi client' },
  { id: 'formation', title: 'Je veux former mon équipe', service: 'Formation', text: 'Préparer un atelier adapté aux métiers et au niveau de votre équipe.', examples: 'ChatGPT · Copilot · Claude · bonnes pratiques' },
  { id: 'strategie', title: 'Je veux structurer mon projet IA', service: 'Accompagnement', text: 'Clarifier les étapes, les responsabilités et les contrôles de votre projet.', examples: 'Feuille de route · organisation · suivi' },
] as const;

export default function ClientJourney() {
  return (
    <section id="choisir-mon-besoin" aria-labelledby="client-journey-title" className="scroll-mt-32 bg-[#F5F5F5] px-4 py-12 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold text-[#CC0000]">Un point de départ adapté à votre PME</p>
        <h2 id="client-journey-title" className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-[#1B2A4A] sm:text-4xl">Que souhaitez-vous améliorer ?</h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">Choisissez votre objectif. Vous pourrez le modifier et préciser votre situation avant de nous envoyer votre demande.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {CLIENT_NEEDS.map((need) => (
            <Link key={need.id} href={`/contact?besoin=${need.id}#votre-projet`} className="group flex min-h-56 flex-col rounded-3xl border border-slate-200 bg-white p-6 text-left transition-colors hover:border-[#1B2A4A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#CC0000] sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#CC0000]">{need.service}</span>
              <h3 className="mt-3 text-xl font-semibold leading-snug text-[#1B2A4A]">{need.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-slate-600">{need.text}</p>
              <p className="mt-4 text-sm leading-relaxed text-slate-500">{need.examples}</p>
              <span className="mt-auto flex min-h-12 items-center gap-3 pt-5 font-semibold text-[#1B2A4A]">Préparer ma demande <span aria-hidden="true">→</span></span>
            </Link>
          ))}
        </div>
        <p className="mt-6 text-sm leading-relaxed text-slate-600">Votre besoin → votre projet → vos coordonnées. Aucune demande n’est envoyée avant votre validation.</p>
      </div>
    </section>
  );
}
