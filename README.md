# szniloy.github.io

Portfolio website of **Md Sahiduzzaman Niloy**, Mobile App Developer (Kotlin, KMP, UI/UX).
Live: https://szniloy.github.io/

The name NILOY stands in 3D letters. Scrolling flies the camera through each phone screen into the next app's world.
It is a plain static website: no build step, no server, no tracking, no outside scripts.

## Files

```
index.html                     All page text and sections, Google and link-preview tags
404.html                       Shown for a wrong address
css/style.css                  Page styles
css/project-demos.css          App popup styles        (demo-theme.css: its colours)
js/world.js                    The 3D journey: letters and the five app worlds
js/page.js                     Project list, app card, "How your app gets made" phone
js/project-demos-config.js     App popup settings (edit this one)
js/project-demos.js            App popup engine
js/homes.js, letters.js        3D data: Daylong homes, letter shapes
js/three.min.js                three.js r160 (MIT)
tex/                           Pictures used inside the 3D worlds
resources/brand/               Logo, tab icons, link-preview cover (og-cover.jpg)
resources/images/              Project pictures
resources/videos/              Demo recordings (.mp4)
resources/prototypes/          The apps: rondo, tautline, daylong, filmglade
portfolio_web/                 Sends visitors from the old address to the new one
```

## Add a project

The 3D journey stays at five apps. New projects go in the **All projects** list only.

1. Put its picture in `resources/images/`.
2. In `js/page.js`, add a line to `apps` (after the first five) and a colour to `icon`:
   `{ k: 'myapp', name: 'My App', text: 'One short line.', code: 'https://github.com/szniloy/myapp', img: 'myapp-app.jpg' }`
3. To let people try it, add `demo: 'myapp'` there, a card with `data-demo="myapp"` inside `<div hidden id="cards">` in `index.html`,
   and an entry with the same key in `js/project-demos-config.js`.

The first five lines of `apps` match the order of the 3D worlds, so keep them in place.

## Good to know

- After changing a CSS or JS file, change every `?v=` value in `index.html`, so returning visitors get the new version right away.
- `index.html` has a security rule (Content-Security-Policy) that only lets files from this website run.
  To add an outside script, font or embed, its address must be added there first.
- Never put passwords, API keys or client files in this repository. Everything in it is public.
