# trofimagarkov.com

Personal research website, built automatically by GitHub Pages (Jekyll) on every push to `main`.
English is served at `/`, Russian at `/ru/`, Spanish at `/es/`.

## Where to edit what

| To change…                         | Edit                    |
|------------------------------------|-------------------------|
| Papers (add, reorder, hide, links) | `_data/papers.yml`      |
| Courses taught                     | `_data/teaching.yml`    |
| Teaching awards / fellowships      | `_data/recognition.yml` |
| Email, CV, links, advisors, job-market line | `_data/profile.yml` |
| Bio and all interface text (EN/RU/ES) | `_data/i18n.yml`     |
| Colours, fonts, spacing            | `style.css`             |
| Page structure                     | `_layouts/`, `_includes/` |

Each data file explains its fields at the top. A change in one place updates all three languages.

## Common tasks

- **Add a paper PDF:** put it in `papers/` (e.g. `papers/gap-year.pdf`) and set `links.paper: /papers/gap-year.pdf` in `_data/papers.yml`.
- **Hide a paper without deleting it:** set `hidden: true`.
- **Mark the job market paper:** set `jmp: true` on that paper.
- **Go on the market:** set `on_job_market: true` in `_data/profile.yml`.
- **Add a teaser figure:** put the image in `img/` and set `teaser: /img/name.png`.
- **Replace the CV:** overwrite `Trofim_Agarkov_CV.pdf` (keep the name).

## Other repos served under this domain

Any repo with GitHub Pages enabled appears at `trofimagarkov.com/<repo-name>/`
(e.g. `slides` → `trofimagarkov.com/slides/`). Don't create a folder here with the same name as such a repo.
