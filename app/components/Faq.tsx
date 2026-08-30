export const FAQ_ITEMS = [
  {
    question: "What is nearshoring to South Africa?",
    answer:
      "Nearshoring to South Africa means delegating software development to engineering teams based in South Africa while keeping close time-zone, language and cultural alignment with your business. South Africa runs on GMT+2 (SAST), which overlaps the entire working day in the UK, Ireland and Western Europe, so it delivers the collaboration of nearshoring at offshore rates.",
  },
  {
    question:
      "Why choose Southern Africa instead of Eastern Europe or Asia for nearshore development?",
    answer:
      "South Africa and Zimbabwe offer a 1–2 hour time difference from the UK and Ireland and near-perfect overlap with Central European Time, English as the primary business language, a Commonwealth-aligned business culture, and data-protection law (POPIA) that maps closely to UK GDPR and EU GDPR. Day rates are typically 40–60% lower than in the UK and Eurozone.",
  },
  {
    question: "Which countries does Zano Technologies serve?",
    answer:
      "We work with businesses across the United Kingdom, Ireland, the Netherlands, Germany, France, Belgium and the wider Western Europe region. Zano Technologies is headquartered in the UK with delivery centres in South Africa and Zimbabwe.",
  },
  {
    question: "What time zone do your developers work in?",
    answer:
      "Our engineers in South Africa and Zimbabwe work in GMT+2 (South Africa Standard Time). That gives 7–9 hours of live overlap with UK and Irish teams and a full working-day overlap with Central European Time, with no overnight handoffs.",
  },
  {
    question: "Do your developers speak English?",
    answer:
      "Yes. English is the primary business and working language across our teams in South Africa and Zimbabwe, and all engineers are fluent English speakers experienced in working directly with UK and European stakeholders.",
  },
  {
    question: "Is nearshore development in South Africa GDPR compliant?",
    answer:
      "South Africa's Protection of Personal Information Act (POPIA) is closely aligned with UK GDPR and EU GDPR. We put data-processing agreements, access controls and secure development practices in place so that European clients can meet their compliance obligations.",
  },
  {
    question: "What technologies do your nearshore teams specialise in?",
    answer:
      "Our teams specialise in Java and Spring Boot, Golang, Python, C#/.NET, Kotlin and PHP on the backend, with Angular, React, Node.js and TypeScript on the frontend, deployed on Docker, Kubernetes, AWS, GCP and Azure.",
  },
  {
    question: "How quickly can you set up a nearshore team?",
    answer:
      "For staff augmentation we can usually place vetted senior engineers within 2–4 weeks. A full dedicated cross-functional team typically takes 4–8 weeks to assemble depending on the stack and seniority mix.",
  },
];

export default function Faq() {
  return (
    <section
      aria-labelledby="faq-heading"
      className="py-20 px-6 bg-white dark:bg-black"
    >
      <div className="max-w-3xl mx-auto">
        <h2
          id="faq-heading"
          className="text-3xl md:text-4xl font-bold mb-4 text-foreground text-center"
        >
          Nearshoring to Southern Africa: frequently asked questions
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-12 text-center">
          Common questions from UK, Irish and Western European businesses considering
          nearshore software development in South Africa and Zimbabwe.
        </p>

        <div className="divide-y divide-gray-200 dark:divide-gray-700 border-y border-gray-200 dark:border-gray-700">
          {FAQ_ITEMS.map((item) => (
            <details key={item.question} className="group py-5">
              <summary className="flex cursor-pointer items-center justify-between gap-4 text-lg font-semibold text-foreground list-none">
                {item.question}
                <span className="text-primary transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="mt-3 text-gray-600 dark:text-gray-300 leading-relaxed">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
