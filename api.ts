import { db } from './supabase';
import type { Draft, Question, Response, Role } from '../types';
export async function loadWorkspace(userId: string) {
  const member = await db().from('questionnaire_members').select('role').eq('user_id', userId).maybeSingle();
  if (member.error) throw member.error;
  if (!member.data) return null;
  const role = member.data.role as Role;
  const questions = await db().from('questionnaire_questions').select('id,question').order('id');
  if (questions.error) throw questions.error;
  let query = db().from('questionnaire_responses').select('attorney_id,answers,comments,submitted');
  query = role === 'attorney' ? query.eq('attorney_id', userId) : query.eq('submitted', true);
  const responses = await query;
  if (responses.error) throw responses.error;
  return { role, questions: questions.data as Question[], responses: responses.data as Response[] };
}
export async function saveResponse(userId: string, draft: Draft, submitted: boolean) {
  const result = await db().from('questionnaire_responses').upsert({ attorney_id: userId, ...draft, submitted }, { onConflict: 'attorney_id' }).select('attorney_id').single();
  if (result.error) throw result.error;
}
