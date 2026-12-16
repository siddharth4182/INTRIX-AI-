import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export interface SavedDesign {
  id: string;
  title: string;
  room_type: string;
  style_name: string;
  original_image: string;
  generated_image: string;
  budget_total: number;
  created_at: string;
}

function requireSupabase() {
  if (!supabase) throw new Error('Supabase is not configured.');
  return supabase;
}

export async function fetchSavedDesigns(): Promise<SavedDesign[]> {
  const client = requireSupabase();
  const { data, error } = await client
    .from('saved_designs')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function saveDesign(
  design: Omit<SavedDesign, 'id' | 'created_at'>
): Promise<SavedDesign> {
  const client = requireSupabase();
  const { data, error } = await client
    .from('saved_designs')
    .insert(design)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteDesign(id: string): Promise<void> {
  const client = requireSupabase();
  const { error } = await client.from('saved_designs').delete().eq('id', id);
  if (error) throw error;
}
