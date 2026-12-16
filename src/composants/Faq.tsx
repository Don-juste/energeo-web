import { QUESTIONS } from "@/lib/questions";

// Accordéon daisyUI sur <details> : s'ouvre sans JavaScript, et Google lit toutes les réponses.
export function Faq() {
  return (
    <div className="flex flex-col border-b border-trait">
      {QUESTIONS.map((q, i) => (
        <details key={q.question} open={i === 0} className="collapse-plus collapse rounded-none border-t border-trait">
          <summary className="collapse-title min-h-16 px-0 py-5 pe-12 text-lg font-bold text-encre transition-colors after:!end-1 after:text-2xl after:text-bleu hover:text-bleu">
            {q.question}
          </summary>
          <div className="collapse-content px-0">
            <p className="max-w-[60ch] pb-2 text-[17px] leading-relaxed text-gris">{q.reponse}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
