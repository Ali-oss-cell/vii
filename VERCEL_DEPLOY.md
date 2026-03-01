# Deploy to Vercel

## 1. Push your code to Git

If you haven’t already, create a repo and push:

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/vii-estates-2026.git
git push -u origin main
```

(Use your real repo URL; GitHub, GitLab, or Bitbucket all work.)

---

## 2. Deploy on Vercel

1. Go to **https://vercel.com** and sign in (GitHub/GitLab/Bitbucket).
2. Click **Add New…** → **Project**.
3. **Import** your `vii-estates-2026` repo (Vercel will detect Next.js).
4. Leave **Root Directory** as `.` unless the app lives in a subfolder.
5. **Environment Variables:** add any you use (e.g. from `.env`) in the Vercel project settings. You can do this before or after the first deploy.
6. Click **Deploy**.

Wait for the build to finish. You’ll get a URL like `vii-estates-2026.vercel.app`.

---

## 3. (Optional) Faster for UAE

In the Vercel project: **Settings** → **Functions** → **Function Region**.  
Choose a region close to the UAE (e.g. **Singapore** or **Mumbai** if available) so server/edge runs nearer to your users.

---

## 4. (Optional) Your own domain

In the project: **Settings** → **Domains** → add your domain (e.g. `vii.ae` or `tasgell.com`).  
Vercel will show the DNS records to add at your registrar.
