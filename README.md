# ZAFANTIUM Public Company Website

Professional public website for ZAFANTIUM as a research-solutions company. GraphTrace Research Studio is presented as one product of the company, not the whole company.

## Architecture

- `zafantium-website` — public company website repository.
- `graphtrace-online` — separate product repository or deployment for the online GraphTrace workspace.
- GraphTrace desktop installer and full source code should remain private unless you intentionally publish them.

## Important

This company website does not include the full GraphTrace source code and does not include the desktop installer.

The **Try Online** page opens the deployed GraphTrace Online product URL configured in:

```text
assets/js/config.js
```

Replace:

```text
https://YOUR_GRAPHTRACE_ONLINE_APP_URL
```

with your real deployed GraphTrace Online app URL.

## Recommended deployment

Use Netlify for the company website and for GraphTrace Online if you want to keep source code private. GitHub Pages on GitHub Free is best for public repositories; private Pages requires a paid GitHub plan.

## Contact form

The contact form is prepared for Netlify Forms. Configure Netlify form notifications so submissions reach your private Gmail address in the Netlify dashboard. The Gmail address is not shown publicly in the website UI.

## Included pages

- Home
- Research Solutions
- GraphTrace Product
- Try Online launcher
- Validation
- Documentation
- Contact
- Privacy Policy
- Terms & License

## Launch checklist

See `PUBLIC_LAUNCH_CHECKLIST.md`.
