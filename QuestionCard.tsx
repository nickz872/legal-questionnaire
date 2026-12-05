import type { Question } from '../types';
export function QuestionCard({ question, index, value, onChange }: { question: Question; index: number; value: string; onChange: (value: string) => void }) {
  return <section className="panel"><label htmlFor={`q-${question.id}`}>{index + 1}. {question.question}</label><textarea id={`q-${question.id}`} rows={4} value={value} onChange={e => onChange(e.target.value)} placeholder="Enter your response"/></section>;
}
