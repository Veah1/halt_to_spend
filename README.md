# Rooted

Royal Black & Gold hair care platform for all 12 hair types (grouped into 4 texture families), featuring studio product visuals, sidebar navigation, Ask Hair AI, and Supabase Auth + Database persistence.

## Quick Setup (GitHub + Supabase)

1. **Create Supabase Tables**
   - Open your Supabase project SQL Editor: `https://supabase.com/dashboard/project/fcnnymmrfhfxyowidqzq/sql`
   - Paste and run `supabase_schema.sql` to create `hair_profiles` and `orders` with Row Level Security.

2. **Upload to GitHub**
   - Push `index.html`, `styles.css`, and `script.log.js` to your GitHub repository.
   - Enable **GitHub Pages** under **Settings → Pages → Deploy from main branch**.

3. **Done**
   - `script.log.js` is already configured with your Supabase project URL and publishable key.
