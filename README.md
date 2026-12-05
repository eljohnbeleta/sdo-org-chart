# SDO San Pedro City Interactive Organizational Chart — Phase 1

A static, responsive organizational-chart frontend built with HTML, CSS, and vanilla JavaScript. The chart data is separated into `data/org-data.js` so it can be connected to Supabase in Phase 2 without rebuilding the interface.

## Phase 1 features

- Complete chart view based on the original horizontal-chart concept
- Filter by division (OSDS, SGOD, CID)
- Filter by office/unit
- Search personnel by name, position, or office
- Click a personnel card to view its details
- Zoom controls and fit-width control
- Shareable URL filters: `?division=OSDS`, `?office=SUPPLY`, `?q=sample`
- Separate `embed.html` view for iframe embedding
- Responsive desktop, tablet, and mobile layout
- Orange/blue theme

## Important data note

The supplied reference image is a visual guide. The initial personnel records in `data/org-data.js` are clearly marked `REPLACE` demo entries; they are not a verified transcription of every name in the image. Replace them with the approved personnel list before publishing. The office/division labels are starter categories and should be checked against the current approved SDO structure.

## Run locally on Windows

1. Download and extract the ZIP.
2. Open the extracted `sdo-org-chart-phase1` folder.
3. Double-click `index.html` to preview it in a browser.

Recommended: use VS Code and the Live Server extension:
1. Open the folder in VS Code.
2. Right-click `index.html`.
3. Select **Open with Live Server**.

No Node.js, PHP, MySQL, or build command is required for Phase 1.

## Update personnel and offices

Open `data/org-data.js`.

### Add a person

Add an object to the `personnel` array:

```js
{
  id: "unique-id",
  name: "JUAN DELA CRUZ",
  position: "Administrative Officer",
  division: "OSDS",
  office: "ADMIN",
  section: "SUPPLY",
  reportsTo: "admin-head",
  order: 6
}
```

- `id` must be unique.
- `division` must match a division ID in the `divisions` array.
- `office` must match an office ID, or one of the leadership IDs.
- `section` is optional; it must match a section ID under the selected office.
- `reportsTo` must match another person's `id`; use `null` for the top leader.
- `order` controls the order of people within an office.

### Add an office or section

Add it inside the relevant division's `offices` array. Give it a unique ID and add sections under its `sections` array if needed.

## URL filtering examples

Replace `YOUR-USERNAME` and `YOUR-REPOSITORY` with your GitHub details.

```text
https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/
https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/?division=OSDS
https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/?division=CID
https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/?division=SGOD
https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/?office=SUPPLY
https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/?q=Juan
```

## Embed in another website

```html
<iframe
  src="https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/embed.html?division=OSDS"
  title="SDO San Pedro City Organizational Chart"
  width="100%"
  height="850"
  style="border:0;border-radius:12px"
  loading="lazy"
  allowfullscreen>
</iframe>
```

Change `division=OSDS` to `division=CID`, `division=SGOD`, or use `office=SUPPLY`.

## Publish using GitHub Pages

1. Sign in to GitHub and create a repository, for example `sdo-org-chart`.
2. Upload the contents of this extracted folder to the repository root. Ensure `index.html`, `embed.html`, `app.js`, `styles.css`, and the `data` folder are at the root level.
3. Open repository **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then click **Save**.
6. Wait for GitHub Pages to finish deployment. The public address will look like `https://YOUR-USERNAME.github.io/sdo-org-chart/`.

GitHub's current Pages instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Supabase in Phase 2

Phase 1 intentionally does not connect to Supabase yet. In Phase 2 we will:
- create normalized divisions, offices, sections, and personnel tables;
- enable Row Level Security;
- allow anonymous/public read access only to published chart data;
- restrict insert/update/delete to authenticated administrator accounts;
- store personnel images in Supabase Storage;
- keep the Supabase URL and publishable key in a frontend config file.

Never place a Supabase `service_role` key or database password in frontend files or a public GitHub repository.

## Current limitations / next phase

- No admin login or CRUD yet.
- No permanent photo upload yet; Phase 2 will use Supabase Storage.
- Personnel photos can be supplied as image URLs later; the demo uses initials.
- The initial data is a starter structure, not an authoritative staff directory.
- For a production public site, obtain approval to publish personnel names, positions, and photographs.
