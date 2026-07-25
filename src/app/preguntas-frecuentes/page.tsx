import type { Metadata } from "next";
import { PageShell } from "@/components/public/PageShell";
import { SectionHeading } from "@/components/public/SectionHeading";
import { faqs } from "@/config/site";

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description: "Informacion sobre reservas, cancelaciones, cuidados y preparacion.",
};

export default function FaqPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <main className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <SectionHeading title="Preguntas frecuentes" text="Textos prudentes y editables. No reemplazan una consulta profesional cuando haya dudas de salud o tratamientos previos." />
          <div className="mt-10 divide-y divide-line border-y border-line">
            {faqs.map((faq) => (
              <details key={faq.question} className="py-5">
                <summary className="cursor-pointer list-none font-medium text-espresso">{faq.question}</summary>
                <p className="mt-3 text-sm leading-6 text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </main>
    </PageShell>
  );
}
