# Our Little Love Story — My Sweetheart ❤️

A responsive, static romantic website made with HTML, CSS and vanilla JavaScript.

## Personalize it first

1. Open `assets/images/`.
2. Add your own couple photos and name them exactly:
   - `photo1.jpg` — main hero photo
   - `photo2.jpg` — memory photo 2
   - `photo3.jpg` — memory photo 3
   You can use `.png` or `.webp` too, but if you do, update the matching image paths in `index.html`.
3. Add a legally obtained / royalty-free romantic instrumental MP3 at:
   `assets/music/love-song.mp3`
   Browsers block autoplay in many cases, so she must tap **Play our melody**.
4. Open `index.html` in a browser to preview it.

## Run locally

The site is plain static files. You can double-click `index.html`, or run a local server from this folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish free with GitHub Pages

1. Create or sign in to a GitHub account.
2. Create a new repository, for example `our-love-story`.
3. Upload the contents of this folder (not the enclosing ZIP).
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Choose branch `main` and folder `/ (root)`, then save.
7. Wait for the published URL shown in the Pages settings. It usually looks like:
   `https://YOUR-USERNAME.github.io/our-love-story/`
8. Open the link on your phone and test photos, music and the surprise button before sharing it.

## Privacy and safety

- GitHub Pages is public. Anyone with the URL may be able to view the site; the URL is not a password.
- Do not add intimate, sensitive, or identifying photos/details. Ask your partner before publishing photos of them.
- Avoid adding phone numbers, home/work addresses, passwords, private chats or personal documents.
- If you want the page to be private, use a hosting service with access control/password protection instead of public GitHub Pages.
- Use music you own or have permission to publish. A song playing locally does not automatically give you rights to publish it online.

## Edit the content

- Main page and love letter: `index.html`
- Colours, typography and layout: `style.css`
- Music button, reveal effects and surprise: `script.js`

No framework, build step, API key, database or paid service is required.
