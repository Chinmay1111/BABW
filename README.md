# Bhoir Ali Boys — Shanteshwari Devi Dharmik Yatra

🌐 **Live Website:** https://chinmay1111.github.io/BABW/  
🎬 **Photo & Video Gallery:** https://chinmay1111.github.io/BABW/gallery.html

A simple, warm, animated HTML/CSS/JS website for **Bhoir Ali Boys**.

## Folder Structure

```text
BABW/
├── index.html          # Main website structure
├── styles.css          # Devotional theme, layout & animations
├── script.js           # Committee data, countdown, fireworks & photo preview
└── images/
    ├── group-photo.jpg # Place your wide group photo here
    └── committee/      # Place passport-size member photos here
        ├── president.jpg
        ├── vice-president.jpg
        ├── secretary.jpg
        ├── treasurer.jpg
        ├── garland-head.jpg
        ├── dj-head.jpg
        ├── fireworks-lead.jpg
        ├── cultural-lead.jpg
        ├── member-1.jpg
        └── member-2.jpg
```

## How to Customize Later

1. **Add Committee Passport Photos**: Save photos inside `images/committee/` using the matching filenames shown on each card (e.g., `president.jpg`), or click any passport card directly in the browser to preview how a photo looks.
2. **Edit Committee Names & Designations**: Open `script.js` and update the `COMMITTEE_MEMBERS` array.
3. **Add Group Photo**: Save your group photo as `images/group-photo.jpg`. You can also test alignment directly in the browser using **Preview Group Photo** and switch between **Cover / Contain** alignment.
4. **Update Yatra Date**: Change `YATRA_DATE` at the top of `script.js` to update the countdown automatically.

## Hidden Admin Page

The site includes a **hideable admin panel** at `admin.html` (no public button is shown by default).

- **How to open it**:
  - Press `Ctrl + Shift + A` (or `Cmd + Shift + A` on Mac) on the main website, **or**
  - Click the **logo** 5 times quickly, **or**
  - Visit `admin.html` directly.
- **Default demo PIN**: `1234` (you can change it inside **Visibility & Backup**).
- **Hide again**: Click **Lock & Hide** in the top bar (also hides the optional footer link).
- **Note**: Because this is a static HTML/CSS/JS demo, the PIN lock and edits are stored client-side in your browser (`localStorage`). For real multi-user production hosting, connect a backend/auth provider later.

## Run Locally

Just open `index.html` in any web browser!
