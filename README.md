# merylye.github.io

Meryl Ye's personal website, built with [Jekyll](https://jekyllrb.com/) and a small custom theme. GitHub Actions builds the site and publishes it to GitHub Pages on every push to `master` (`.github/workflows/deploy.yml`).

## Where things live

| What | Where |
| --- | --- |
| Pages (about, research, public writing, mentorship, other, …) | `_pages/` |
| Blog posts | `_posts/` (tags go in each post's `tags:` line) |
| Order of tags on the blog | `_data/blog_tags.yml` |
| Papers on the research page | `_bibliography/papers.bib` (`selected = {true}` shows a paper) |
| Layouts and shared pieces | `_layouts/`, `_includes/` |
| Styles | `assets/css/main.css` (one plain CSS file) |
| Conference deadlines | `deadlines/` (data in `conference-deadlines.csv` and `conferences.csv`) |
| Conferences shown by default on the deadlines pages | `deadlines/radar.csv` (`yes` shows, `no` hides) |

## Preview locally

```
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000. ImageMagick is needed for the resized photos (`brew install imagemagick`).
