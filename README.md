# Adv. Pradeep Kumar Shah – Website

A bilingual (English / हिंदी) website that is hosted **free on GitHub Pages**. It has a phone-friendly admin page for posting photos, videos and updates.

* Language: picked automatically from the visitor's phone/browser language. Visitors can switch with the **EN | हिंदी** button at the top right.
* Experience ("23 years 2 months") is calculated live from **Oct 2003**.
* Content lives in `data/site.json` (profile, team, practice areas), `data/posts.json` (posts) and `data/gallery.json`.
* Admin page: `https://<your-site>/admin.html`

---

## 1. Put the website on GitHub (one time, ~15 min)

1. Create a free account at **github.com**. A username such as `adpradeepshah` is suggested.
2. Click **+ → New repository**.
   * Name: `adpradeepshah.github.io`. With this name, the site address becomes `https://adpradeepshah.github.io`.
     (Any other name also works, e.g. `website` → `https://adpradeepshah.github.io/website/`.)
   * Visibility: **Public** (required for free GitHub Pages).
   * Click **Create repository**.
3. On the new repository page click **uploading an existing file**. Unzip the website ZIP on your computer, then drag **all the files and folders inside it** (not the outer folder) into the page. Click **Commit changes**.
   * Make sure `.nojekyll` is uploaded too. On Windows, turn on *View → Hidden items*.
4. Go to **Settings → Pages**. Under *Build and deployment* choose **Deploy from a branch** → Branch **main** / **(root)** → **Save**.
5. Wait 1–2 minutes and open `https://<username>.github.io`. 🎉

## 2. Create the admin key (token) – one time

1. On GitHub: **profile photo → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. Token name `website-admin`, expiration **1 year** (set a reminder to renew it).
3. **Repository access → Only select repositories →** the website repository.
4. **Permissions → Repository permissions → Contents → Read and write**.
5. **Generate token** and copy it (it starts with `github_pat_`).
6. Open `https://<your-site>/admin.html` on your father's phone. Enter the GitHub username, repository name, branch `main` and the token, then tap **Log in**.
   The token is saved only in that phone's browser. Do not share it. If the phone is lost, delete the token on GitHub.

## 3. Visitor counter (free, 5 min)

1. Sign up at **https://www.goatcounter.com** and choose a code, e.g. `pradeepshah`.
2. In GoatCounter: **Settings → tick "Allow adding visitor counts on your website"** → Save.
3. In the website admin: **Profile → GoatCounter code** → type `pradeepshah` → **Save all**.
   The footer then shows *Total visits*. Detailed stats (daily visitors, pages, cities) are at `https://pradeepshah.goatcounter.com`.

## 4. Daily use (from the phone)

* **➕ New Post**: title (Hindi and/or English) → category → text → choose photos/videos → **Save & publish**. The site updates in about 1–2 minutes.
* **Videos:** up to 40 MB direct upload. For longer videos, upload to YouTube or Facebook and paste the link.
* **Facebook posts:** on Facebook tap **Share → Copy link**, then paste it into the links box. The post must be **Public**.
* **Photos** are resized automatically. Team and profile photos are cropped to portrait automatically.
* If only one language is filled in, both language modes show that text. Use the *Translate* link to get a draft translation.

## 5. Custom domain (optional, later)

Buy a domain (e.g. `adpradeepshah.in`, around ₹500–900/yr). In the repository go to **Settings → Pages → Custom domain**, then add the DNS records GitHub shows you. HTTPS is free.

## Notes

* GitHub Pages limits: a repository should stay under ~1 GB, so use YouTube for long videos.
* Bar Council of India Rule 36: advocates may not advertise or solicit work. The site therefore shows a disclaimer on the first visit and avoids testimonials and "best lawyer" claims. Keep posts factual.
