# Content to-do

Things only you can confirm or supply. Every edit happens in [`assets/js/data.js`](assets/js/data.js) unless noted.

## Please confirm

- [ ] **Degree.** The site says "MS in Information Technology, University of Massachusetts Boston · May 2026". The About text was changed to match. It previously said "pursuing a Master's in Computer Science and Information Systems". Fix either place in `data.js` if this is wrong.
- [ ] **Degree name differs between your sources.** Your July 2026 GitHub edit said "MS in Computer Science and Information Systems". The redesign brief said "MS in Information Technology", and the brief was followed. Tell me which one is right.
- [ ] **Harvard Business School Foundry Summer Cohort (June 2026).** This was copied from your July GitHub edit into Education. Confirm the wording.
- [ ] **Name order.** The site uses "Mohammed Abdul Saif", but LinkedIn shows "Abdul Saif Mohammed". To change it, edit `site.name`; everything else updates automatically.
- [ ] **About bio title.** Paragraph 1 still opens "I'm a Machine Learning Engineer and Mobile App Developer". That was your existing wording, so I kept it. Your LinuxWorld role is shown correctly as "Machine Learning Intern". Consider whether the bio title should match your current target roles: Data Analyst, Business Analyst, Automation or Python.
- [ ] **"400+ automated tests written".** This is the only stat that is typed rather than computed. Update it in `stats` as the number grows.

## Missing screenshots (currently shown as Roman placeholder plates)

Add a WebP to `assets/img/projects/` and an `image: { src, width, height, alt }` field to the project:

- [ ] Conflict Check Automation (`conflict-check`)
- [ ] Aasan Hifz (`aasan-hifz`): an App Store screenshot would work well
- [ ] Last Mile Food (`last-mile-food`)
- [ ] AI Video Editing Agent (`video-editing`)
- [ ] Boston Safety Map (`boston-safety-map`)

## Dead links (not shown on the site)

- [ ] Robot Workflow Copilot live demo, the Azure Container Apps URL, returned **502**. When it's back, uncomment its `demo:` line in `data.js`.
- [ ] lastmile.cyou returned **530**. When it's back, uncomment the `demo:` line on Last Mile Food. The LinkedIn post link stays either way.

## Problem lines

All 11 projects already had an explicit problem statement in your content, so none were inferred.
