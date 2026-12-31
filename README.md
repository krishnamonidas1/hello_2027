# HELLO, 2027.

## Put it online (no database needed)
1. Create an empty GitHub repository, unzip this project, then inside the folder:
   `git init && git add . && git commit -m "HELLO, 2027" && git branch -M main`
   `git remote add origin <your-repo-url> && git push -u origin main`
2. On vercel.com choose Add New > Project, import the repository and press Deploy.

In this mode each greeting is carried inside its link (long, cannot be deleted). The Future Self letter and 2026 story work too; the public wall and quiz stay off.

## Short links, link previews, Wish Jar and quiz (needs Supabase, free)
1. Create a project on supabase.com.
2. In its SQL editor run `supabase/migrations/0001_wishes.sql`, then `0002_experiences.sql`, then `0003_delete_links.sql`, once each. If you already ran the first two, run only the third, **before** deploying this version.
3. In Vercel > Settings > Environment Variables add:
   - `SUPABASE_URL` (the project URL)
   - `SUPABASE_SERVICE_ROLE_KEY` (the secret / service_role key; keep it private)
   - `ADMIN_PASSWORD` (10 or more characters)
4. Redeploy.

Greeting links then look like `https://your-site/w/yZystHnC9i`. Long links made earlier keep working.
Approve public jar wishes at `/admin`.

Custom domain (optional): add it in Vercel > Settings > Domains, set `NEXT_PUBLIC_SITE_URL` to `https://your-domain`, and redeploy.

Limits per network per hour: 20 greetings, 10 letters, 10 public wishes, 10 quizzes, 60 quiz answers.

## Link previews
Chat apps build the preview from the deployed site, so it will not appear for localhost. Previews are cached per link; test with a newly made greeting.
The preview picture draws names written in Latin letters only. Names in other scripts still appear in the preview title.

## Run locally
`npm install` then `npm run dev` (Node 20.9 or newer).

Preview the midnight celebration at `/?preview=celebrate`.


## Report link
Set `NEXT_PUBLIC_REPORT_EMAIL` (or edit `src/lib/report.ts`) and redeploy. It opens the visitor's mail app, and the address is visible to them.
