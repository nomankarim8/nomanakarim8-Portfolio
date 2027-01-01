# Portfolio Testing Report

## Completed checks

- Production build completed successfully with Vite.
- Desktop browser page loaded with the Noman Karim title and portfolio sections.
- 390px mobile viewport checked: document scroll width matched the client width; no horizontal page overflow was detected.
- Ctrl+K command palette opened and could be closed with Escape.
- Journal draft buttons opened an accessible modal and Escape closed it.
- Theme switch changed the document theme and the theme button updated.
- Mobile menu opened and exposed the navigation state.
- GitHub API failure was handled by the existing fallback UI; it did not break the page.
- PDF, DOCX, and resume routes were preserved in the build.

## Not fully verified

- GitHub API live data could not be confirmed as available because the test environment returned 403 responses.
- Full Playwright coverage across every requested breakpoint was not completed in this pass.
- External GitHub repository links were not all re-fetched during the final browser pass.
- Font, vendor ATS, and Core Web Vitals measurements require a network and hosting environment with browser performance tooling.

## Integrity

- Public no-data claims remain separate from live GitHub API values.
- Unverified employment, academic metrics, and certifications remain excluded.
