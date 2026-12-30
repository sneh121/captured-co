# captured.co — Creative & Digital Marketing Website

A responsive, multi-page creative studio website built with HTML, CSS and vanilla JavaScript.

## 1. Website pages

| File | Purpose |
|---|---|
| `index.html` | Homepage with selected mixed-media showcase |
| `services.html` | Services offered by captured.co |
| `portfolio.html` | Full portfolio with video, image and design filters |
| `about.html` | About the creative studio |
| `contact.html` | Contact and project enquiry page |

## 2. Brand colours

| Colour | Hex |
|---|---|
| Charcoal | `#20211F` |
| Golden | `#E9AE50` |
| Cream | `#F5F0E6` |
| White | `#FFFFFF` |

## 3. Asset folder structure

Keep your media files in the following folders:

```text
captured-co-website/
├── index.html
├── portfolio.html
├── services.html
├── about.html
├── contact.html
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── app.js
    │   └── projects.js
    ├── videos/
    │   ├── reel1.mp4
    │   └── reel2.mp4
    └── images/
        ├── graphics/
        │   └── design.png
        └── photography/
            └── photo.jpg
```

- `assets/videos/` — MP4 video reels and films.
- `assets/images/graphics/` — Graphic design images, posters and artwork.
- `assets/images/photography/` — Photography and image work.

Use web-friendly image formats such as JPG, PNG or WebP. For best performance, compress large videos and images before uploading them.

## 4. Manage all media in `projects.js`

Open:

```text
assets/js/projects.js
```

This is the media manifest. Each object describes one video, image or graphic design.

### Add a video

1. Copy the MP4 file into `assets/videos/`.
2. Add a project object to `window.CAPTURED_PROJECTS` in `projects.js`.
3. Give the project a unique numeric `id`.
4. Set the exact relative path in `media`.

Example:

```javascript
{
    id: 15,
    title: "New Marketing Reel",
    type: "video",
    category: "Marketing Reels",
    year: "2027",
    description: "A new creative video.",
    media: "assets/videos/new-reel.mp4",
    cover: "",
    featured: true,
    autoplay: true,
    muted: true,
    loop: true,
    playsInline: true
},
```

### Add a graphic design

1. Copy the image into `assets/images/graphics/`.
2. Add an object such as:

```javascript
{
    id: 16,
    title: "New Graphic Design",
    type: "design",
    category: "Graphic Design",
    year: "2027",
    description: "A new graphic design project.",
    media: "assets/images/graphics/new-design.png",
    cover: "assets/images/graphics/new-design.png",
    featured: true
},
```

### Add photography

1. Copy the image into `assets/images/photography/`.
2. Add an object such as:

```javascript
{
    id: 17,
    title: "New Photography",
    type: "image",
    category: "Photography",
    year: "2027",
    description: "A new photography project.",
    media: "assets/images/photography/new-photo.jpg",
    cover: "assets/images/photography/new-photo.jpg",
    featured: true
},
```

### Remove media

To remove an item from the website:

1. Delete its complete object from `assets/js/projects.js`.
2. Delete the corresponding media file from its asset folder if you no longer need it.

If you only want to hide an item from the website's homepage, do not delete its file or project object. Set `featured: false` instead.

## 5. Choose which media appears on the homepage

The `featured` property controls whether a project appears in the homepage's **Selected Projects** row.

```javascript
featured: true
```

Shows the item on the homepage.

```javascript
featured: false
```

Hides the item from the homepage while keeping it in the full portfolio.

For example:

```javascript
{
    id: 1,
    title: "Brand Reel",
    type: "video",
    category: "Marketing Reels",
    year: "2027",
    description: "Selected brand reel.",
    media: "assets/videos/reel1.mp4",
    cover: "",
    featured: true
},
{
    id: 2,
    title: "Another Reel",
    type: "video",
    category: "Marketing Reels",
    year: "2027",
    description: "This reel stays in the portfolio only.",
    media: "assets/videos/reel2.mp4",
    cover: "",
    featured: false
},
```

### Homepage display limits

The homepage is configured to show up to:

- 5 selected videos.
- 3 selected images or graphic designs.

To change these limits, open `assets/js/app.js`, find `initFeatured()`, and change the `.slice()` values in the video and still-image selections.

```javascript
const selected = all.filter(p => p.featured === true);

const videos = selected
    .filter(p => p.type === 'video')
    .slice(0, 5);

const stills = selected
    .filter(p => p.type === 'image' || p.type === 'design')
    .slice(0, 3);
```

The mixed row alternates selected videos and still images/designs. If you use this selection approach, make sure `initFeatured()` uses the `selected` array above when building the mixed row.

## 6. Homepage scrolling and video behaviour

The homepage selected-media row uses a continuous right-to-left animation:

```css
animation: scrollLeft 35s linear infinite;
```

The animation is defined in:

```text
assets/css/style.css
```

To change the speed, change `35s`. A smaller duration scrolls faster; a larger duration scrolls slower.

Homepage video previews use muted autoplay, looping and inline playback. Muted playback is important because most browsers block autoplay with sound. Clicking a video card opens the video in the media viewer.

The animation pauses when the pointer hovers over the media row. Visitors who have enabled reduced motion in their device settings receive a non-animated row.

## 7. Important: Register files in the manifest

Adding a file to an asset folder alone is not enough.

A static website hosted on GitHub Pages cannot automatically list the contents of a folder in the visitor's browser. Every new file must also have a matching project object in `assets/js/projects.js`.

Always check:
- The file exists in the correct folder.
- The path and filename in `media` match exactly, including capital letters.
- Every project has a unique `id`.
- The `type` is `video`, `image` or `design`.
- The `featured` value is `true` or `false` as intended.

## 8. Run the website locally

### Recommended: VS Code Live Server

1. Extract the project ZIP.
2. Open the `captured-co-website` folder in Visual Studio Code.
3. Install the **Live Server** extension if it is not already installed.
4. Right-click `index.html`.
5. Select **Open with Live Server**.

You can also open `index.html` directly in a browser, but Live Server is recommended for development.

## 9. Publish updates

For GitHub Pages:

1. Add your new media files to the correct asset folders.
2. Update `assets/js/projects.js` and any other changed files.
3. Commit and push the changes to your GitHub repository.
4. Wait for GitHub Pages to deploy the update.
5. Refresh the live website. If an old version remains visible, try a hard refresh or clear the browser cache.

The files must be uploaded to the same repository and paths used by the website.

## 10. Contact details to configure

Before publishing, check `assets/js/app.js` and replace any sample contact details with the correct business details:

- Business email address.
- Instagram profile URL.
- WhatsApp number, including country code.

The contact form currently uses a `mailto:` link. It opens the visitor's configured email application; it does not save enquiries to a server or database.

## 11. Troubleshooting

| Problem | What to check |
|---|---|
| Video does not play | Confirm the MP4 path and filename in `projects.js`. |
| Image does not appear | Confirm the image is in the correct folder and the path is exact. |
| Item is missing from homepage | Check `featured: true` and the homepage display limit. |
| Item is missing from portfolio | Check that its object still exists in `projects.js`. |
| Changes do not appear online | Confirm all changed files and media were pushed to GitHub. |
| Video does not autoplay with sound | Browsers generally require autoplay videos to be muted. |

## 12. Final notes

- This is a static frontend website built with HTML, CSS and vanilla JavaScript.
- No database or backend is required to manage the media manifest.
- The website does not need to link to a personal portfolio website.
- Do not add a founder name unless you explicitly want it displayed.
- Keep a backup of the project before making major changes.
