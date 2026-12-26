# Pipe Curator

A Gentleman’s Collection, Elegantly Kept.

© 2019–2026 Salim El Khoury. All rights reserved. Personal, non-commercial use under the [license](LICENSE) · [PDF](Pipe-Curator-License.pdf). Third-party notices for [ExcelJS](excel-license.txt) and the [map](atlas-license.txt) remain in effect.

[Privacy](PRIVACY.md) · [Brand use](BRAND.md) · [Copyright](COPYRIGHT.md) · [Third-party notices](THIRD-PARTY.md)

## Using the app

Host the repository root as static files over HTTPS. For GitHub Pages choose Settings → Pages → Deploy from a branch → main → / (root). For local testing run `python3 -m http.server 8000` in this folder and open http://localhost:8000/. Open online first and wait for offline readiness.

## Test collection

In Settings choose **Load test collection**. The app creates five pipes, five tobaccos, five accessories, five journal entries, their photos, a fictional profile, goals and related sample data. Choose **Return to my collection** before backing up personal records. The two collections use separate storage.

## Back up your collection

From your original app choose Settings → Backup and restore → Save backup → Save to Files. Keep the unencrypted Collection-….json private. Store a second copy on a trusted offline drive. Never commit personal files to this public repository.

A new web address has separate storage. Open the new app in the installation you plan to use, then choose Settings → Backup and restore → Restore from file. Restoring replaces existing entries after confirmation. Back up the destination first. Verify record counts and photos before removing the old installation.

## Back up the software

On GitHub choose Code → Download ZIP. Extract the full folder to restore the app files. A ZIP contains the software and original demo fixtures only. To retain Git history use a Git clone.

## Release history

The static files include the sample generator and embedded photos in desk.js. The initial GitHub release added license 1.2, its matching embedded PDF, source notices and a new offline cache version. Earlier releases retain their existing terms. The original Access files and private device records are excluded.

Version 2.0 of the terms adds separate notices and a local acceptance record in Settings. Build 20 shows a read-only history of actual accepted versions and dates, without a receipt download. The existing current and previous receipts are included and subsequent prior acceptances are preserved. The document identifier is SHA-256 of the UTF-8 files concatenated in order LICENSE, PRIVACY.md, COPYRIGHT.md, BRAND.md, THIRD-PARTY.md with LF endings. It identifies the document set, without authenticating the reader.

## App updates

Build 18 introduces update controls. Settings shows the installed build and a manual check. Opening the app online, returning from the background or reconnecting also checks for updates. Once downloaded, a newer app stays pending across launches until you tap Update on Home or in Settings. Finish editing before updating. The app retains the existing collection databases and offline caches.

For each release increment installedBuild in app.js and releaseBuild in sw.js together, using a fresh integer. Publish both in one commit along with the changed assets. Keep the cache selection format compatible. Test the previous release, an offline restart and an interrupted download before publishing.

Shared legal UI standard: branded header and separate readable notice cards; full downloadable legal PDF; explicit first-use acceptance and renewed consent for changed terms; local-only, read-only version/date history without a receipt download; safe recovery appropriate to the app. Disclosures and protections remain specific to each application.

Build 21 adds Standard/Private launch modes and a Home eye toggle. Private hides collection counts, profile details, photos, recent records, reports and personal sections until revealed, while legal notices and update checks remain accessible. Existing device lock, records and accepted license stay unchanged. Backups include the launch mode when available; old backups preserve the existing preference. This is visual privacy, not a password or an independent access lock.

Build 22 removes the Home eye control. Standard and Private remain in Settings; changing the launch view to Standard reveals the collection. Existing local records and optional device lock remain intact.
