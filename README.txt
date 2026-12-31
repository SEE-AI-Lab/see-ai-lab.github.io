SEE Lab — Website v2 · Academic / editorial draft
--------------------------------------------------
1. Extract the entire ZIP. Double-click index.html to see the site offline.
2. Double-click editor.html to maintain all three content collections without hand-editing code: activities, team, publications.
3. For photos, put approved image files inside assets/media/; on the event form add their relative paths and captions, one per line. Video links use the same event record (e.g. YouTube). Research videos currently linked are the research links from Prof. Jin's public site, not unpublished recordings.
4. Apply record changes; download content.js, replace the old content.js, and review index.html. The editor is a local-only tool: it neither uploads files to GitHub nor changes the live site.
5. For GitHub Pages, copy index.html, style.css, script.js, content.js and the assets folder to your lab repository. Keep editor.html and editor.js in your local working copy or repository source; they are not needed on the public Pages site. Enable Pages with the selected repository's branch/folder. Maintain one source of content; a single activity feeds timeline, photo album, and videos.
6. Student profiles and alumni are copied from the public personal homepage (2026-12-28). Actual photographs and unpublished recordings were not provided; no fake photos are used. Confirm that all student media has permission before publication. Confirm dates and link permissions. Published/unlisted video hosting is separate from the website. 
7. Publications are a selected set, not a complete bibliography. Some project pages / video links reproduced from the public faculty homepage were not independently playable on retrieval; review before publication.

V3 — Living homepage film reel
-----------------------------
The full-width homepage film ribbon is built dynamically from activities, sorted newest to oldest (up to 12 frames; up to 3 photos/videos per activity). Each photo becomes a frame. For a video, optionally specify a still poster OR a muted MP4/WebM preview clip, or both. A text card is used if no media is provided. You do not edit the homepage or render a new video each time; after publishing the updated content.js and uploaded media files, the current set of activities automatically appears in the reel. Motion includes a pause control; reduced-motion preference is respected. The external video links open the videos, rather than automatically playing third-party embedded media. Research stills are public paper teaser covers from the faculty website (not actual lab event photos). Replace or supplement them with approved real lab event photos and short video snippets. Keep personal recordings unpublished until everyone who appears has agreed to public use.

V4 — Curved film ribbon
The film now follows a continuous sinusoidal path; the frame orientation follows the tangent, and the film sprocket holes advance with the moving images. The static activity content file, editor, pause/reduced-motion handling, and one-record-to-many-views structure remain unchanged.

V5 — Mobile-friendly silent 4-second preview
- The film's video frames automatically play the first 4 seconds (muted and inline) in a loop; optionally specify a start offset and 3–5 second duration in the editor. Both direct MP4/WebM video links and explicit preview file paths are supported.
- Only visible clips are eligible to play: at most 2 on desktop and 1 on small screens, paused if motion is paused, reduced motion or data saving is enabled, or the tab is hidden. Browsers may additionally restrict autoplay.
- For the best quality/size tradeoff, use a 720p MP4 (H.264, 24/30 fps, about 1.5–3 Mbps, no audio track) for a short preview. The website does not transcode uploads; it plays the supplied resolution, and a poster is used if playback is unavailable. Keep full-length recordings as separate links. YouTube links alone do not play as inline reel clips.
- Example editor entry:
  assets/media/student-talk.mp4 | Student talk | assets/media/student-talk.jpg | assets/media/student-talk-preview.mp4 | 0 | 4
- Optional preview conversion (requires ffmpeg): ffmpeg -ss 0 -i input.mp4 -t 4 -vf "scale=-2:720" -c:v libx264 -crf 22 -preset medium -an -movflags +faststart output-preview.mp4
- The website header and resources wordmark use the already-approved compact SVG variant, which preserves the eye motif and removes the separate left film ribbon. The existing downloadable full brand kit is retained, including both compact and original full logo variants.

V6 — Cinematic editorial
------------------------
A warm paper background, ink typography, steel-blue links, and a matte charcoal film ribbon replace the multicolored decorative gradients. The approved wordmark and activity-driven film, editor, silent video previews, responsive layout and data are retained. Use the same upload/update instructions above. This is a local GitHub Pages-ready draft; no public deployment has been performed.

V7 — Warm typography
--------------------
The public homepage uses Lato, matching the typography of Prof. Jin's personal homepage. Fonts are bundled in assets/fonts with their SIL Open Font License, so the site works with no external font service. The V6 palette, charcoal film and existing activity management are unchanged.

V8 — Warm compact logo
----------------------
The original outlined SEE eye motif remains, with softened ink and muted coral, rounder details, and Lato Lab lettering.
The new light/dark SVGs have outlined text; transparent high-resolution PNGs are included in the warm compact logo download. The original full brand kit remains available.

V9 — Soft, humanist logo
----------------------
The new SEE letters are upright, rounded and more approachable, with a warm terracotta eye and Lato Lab lettering. The V7 typography and matte charcoal film are unchanged. The new compact SVG and transparent PNG files are available in the resources section. The original full brand kit is retained.

V10 — Clear warm wordmark
------------------------
Complete upright SEE Lab letterforms in Lato, with a separate small terracotta eye. The new logo is designed for light/ivory backgrounds. The black cinematic reel is unchanged. The new compact logo download has outlined vector SVG and transparent PNG; previous variants and full brand kit remain preserved.

V11 — Integrated eye wordmark
------------------------------
The eye is now the last E's middle stroke rather than a detached icon. Full SE and Lab letterforms and the final E's vertical, top and bottom strokes are preserved. The bright logo background and dark cinematic reel are unchanged.

V12: Final See Cinematic Ribbon S, Signature Bridge. No Lab in visual mark; retained SEE Lab in page copy. Updated vector logo downloads. Existing film and activity system unchanged.
