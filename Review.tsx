import type { Draft, Question } from '../types';
export function Review({ questions, draft }: { questions: Question[]; draft: Draft }) {
  return <div className="panel review">{questions.map((q, i) => <section key={q.id}><h3>{i + 1}. {q.question}</h3><p>{draft.answers[q.id]?.trim() || 'Not answered'}</p></section>)}<h3>Additional comments</h3><p>{draft.comments || 'None'}</p></div>;
}
