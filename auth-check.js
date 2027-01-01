import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
const supabase = createClient(
  'https://snkewbxzbnbnwxhjmdeo.supabase.co',
  'sb_publishable_WKiGTPpviBouO3K6C70uVQ_hMjg2v9z'
);
const { data: { session } } = await supabase.auth.getSession();
if (!session) window.location.replace('login.html');
