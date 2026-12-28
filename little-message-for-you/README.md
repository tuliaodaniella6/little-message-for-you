# A Little Message for You

## Structure
`index.html` screens · `css/style.css` design · `js/recipients.js` letters · `js/app.js` flow · `js/music.js` audio · `assets/` music and icon

## Run locally
In this folder: `python -m http.server`, then open http://localhost:8000/?to=my-pelo

## Publish on GitHub Pages
1. Create a public repository named `little-message-for-you`.
2. Upload the contents of this folder (index.html must be at the top level, including `.nojekyll`).
3. Settings > Pages > Deploy from a branch > `main`, `/ (root)` > Save.
4. Wait a few minutes. Your links (replace YOUR-USERNAME):
   - https://YOUR-USERNAME.github.io/little-message-for-you/?to=my-pelo
   - ...?to=my-sixkwela
   - ...?to=my-trio
   - ...?to=mona-eljay
   - ...?to=tech-pro-fam
   - ...?to=classmates
   - CSC Fam: https://tuliaodaniella6.github.io/little-message-for-you/?to=csc-fam

## Edit or add people
Edit `js/recipients.js`: each entry has an id, `name`, `title`, `message` (blank line between paragraphs). Commit the change; Pages republishes it.

## Music
`assets/music/holiday.mp3` is a short original synthesized bell/piano loop. Replace it with a royalty-free track using the same filename.

## Known limitations
- Not private: anyone can read every letter in the public files. Links are not passwords.
- Fonts need internet; fallbacks are used otherwise.
- One music track; no orchestral arrangement.


## Updated gift-menu version
The home flow now opens a three-option gift menu: My Letter, Memories, and Flowers. Five recipient groups have separate photo galleries. Classmates have no photo gallery. The uploaded photos are stored under `assets/images/memories/`.
