import { ChevronRight } from "lucide-react";
import { useId, useRef, useState } from "react";

type FaqItemProps = {
  question: string;
  answer: string;
  expanded: boolean;
  onChange: (expanded: boolean) => void;
};

function FaqItem({ question, answer, expanded, onChange }: FaqItemProps) {
  const answerId = useId();
  const questionButton = useRef<HTMLButtonElement>(null);

  return (
    <div
      className="faq-overlay-item"
      data-expanded={expanded}
      onBlur={event => {
        if (expanded && !event.currentTarget.contains(event.relatedTarget)) onChange(false);
      }}
      onKeyDown={event => {
        if (event.key === "Escape" && expanded) {
          questionButton.current?.focus();
          onChange(false);
        }
      }}
    >
      <button
        ref={questionButton}
        type="button"
        className="faq-overlay-question"
        aria-expanded={expanded}
        aria-controls={answerId}
        onClick={() => onChange(!expanded)}
      >
        <ChevronRight size={16} aria-hidden="true" />
        <span>{question}</span>
      </button>
      <div id={answerId} className="faq-overlay-answer" tabIndex={-1} inert={!expanded} aria-hidden={!expanded}>
        <div><p>{answer}</p></div>
      </div>
    </div>
  );
}

export function FaqList({ items }: { items: ReadonlyArray<readonly [string, string]> }) {
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  return (
    <div className="faq-grid">
      {items.map(([question, answer]) => (
        <FaqItem
          key={question}
          question={question}
          answer={answer}
          expanded={openQuestion === question}
          onChange={expanded => setOpenQuestion(current => {
            if (expanded) return question;
            return current === question ? null : current;
          })}
        />
      ))}
    </div>
  );
}
