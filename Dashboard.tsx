import type { Question, Response } from '../types';
import { Review } from './Review';
export function Dashboard({ questions, responses }: { questions: Question[]; responses: Response[] }) {
  return <><h2>Private dashboard</h2>{responses.length ? <><button className="no-print" onClick={() => window.print()}>Print / Save as PDF</button>{responses.map(r => <Review key={r.attorney_id} questions={questions} draft={r}/>)}</> : <section className="panel">No submitted response yet.</section>}</>;
}
