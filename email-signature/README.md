# Responsive Landscape & Portrait HTML Email Signature

A dual-mode HTML email signature that automatically renders:
- **Landscape card** on desktop email clients (`> 600px`)
- **Portrait card** on mobile email clients (`<= 600px`)

## Files Included
- `signature.html` — Ready-to-paste HTML signature (Zoho Mail, Gmail, Apple Mail)
- `avatar.png` — Rounded-square headshot
- `logo.png` — Brand monogram icon
- `arrow-sw.png` & `arrow-se.png` — Directional accent arrows
- `icon-cal.png`, `icon-web.png`, `icon-mail.png` — Contact icons

## How to Customize
1. Upload the `.png` assets to a **public** GitHub repository (or any HTTPS CDN) and replace the `https://raw.githubusercontent.com/...` image URLs in `signature.html` with your own URLs.
2. Open `signature.html` in any code editor and update:
   - Your greeting (`Hello! My Name Is`), full name, title, and short bio
   - Your booking/phone link, website URL, and email address
   - Accent color `#F07232` or background `#FAF9F5` if desired (both appear in Landscape and Portrait sections).

## How to Use in Zoho Mail
1. Open `signature.html` in a text editor and copy its entire contents.
2. In **Zoho Mail**, open **Settings (gear icon) → Signatures → + Add New Signature**.
3. Click the **Insert HTML (`</>`)** button in the toolbar, paste the HTML, and click **Save**.
4. Set it as your default signature for **New Emails** and **Replies/Forwards**.
