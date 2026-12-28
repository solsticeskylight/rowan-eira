# Rowan Eira website (Astro sample)

## What to edit

| To change | Open |
|---|---|
| Homepage words | `src/content/pages/home.md` |
| A book, or add one | `src/content/books/` (one file per book) |
| A letter (blog post), or add one | `src/content/letters/` (one file per letter) |
| Menu and shop links | `src/settings.js` |
| Colors, fonts and spacing | The top of `src/styles/site.css` |
| Images | `src/images/` |

You can edit any of these on github.com: open the file, click the pencil, make the change, then click "Commit changes". The site rebuilds itself in a couple of minutes.

In the settings at the top of a file (between the `---` lines), put quotes around any text that contains a colon followed by a space.

## Add a book

1. Upload the cover to `src/images/covers/`.
2. Copy a file in `src/content/books/`, rename it, and change the details.
3. `order` sets its position. The book with the highest number is featured near the top of the homepage. Its words there are under `new_book` in `home.md`.

The hero fan is designed for three covers. Ask Claude to adjust it when you add a fourth.

## Put it online with GitHub Pages

1. Create a repository on GitHub with a `main` branch and upload everything in this folder, including the `.github` folder. (On a Mac, press Command + Shift + period to see hidden folders.)
2. Go to Settings, then Pages. Under "Build and deployment", set Source to "GitHub Actions".
3. Open the Actions tab and run "Publish site". The site's address appears when it finishes.

Don't connect rowaneira.com until you're ready to replace the WordPress site.

## See it on your computer (optional)

Install Node.js 22 or newer, then run `npm install` and `npm run dev` in this folder.

## Before launch

- Set `hideFromGoogle` to `false` in `src/settings.js`.
- Replace the images in `src/images/` with your originals. The covers, logo and collages are screen-size copies, and `rain.jpg` is a stand-in for your rain photo.
- Build the Books, Mail Club and About pages. Their links go to the current site for now.
- Connect your EmailOctopus forms.
- Delete the sample letter.
