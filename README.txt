STONE TOAD
==========

Plain HTML, one CSS file, one small JS file. No build step, no framework.
Edit a file, commit, push. GitHub Pages does the rest.

PREVIEW IT LOCALLY
  Run this in the folder, then open http://localhost:8000
    python3 -m http.server

FILES
  index.html                home
  about.html                about + links
  404.html                  page not found
  games/index.html          all games
  games/garbage-route.html  game page (copy as a template for others)
  made/index.html           apps, plugins and themes
  devlog/index.html         devlog
  writing/index.html        poems + novels
  gear/index.html           list of hardware reviews
  gear/xps-vs-x9.html       a review (copy as a template for others)
  style.css                 all styling, themes at the top
  site.js                   theme menu, clock, keyboard shortcuts
  fonts/, img/              JetBrains Mono, screenshots

ADD A DEVLOG POST
  In devlog/index.html, copy a <details class="entry"> block to the top of the
  list. Change the id, date and title. Move "open" to the new one.
  Then update the three latest entries in index.html.

ADD A POEM
  In writing/index.html, copy the <article> and paste it above the first one.

ADD AN APP, PLUGIN OR THEME
  In made/index.html, copy an <article> in the right group and change the
  text, links and install command. Screenshots go in img/made/ as .webp,
  about 1280 wide.

ADD A THEME
  In style.css, copy a [data-theme] block and paste in the colors from any
  Omarchy colors.toml. Then add an <option> to the theme menu on every page.

The top bar and footer are repeated in every page. Change one, change them all.
