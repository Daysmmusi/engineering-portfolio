# Days M Mmusi: Engineering Portfolio

Static website. Open `index.html`, or publish this folder with any static host (for example GitHub Pages).

## Layout

    index.html              the page
    assets/css/style.css    styling
    assets/js/main.js       project viewer, evidence viewer, placeholders
    assets/images/          D.A.C.E logo and software logos
    projects/projects.js    project text and evidence list
    projects/<name>/        photos, diagrams and drawings
    evidence/certificates/  certificate scans
    evidence/reports/       report PDFs, plus one image per page
    evidence/simulations/   simulation screenshots, circuits and graphs

## Replacing placeholders

| Save your file as                   | Replaces                    |
|-------------------------------------|-----------------------------|
| `assets/images/profile.jpg`         | Profile picture             |
| `evidence/certificates/bachelor.jpg`| Bachelor certificate        |
| `evidence/certificates/erb.jpg`     | ERB certificate             |

File names are case-sensitive on most web hosts.

For a reference, edit its text in `index.html` and delete the `<div class="slot" ...>` below it.

To update the CV, replace `assets/cv.pdf`.

## Updating a report

Replace the PDF in `evidence/reports/`, then export its pages as `01.jpg`, `02.jpg`, ... into the folder
of the same name and update the page count in `projects/projects.js`.
