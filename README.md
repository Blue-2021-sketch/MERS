# BLUEVELOCITY home page

One static page. No build step and no outside server: everything it needs is in this folder.

**Open it.** Double-click `index.html`, or serve the folder with any static web server. All paths are relative, so the folder can live under any sub-path of a host.

**Change text.** All wording is in `index.html`. Colours, sizes and layout are in `css/styles.css`.

**Contact address.** Set `CONTACT_EMAIL` at the top of `js/page.js`. Until then the page says that contact details will follow. With an address, the contact block shows two mail links that open the visitor's own mail program.

**Sharing picture.** `media/share.jpg`. Its full address stands in the `og:image` line of `index.html`; change it there if the site moves.

**Pictures and clips.** The model's pictures and clips in `media/` are rendered ahead of time; the page only shows them. The opening clip plays by itself and repeats; the others load when a visitor reaches them.

Licences of the font and the sources of the surfaces: `LICENSES.txt`.
