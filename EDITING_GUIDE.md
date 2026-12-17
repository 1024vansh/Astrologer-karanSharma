# Editing Guide — Pandit Karan Sharma Website

Almost everything is in **one file: `src/config/site.ts`**.
Every visible text has two versions, Hindi and English:

```ts
heading: { hi: "हमें क्यों चुनें?", en: "Why Choose Us?" },
```
Change both. The हिंदी / English switcher shows the right one automatically.

After any change: `npm run dev` to preview → push to GitHub → Vercel redeploys.

---

## 1. Change the logo
1. Put the new file in `public/images/` (transparent PNG works best), e.g. `public/images/logo-new.png`.
2. In `src/config/site.ts`:
```ts
logo: { src: "/images/logo-new.png", mark: "/images/logo-mark.png", width: 671, height: 133 },
```
`width`/`height` = the image's real pixel size. `mark` = the small round Om logo used on mobile.

## 2. Replace astrologer photographs
Put the photo in `public/images/`, then change the path:
```ts
hero:  { image: "/images/karan-sharma-portrait.jpg", imagePosition: "50% 30%", ... }
about: { image: "/images/karan-sharma-consultation.jpg", imagePosition: "55% 22%", ... }
```
- Best size: portrait **1200 × 1500 px** (4:5).
- `imagePosition` = which part of the photo stays visible when cropped (`"50% 0%"` = top, `"50% 50%"` = centre).

## 3. Gallery photos (photo slider)

**Folder:** `public/images/gallery/`
**Config:** `src/config/site.ts` → the `gallery: [ ... ]` list

### Add photos
1. Name the files simply: lowercase, no spaces, e.g. `karan-sharma-3.jpg`, `karan-sharma-4.jpg`.
2. Upload them to `public/images/gallery/` (see **section 12** for GitHub upload).
3. Add one line per photo in `gallery`:
```ts
gallery: [
  { src: "/images/karan-sharma-portrait.jpg", caption: { hi: "पारंपरिक वेशभूषा में पंडित करण शर्मा", en: "Pandit Karan Sharma in traditional attire" }, position: "50% 30%" },
  { src: "/images/karan-sharma-consultation.jpg", caption: { hi: "बातचीत के दौरान", en: "In conversation" }, position: "55% 22%" },
  { src: "/images/gallery/karan-sharma-3.jpg", caption: { hi: "कुंडली परामर्श के दौरान", en: "During a Kundli consultation" } },
  { src: "/images/gallery/karan-sharma-4.jpg", caption: { hi: "", en: "" } },   // no caption
],
```
- The path starts with `/images/...` — **do not** write `public` in the path.
- Every line ends with a comma `,`.
- Empty caption `{ hi: "", en: "" }` = no caption under the photo.

### Change order
The slider shows photos **in the same order as the lines**. Cut a line and paste it higher or lower.

### Replace a photo
Easiest: upload the new photo with the **exact same filename** — GitHub will replace the old file and no config change is needed.
Or upload it with a new name and change only that line's `src`.

### Remove a photo
Delete that whole line from `gallery`. (Deleting the file from the folder is optional, but keeps the project tidy.)

### Photo is cropped badly (head cut off)?
Every slide is shown in portrait 4:5. Add `position` to that line to choose which part stays visible:
```ts
{ src: "/images/gallery/karan-sharma-5.jpg", caption: { hi: "", en: "" }, position: "50% 0%" },  // keep the top
```
`"50% 0%"` = top · `"50% 50%"` = centre · `"50% 100%"` = bottom. Default is `"50% 20%"`.

## 4. WhatsApp review screenshots

**Folder:** `public/images/reviews/`
**Config:** `src/config/site.ts` → the `reviews: [ ... ]` list

### Before you upload (important)
- Take the client's permission.
- Hide or crop out the client's **phone number, profile photo and full name** (any phone gallery "Edit → Crop / Markup" works).
- Crop to the useful messages only. Very long scrolling screenshots become very tall cards on mobile.

### Add screenshots
1. Name them `review-1.jpg`, `review-2.jpg`, `review-3.png` …
2. Upload them to `public/images/reviews/`.
3. In `reviews`, **delete the 3 demo lines** (the ones with `image: ""`) and add one line per screenshot:
```ts
reviews: [
  { image: "/images/reviews/review-1.jpg", alt: { hi: "क्लाइंट का WhatsApp review", en: "Client WhatsApp review" }, draft: false },
  { image: "/images/reviews/review-2.jpg", alt: { hi: "क्लाइंट का WhatsApp review", en: "Client WhatsApp review" }, draft: false },
  { image: "/images/reviews/review-3.png", alt: { hi: "क्लाइंट का WhatsApp review", en: "Client WhatsApp review" }, draft: false },
],
```
- Always `draft: false` for real reviews.
- `alt` = description for screen readers/Google (can stay the same for all).
- Screenshots of any height fit automatically (3 columns on desktop, 2 on tablet, 1 on mobile).

### Change order / replace / remove
- **Order:** the order of lines = the order on the website.
- **Replace:** upload a new file with the same name (no config change), or change that line's `image`.
- **Remove:** delete that line.

### After the real reviews are in
Set `previewMode: false` at the top of `site.ts`. Any leftover demo item is then hidden automatically.

## 5. Add YouTube Shorts / videos
The section shows vertical (9:16) Shorts cards. Paste the Shorts link — the video ID is extracted automatically:
```ts
videos: [
  {
    title: { hi: "लाल किताब क्या है", en: "What Is Lal Kitab" },
    description: { hi: "...", en: "..." },
    url: "https://www.youtube.com/shorts/abc123XYZ00",
  },
],
```
Works with `youtube.com/watch?v=`, `youtu.be/`, `/shorts/`, `/live/` links.

## 6. Change the WhatsApp number
```ts
contact: {
  whatsappNumber: "919780277164",   // country code + number, digits only
  phoneDisplay: "+91 97802-77164",  // how it looks on the site
  phoneLink: "+919780277164",       // for tap-to-call
```
Every WhatsApp button on the site uses `whatsappNumber`.
Pre-filled messages are under `messages` (free, general, exback, love, breakup, intercaste, marriage, dispute, divorce, kundli, lalkitab, other).

## 7. Change email and contact details
```ts
contact: {
  email: "astroksharma0501@gmail.com",
  address: { hi: "अमृतसर, पंजाब, भारत", en: "Amritsar, Punjab, India" },
  availability: { hi: "24 घंटे, सातों दिन उपलब्ध", en: "Available 24 Hours, 7 Days a Week" },
},
```

## 8. Add Facebook and Instagram links
```ts
social: {
  facebook: "https://www.facebook.com/yourpage",
  instagram: "https://www.instagram.com/yourhandle",
},
```
An empty `""` hides that icon in the footer.

## 9. Edit services, About and Why Choose Us
- **Services:** the `services` list. Each has `title`, `description`, `image` and `message` (which WhatsApp message it opens — any key from `messages`, e.g. `"exback"`, `"intercaste"`, `"divorce"`).
- **Profile:** `astrologer` (name, lineage, experience, expertise list).
- **About text:** `about.paragraphs`.
- **4 credential cards:** `credentials`.
- **Why Choose Us:** `whyChoose.values` and `whyChoose.blocks`. Each has an `icon` name (`trust`, `privacy`, `convenience`, `personal`, `confidential`, `whatsapp`, `online`) — icons are set in `src/components/FeatureIcon.tsx`.
- **Section order:** `src/app/page.tsx` — move or delete a `<Section />` line.

## 10. Timer and free-slot campaign
```ts
campaign: {
  enabled: true,          // false = no offer, no timer, normal "WhatsApp पर बात करें" buttons
  freeSlotsLeft: 3,       // keep this TRUE. 0 = offer switches off everywhere
  durationSeconds: 240,   // 04:00
```
- The timer starts at 04:00 every time the page is opened or refreshed.
- It runs once and stops permanently at 00:00 (it never repeats).
- At 00:00 the "Free Consultation" text disappears and normal WhatsApp buttons show.

## 11. Update the Privacy Policy
Edit `privacy.sections` in `src/config/site.ts` (heading + body, Hindi and English).
The page lives at `/privacy`. **If you add Google Analytics or Meta Pixel, update the "Third-party services" section.**

---

## 12. Upload images & publish through GitHub (no terminal)

This assumes the project is already on GitHub and connected to Vercel. Every **commit to the `main` branch** makes Vercel rebuild and publish the site automatically (about 1–2 minutes).

### Step A — Upload the image files
1. Open your repository on **github.com**.
2. Click into the folder: `public` → `images` → `gallery` (or `reviews`).
3. Click **Add file → Upload files**.
4. Drag your images in (up to 100 files at a time, max 25 MB each).
5. In **Commit changes**, write a short message, e.g. `Add 3 gallery photos`.
6. Keep **"Commit directly to the main branch"** selected → click **Commit changes**.

### Step B — Add the paths in the config
1. Go back to the repository home → open `src` → `config` → `site.ts`.
2. Click the **pencil icon (Edit this file)**.
3. Press **Ctrl + F** and search for `gallery: [` or `reviews: [`.
4. Add/edit the lines as shown in sections 3 and 4.
5. Click **Commit changes…** → write a message (e.g. `Show new gallery photos`) → **Commit changes**.

### Step C — Check the deployment
1. Open **vercel.com → your project → Deployments**.
2. The newest deployment shows **Building**, then **Ready** (green). Open the site and refresh.
3. If it shows **Error**: the live website does **not** break — Vercel keeps showing the previous version. Click the failed deployment → **Build Logs**; it names the file and line. 99% of the time it's a missing comma or quote in `site.ts`. Fix it in GitHub (pencil icon) and commit again.

**Order matters:** upload the images (Step A) **before** adding their paths (Step B). If a path points to a file that doesn't exist, that image shows as broken.

**Tip — one commit instead of two:** on the repository page press the **`.`** key. It opens an editor in the browser (github.dev) where you can drag images into folders *and* edit `site.ts`, then commit everything together from the **Source Control** tab.

### Common mistakes
| Problem | Cause | Fix |
|---|---|---|
| Image broken on live site, fine on your PC | Filename case: `Review-1.JPG` ≠ `review-1.jpg` | Use the exact same spelling and case as the file, lowercase is safest |
| Build error | Missing `,` or `"` in `site.ts` | Compare with the examples above |
| iPhone photo doesn't show | `.HEIC` format | Export/convert to `.jpg` first |
| Path doesn't work | Wrote `public/images/...` | Paths start with `/images/...` |
| Spaces in filename | `my photo.jpg` | Rename to `my-photo.jpg` |

## 13. Recommended image formats & sizes

| Image | Format | Dimensions | File size |
|---|---|---|---|
| Gallery photo | JPG (or WebP) | Portrait **4:5**, ideally **1200 × 1500 px** (min 800 × 1000) | under **1 MB** (300–600 KB ideal) |
| WhatsApp review | PNG or JPG | Phone screenshot as-is (≈1080 px wide); crop to max ≈ **1080 × 2000 px** | under **1 MB** |
| Hero / About portrait | JPG | **1200 × 1500 px** (4:5) | under **1 MB** |
| Logo | PNG with transparent background | ≈ 700 px wide | under 200 KB |

- The website automatically resizes and compresses images for each phone/laptop (Next.js image optimisation), so you don't need to make separate mobile versions.
- Landscape gallery photos also work; they are cropped to 4:5 — use `position` (section 3) to control the crop.
- Free tools to resize/compress: squoosh.app or tinypng.com.

### Demo content switch
`previewMode: true` shows demo review placeholders with a "Demo" badge.
Set `previewMode: false` before going live — demo items disappear automatically.

### Where code lives (only if needed)
| What | File |
|---|---|
| All content | `src/config/site.ts` |
| Language switch logic | `src/i18n/LanguageProvider.tsx` |
| Timer logic | `src/i18n/CampaignProvider.tsx` |
| Colours (palette tokens at the top) | `src/app/globals.css` |
| Fonts | `src/app/layout.tsx` |
| Sections | `src/components/*.tsx` |
| Gallery photos | `public/images/gallery/` |
| Review screenshots | `public/images/reviews/` |
