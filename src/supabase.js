import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://pkqnumtvnpxflkmsakyg.supabase.co";
const supabaseKey = "sb_publishable_54RI1YHd1B09ccR8RhzSsw_HIra7aTv";

export const supabase = createClient(supabaseUrl, supabaseKey);