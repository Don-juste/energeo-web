import { QUESTIONS } from "@/lib/questions";

// <details> : s'ouvre et se ferme sans JavaScript, et le texte reste lisible par Google.
export function Faq() {
  return (
    <div className="flex flex-col gap-3">
      {QUESTIONS.map((q, i) => (
        <details key={q.question} open={i === 0} className="group rounded-box border border-trait bg-white">
          <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 px-5 py-3 text-[17px] font-bold text-encre">
            {q.question}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </summary>
          <p className="px-5 pb-5 leading-relaxed text-gris">{q.reponse}</p>
        </details>
      ))}
    </div>
  );
}
