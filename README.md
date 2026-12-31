# HELLO, 2027.

## Put it online (no database needed)
1. Create an empty GitHub repository, unzip this project, then inside the folder:
   `git init && git add . && git commit -m "HELLO, 2027" && git branch -M main`
   `git remote add origin <your-repo-url> && git push -u origin main`
2. On vercel.com choose Add New > Project, import the repository and press Deploy.

In this mode each greeting is carried inside its link. It works immediately, but links are long and cannot be deleted.

## Optional: short links with Supabase
1. Create a Supabase project and run `supabase/migrations/0001_wishes.sql` in its SQL editor.
2. In Vercel > Settings > Environment Variables add `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`.
3. Redeploy. New greetings get short random links, limited to 20 per hour per network address.
   Long links already shared keep working. Raise the limit in `src/lib/wish-store.ts` if many people share one network.

## Run locally
`npm install` then `npm run dev` (Node 20.9 or newer).

Preview the midnight celebration at `/?preview=celebrate`.

## Not built yet
Future Self letter, My 2026 story, Wish Jar, Friendship Quiz.
