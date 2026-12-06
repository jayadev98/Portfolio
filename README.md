# Jayadev Krishnan — Portfolio

This is a dependency-free static site. Open it through a local static server so browser module imports work. From the workspace folder, run:

```powershell
python -m http.server 4173 --directory outputs/portfolio
```

Then open `http://localhost:4173`. `404.html` is the fallback page for static hosts that support custom 404 documents.

Edit the content and URL placeholders in `src/data/content.js`. The project and resume links are intentionally blank; the supplied portrait is already connected at `PROFILE_PHOTO_URL`.
