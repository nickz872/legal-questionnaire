import { useEffect, useRef, useState } from 'react';
import type { Draft, Question, Response } from '../types';
import { saveResponse } from '../lib/api';
import { QuestionCard } from './QuestionCard';
import { ProgressBar } from './ProgressBar';
import { Review } from './Review';
export function Questionnaire({ userId, questions, initial }: { userId: string; questions: Question[]; initial?: Response }) {
  const [draft, setDraft] = useState<Draft>({ answers: initial?.answers || {}, comments: initial?.comments || '' });
  const [submitted, setSubmitted] = useState(initial?.submitted || false);
  const [review, setReview] = useState(false);
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const dirty = useRef(false);
  const queue = useRef<Promise<void>>(Promise.resolve());
  function persist(snapshot: Draft, final: boolean) {
    const task = queue.current.catch(() => {}).then(() => saveResponse(userId, snapshot, final));
    queue.current = task; return task;
  }
  useEffect(() => {
    if (!dirty.current || submitted || review) return;
    setStatus('Unsaved changes');
    let active = true;
    const timer = window.setTimeout(() => {
      setStatus('Saving…');
      persist(draft, false).then(() => { if (active) setStatus('Draft saved'); }).catch(() => { if (active) setStatus('Save failed. Use Save draft to retry.'); });
    }, 800);
    return () => { active = false; window.clearTimeout(timer); };
  }, [draft, submitted, review]);
  async function save(final: boolean) {
    setBusy(true); setStatus('Saving…');
    try { await persist(draft, final); dirty.current = false; setStatus(final ? 'Submitted' : 'Draft saved'); if (final) setSubmitted(true); }
    catch { setStatus('Unable to save. Please retry before leaving.'); }
    finally { setBusy(false); }
  }
  if (submitted) return <><section className="panel"><h2>Response submitted</h2><p>Your response has been recorded.</p></section><Review questions={questions} draft={draft}/></>;
  const answered = questions.filter(q => draft.answers[q.id]?.trim()).length;
  return <><h2>{review ? 'Review your response' : 'Questionnaire'}</h2><p>Please clarify the following points.</p><ProgressBar answered={answered} total={questions.length}/><fieldset disabled={busy}>{review ? <><Review questions={questions} draft={draft}/><p>Unanswered questions are permitted. Submission is final.</p><button type="button" className="secondary" onClick={() => setReview(false)}>Back to edit</button><button type="button" onClick={() => void save(true)}>Confirm submission</button></> : <>{questions.map((q,i) => <QuestionCard key={q.id} question={q} index={i} value={draft.answers[q.id] || ''} onChange={value => { dirty.current = true; setDraft(old => ({ ...old, answers: { ...old.answers, [q.id]: value } })); }}/>) }<section className="panel"><label htmlFor="comments">Additional comments (optional)</label><textarea id="comments" rows={4} value={draft.comments} onChange={e => { dirty.current = true; setDraft(old => ({ ...old, comments: e.target.value })); }}/></section><button type="button" className="secondary" onClick={() => void save(false)}>Save draft</button><button type="button" onClick={() => setReview(true)}>Review response</button></>}</fieldset><p role="status">{status}</p></>;
}
