import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

app.post('/api/submit', async (req, res) => {
  const { name, items, cost, transport_cost, lunch_cost } = req.body;
  const total_extras = Number(transport_cost) + Number(lunch_cost);
  const { data, error } = await supabase
    .from('submissions')
    .insert([{ name, items, cost, transport_cost, lunch_cost, total_extras }]);
  if (error) return res.status(500).json({ error: error.message });
  res.json({ success: true });
});

app.get('/api/submissions', async (req, res) => {
  const { data, error } = await supabase
    .from('submissions')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
