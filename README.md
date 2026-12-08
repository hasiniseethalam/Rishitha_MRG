# Mangalyam - South Indian Wedding Invitation Website

A clone of the **Mangalyam** digital wedding invitation website (`https://myinvitations.io/invitation/mangalyam/`).

This clone is fully self-contained with all assets, fonts, stylesheets, scripts, audio, and video saved locally for offline readiness.

---

## ✨ Features Included

1. **Floating Rose Petals Animation**: Dynamic falling rose petals layered across the page.
2. **Hero Video & Lanterns**:
   - South Indian floral & lantern aesthetics with sway animation.
   - Background cover video (`assets/media/Mangalyam-Cover-Video.mp4`) with inline controls and sound toggle.
   - Traditional calligraphy typography ("Suresh & Priyadharshini").
3. **Traditional Wedding Invocation**:
   - Lord Ganesha blessing header and traditional South Indian Sanskrit/Tamil invitation wording.
4. **Couple Profile Cards**:
   - Groom (**Suresh**) and Bride (**Priyadharshini**) portraits and parent blessings.
5. **Interactive "Save The Date" Door Reveal Card**:
   - Interactive pull-cord handle ("Pull Down to Reveal").
   - Opening golden/maroon doors animation with celebration confetti / fireworks.
   - Real-time countdown timer (Days, Hours, Minutes, Seconds) ticking down to the wedding date.
6. **Photo Gallery Stack**:
   - Sticky stack & coverflow gallery cards.
7. **Wedding Events Timeline**:
   - Haldi, Mehndi, Sangeet, Sacred Wedding (Thaali ceremony), and Reception.
   - "Add to Calendar" links for Google Calendar.
   - Venue directions link to Google Maps (Shri Vasavi Mithra Mahal, Coimbatore).
8. **Interactive RSVP Form & Venue Map**:
   - Guest RSVP form (Guest name, attending/not attending, number of guests, wishes) with local confirmation feedback.
   - Interactive Leaflet location map.
9. **Floating Music Player**:
   - Floating music note / equalizer button.
   - Background South Indian wedding soundtrack (`assets/media/south-song.mp3`) with play/pause toggle.
10. **Completely Local & Offline-Ready**:
    - 84+ Google Fonts & Poppins webfonts downloaded and bundled locally.
    - Zero third-party tracker dependencies.

---

## 🚀 How to Run the Website

### Method 1: Built-in Node.js Server (Recommended)
Open a terminal in this project folder and run:

```bash
npm start
```
or
```bash
node server.js
```

Then open your browser at:
👉 **[http://localhost:8088/](http://localhost:8088/)**

*(The server includes automatic byte-range streaming support for video and audio playback).*

### Method 2: Direct File Open
You can also directly double-click `index.html` or open it with any web browser (Chrome, Edge, Safari, Firefox).

---

## 📁 Project Structure

```text
marriage project 5/
├── index.html                 # Main wedding invitation page
├── server.js                  # Lightweight local streaming server
├── package.json               # NPM configuration
├── README.md                  # Documentation and customization guide
├── assets/
│   ├── css/                   # All local styles and Google Fonts definitions
│   │   ├── css2.css
│   │   ├── style-index.css
│   │   ├── style_min.css
│   │   └── ...
│   ├── fonts/                 # WOFF2 & TTF web fonts (Poppins, Cormorant, Quicksand, etc.)
│   ├── images/                # Couple portraits, Ganesha, floral frames, lanterns, borders
│   ├── media/                 # Video (Mangalyam-Cover-Video.mp4) & Music (south-song.mp3)
│   └── js/                    # Interactive scripts (door-reveal, animations, music, gallery)
└── tools/                     # Download & build scripts used to create this clone
```

---

## 🎨 How to Customize

- **Couple Names & Dates**: Open `index.html` and search for `Suresh` or `Priyadharshini` or `16 Feb 2027` to replace them with your own details.
- **Photos**: Replace the images in `assets/images/`:
  - Groom photo: `assets/images/groom-photo.webp`
  - Bride photo: `assets/images/bride-photo.webp`
  - Gallery photos: `assets/images/gallery1-south.webp`, `gallery2-south.webp`, `gallery3-south.webp`, `gallery4-south.png`
- **Background Music**: Replace `assets/media/south-song.mp3` with any MP3 song of your choice (keep the filename or update the reference in `index.html`).
- **Cover Video**: Replace `assets/media/Mangalyam-Cover-Video.mp4` with your own wedding video.
