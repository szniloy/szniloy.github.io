# szniloy.github.io

Portfolio website of **Md Sahiduzzaman Niloy**, Mobile App Developer (Kotlin · KMP · UI/UX).
Live: https://szniloy.github.io/

## Project structure

```
szniloy.github.io/
├── index.html                       Page content (all sections)
├── robots.txt / sitemap.xml         Search engine files
├── css/
│   ├── style.css                    Site styles
│   └── project-demos.css            Project popup styles
├── js/
│   ├── main.js                      Site effects: loader, menu, sliders, counters
│   ├── project-demos-config.js      ← Project popup settings (edit this one)
│   └── project-demos.js             Popup engine + built-in prototypes
└── resources/                       All media in one place
    ├── brand/                       Logo, tab icons, link-preview cover (og-cover.jpg)
    ├── images/                      Project card images
    ├── videos/                      Demo recordings (.mp4)
    └── prototypes/                  Prototype files
        ├── food-app/                Photos used inside the Food App prototype
        ├── rondo/                   Rondo restaurant app
        ├── tautline/                Tautline 3D chat app
        ├── daylong/                 Daylong 3D real estate app
        └── filmglade/               Filmglade 3D movie streaming app
```

## Project demos (popup prototype / video)

Clicking a project card opens a popup with a live demo of the app on a phone, plus a side panel to jump between screens.

### Add a demo to a project

1. In `index.html`, give the project card a key:
   ```html
   <div class="proj-card reveal" data-demo="myapp" style="--i:6;--proj-color:#7C6CFF;">
   ```
2. In `js/project-demos-config.js`, add an entry with the same key and pick one type.

**Video** (portrait screen recording, `.mp4`, ideally under 20 MB):
```js
myapp: {
  type:'video', src:'resources/videos/myapp.mp4',
  name:'My App', tagline:'Short line. <em>Highlighted part.</em>',
  about:'One or two sentences about the app.',
  logo:'🚀', accent:'#7C6CFF', repo:'https://github.com/szniloy/myapp',
  chapters:[['Home',0],['Checkout',12]]   // optional, [label, seconds]
},
```

**Figma prototype** (or any web link, or a local prototype such as `resources/prototypes/myapp/index.html`). In Figma, set the prototype device to **None**:
```js
myapp: { type:'embed', src:'https://www.figma.com/proto/....', name:'My App', tagline:'...', about:'...', logo:'🚀', accent:'#7C6CFF', repo:'...' },
```

**Full web app** (its own folder with its own screens, like Rondo, Tautline, Daylong and Filmglade):
```js
myapp: { type:'app', src:'resources/prototypes/myapp/index.html', name:'My App', tagline:'...', about:'...', logo:'🚀', accent:'#7C6CFF', repo:'...' },
```

**Built-in coded prototype**: `food` (`type:'prototype', prototype:'food'`).

### Notes
- After changing a popup file (`project-demos-config.js`, `project-demos.js` or `project-demos.css`), change its `?v=` number in `index.html`, so returning visitors get the new version right away.
- `src:''` keeps the popup hidden until the video or link is ready. The card then works like a normal card.
- Book Store (`books`) is ready for a video: add `resources/videos/book-store.mp4`, then fill in its `src`.
- A web app can send `{pmApp:1, turn:true}` to turn the phone sideways (Filmglade does this when a film plays).
- To change a project card image, replace the file in `resources/images/` and keep the same name.
