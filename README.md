# Tuo Chen — Academic Homepage

Source for [https://jsrdcht.github.io/](https://jsrdcht.github.io/), adapted from
[`w-r-s/academic-homepage-template`](https://github.com/w-r-s/academic-homepage-template).

The static site is in `site/` and is deployed through GitHub Actions.

## Local development

```bash
cd site
python3 -m http.server 8080 --bind 127.0.0.1
```

Open <http://127.0.0.1:8080/>.

## Deployment

The site is automatically deployed to GitHub Pages from the `main` branch through `.github/workflows/deploy-pages.yml`.
