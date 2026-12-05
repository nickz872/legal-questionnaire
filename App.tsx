import { useEffect, useState } from 'react';
import { useAuth } from './hooks/useAuth';
import { supabase, db } from './lib/supabase';
import { loadWorkspace } from './lib/api';
import { Login } from './components/Login';
import { Questionnaire } from './components/Questionnaire';
import { Dashboard } from './components/Dashboard';
type Workspace = Awaited<ReturnType<typeof loadWorkspace>>;
function WorkspaceView({ userId }: { userId: string }) {
  const [data, setData] = useState<Workspace>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  useEffect(() => {
    let active = true;
    loadWorkspace(userId).then(value => { if (active) setData(value); }).catch(() => { if (active) setError(true); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [userId]);
  if (loading) return <p role="status">Loading workspace…</p>;
  if (error) return <p role="alert">Unable to load workspace. Refresh to retry.</p>;
  if (!data) return <p role="alert">This account is not authorized.</p>;
  if (!data.questions.length) return <p role="alert">No questions configured.</p>;
  return data.role === 'attorney' ? <Questionnaire userId={userId} questions={data.questions} initial={data.responses[0]}/> : <Dashboard questions={data.questions} responses={data.responses}/>;
}
export default function App() {
  const { session, loading } = useAuth();
  const [signOutError, setSignOutError] = useState(false);
  return <><header><div><h1>Private questionnaire</h1><p>Confidential correspondence</p></div>{session && <button className="no-print" onClick={async () => { const { error } = await db().auth.signOut(); setSignOutError(!!error); }}>Sign out</button>}</header><main>{signOutError && <p role="alert">Sign-out failed. Please retry.</p>}{!supabase ? <section className="panel">Application configuration is missing. Contact the administrator.</section> : loading ? <p>Loading…</p> : session ? <WorkspaceView key={session.user.id} userId={session.user.id}/> : <Login/>}</main></>;
}
