// ==== EDIT THESE TWO VALUES WITH YOUR OWN SUPABASE PROJECT INFO ====
const SUPABASE_URL = "https://csquvtefpikeeepqaaja.supabase.co";
const SUPABASE_KEY = "sb_publishable_28jYUGJdQ-iqEh4qSXV9Lw_OILrXECP";

// ==== ADMIN PANEL PASSWORD — change this to whatever you like ====
const ADMIN_PASSWORD = "Yasinhero123";

// ==== Main "Listen on SoundCloud" button at the top of the site ====
const MAIN_SOUNDCLOUD_URL = "https://on.soundcloud.com/4z2jyj1WUlszjjKt64";

// ==== Social links for the "Follow The Breakdown" section — leave blank to hide a card ====
const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/thelastbreakdown?igsi=MXN1aGhvbmk2aTFqZw==",
  youtube: "https://youtube.com/@thelastbreakdown?si=zF_jdJyenKAODEdq",
  soundcloud: "https://on.soundcloud.com/4z2jyj1WUlszjjKt64",
  bandcamp: "https://thelastbreakdown.bandcamp.com/",
  telegram: "https://t.me/TheLastBreakdown"
};

const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
