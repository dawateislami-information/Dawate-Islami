# Step 14 — Professional Media Library

## Implemented
- Media search by name, URL, path and Alt Text.
- Filters by folder and media type.
- Upload images and PDF files to `assets/uploads/<folder>/` through the GitHub Contents API.
- Add external HTTPS video links to the media catalogue.
- Edit media name, Alt Text and folder metadata.
- Copy media URL.
- Replace a media file by uploading a new repository asset and updating its catalogue record.
- Remove a catalogue record without deleting the underlying repository file, reducing accidental breakage of existing content.

## Safety and platform notes
- Uploaded files are public because the site is hosted on GitHub Pages.
- GitHub API credentials remain session-only in the Admin Panel and are not written to the public repository by this step.
- Upload limit remains 1.5 MB per file.
- Replace uploads a new file; it does not delete the old repository asset.
- This is a GitHub repository-backed catalogue, not a private cloud drive.
- Real browser interaction and live GitHub API upload were not performed in this build environment.
