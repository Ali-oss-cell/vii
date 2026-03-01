Popular Areas – images
==========================================

Current images are from Unsplash (free to use; see https://unsplash.com/license).
You can replace any file with your own; keep the same filenames.

Exact filenames (case-sensitive):

  central-park.jpg
  dubai-creek.jpg
  saadiyat-island.jpg
  yas-island.jpg
  emaar-beach-front.jpg
  madinat-jumeirah-living.jpg
  port-de-la-mer.jpg

You can use .jpg, .jpeg, .png or .webp. If you use another extension,
update the paths in lib/constants.ts (popularAreas) to match.

Recommended size: at least 640×800 px.


How to get images from the old site (viiestates.com)
----------------------------------------------------
The live site is behind bot protection, so images must be saved manually.

Option A – Save from each area page
  1. Open https://viiestates.com/ in your browser (get past the “One moment…” screen).
  2. Scroll to “Popular Areas” or open each area link (e.g. /areas/central-park/).
  3. Right‑click the main area image → “Save image as…”.
  4. Save into this folder (public/areas/) with the name above (e.g. central-park.jpg).

Option B – Find image URLs in DevTools
  1. On viiestates.com, open DevTools (F12) → Network tab.
  2. Filter by “Img” or type “upload” in the filter.
  3. Scroll the Popular Areas section so images load.
  4. Click each image request → copy the full URL, then open it in a new tab and save.
  5. Save each file into public/areas/ with the matching filename from the list above.

After saving, the new site will use these files automatically.
