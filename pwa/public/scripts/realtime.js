import { createClient } from 'https://esm.sh/@supabase/supabase-js';

const supabase = createClient('SUPABASE_URL', 'SUPABASE_PUBLIC_KEY');

supabase.channel('usuarios')
  .on('postgres_changes', { event: '*', schema: 'public', table: 'usuarios' }, payload => {
    console.log('Atualização:', payload);
  })
  .subscribe();
