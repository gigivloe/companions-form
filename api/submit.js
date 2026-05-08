const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { voornaam, achternaam, email, profiel } = req.body || {};

  if (!voornaam || !achternaam || !email || !profiel) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const { error } = await supabase
    .from('waitlist')
    .insert({ voornaam, achternaam, email, profiel });

  if (error) {
    console.error('Supabase error:', error);
    return res.status(500).json({ error: 'Failed to save submission' });
  }

  return res.status(200).json({ ok: true });
};
