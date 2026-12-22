import { ArrowRight, Check, Mail } from 'lucide-react';
import { resolveKayhealthCta } from '@/lib/kayhealth';

// Only things KayHealth has built today (KayHealth landing-site plan, section 2).
// Nothing unproven here (see tests/kayhealth-card.test.mjs for the list): keep it that way.
const capabilities = [
  "Book, change a time or cancel, with each doctor's day on one screen",
  'Find a patient by the family phone number, with an "Is this the right patient?" check',
  "Patients book themselves with the clinic's own booking link and QR code",
  'Works in Hindi and English',
];

export default function KayHealthContent() {
  const cta = resolveKayhealthCta();

  return (
    <div className="font-sans selection:bg-blue-200/50 selection:text-blue-900 bg-slate-50">
      <section className="relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32 min-h-[80vh] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50" aria-hidden="true" />
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-200/20 rounded-full blur-[160px] pointer-events-none" aria-hidden="true" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-emerald-200/15 rounded-full blur-[140px] pointer-events-none" aria-hidden="true" />

        <div className="section-container relative z-10 w-full">
          <div className="max-w-3xl mx-auto rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 md:p-14 shadow-sm">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-200 bg-blue-50 text-sm font-medium text-blue-700">
              <span className="w-2 h-2 rounded-full bg-blue-500" aria-hidden="true" />
              Now onboarding founding clinics in Lucknow
            </div>

            <h1 className="mt-6 text-5xl sm:text-6xl font-display font-bold tracking-tight leading-[1.05] text-slate-900">
              KayHealth
              <br />
              <span className="text-gradient-health-light">The front desk for India&apos;s small clinics.</span>
            </h1>

            <p className="mt-6 text-lg md:text-xl leading-relaxed text-slate-600">
              Simple for the receptionist, Hindi first, honest with patients&apos; data.
            </p>

            <ul className="mt-8 space-y-3" aria-label="What KayHealth does today">
              {capabilities.map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-700 leading-relaxed">
                  <Check className="w-5 h-5 mt-1 shrink-0 text-blue-600" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <a
                href={cta.href}
                {...(cta.external ? { rel: 'noopener' } : {})}
                className="inline-flex items-center gap-2 px-8 py-4 text-lg font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-colors duration-300"
              >
                {cta.label}
                {cta.external ? (
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Mail className="w-5 h-5" aria-hidden="true" />
                )}
              </a>
            </div>

            <p className="mt-8 text-sm text-slate-500">KayHealth is built by Kaycore Technologies.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
