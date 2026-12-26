# Projxodus Kids Story Library: plan

**Goal (Stef, Dec 24):** work with authors and artists to curate a children's library; they make children's
books, we digitize them and make them fully accessible to any child with internet and a phone or computer.

## Built so far (Dec 24, not live, no preview)

- `/kids/library`: shelves (Little Listeners 3-6, Sprouts 6-10, Trailblazers 11-13) of book covers.
- `/kids/library/[book]`: the reader. One page at a time (picture and words side by side on wide screens),
  swipe or arrow keys, **Read to me** with each word lit up as it is read and pages that turn themselves,
  text size, easy-read spacing, high contrast, pictures off to save data, "Talk about it together"
  questions and the creators' credits at the end.
- Books are plain data files (`data/kids-library/*.ts`, format in `lib/kids/library/types.ts`), served as
  cached static pages: no sign-in, no database, no cost per read beyond static hosting.
- One original sample book, *Pip the Raindrop Takes the Long Way Home*, marked "Sample book".

## How a book gets into the library

1. **Find creators.** Authors and illustrators apply (later: a form on the main site; for now by email).
2. **Agree the rights.** A short agreement per book: who made it, how it may be shared (license), credit
   lines (pen names welcome), and that they hold the rights to the words and art. Creators never get any
   contact with kids: no comments, fan mail or messages.
3. **Edit and check.** Reading level, kind and inclusive content, no ads or brands, no links out. Stef approves every book.
4. **Digitize.**
   - Art: scan at 600 dpi or export the digital file; crop; save WebP at 480, 960 and 1600 px wide (about 60, 150, 300 KB).
   - Words: typed as real text, never baked into the picture, so screen readers, Read to me, bigger text and translation work.
   - Alt text for every picture, written with the illustrator.
   - Optional: the author or a volunteer records each page (small MP3/Opus files) for human read-aloud.
5. **Publish.** One data file and a folder of pictures in `public/kids-library/<book>/`, then the book appears on its shelf.
6. **Share further (if the license allows).** PDF to print, EPUB for e-readers, translations by volunteers.

## Accessible to any child

- Works on cheap phones and slow connections: a book page is text plus one picture; the next picture loads only when needed; pictures can be turned off.
- WCAG 2.2 AA: big tap targets (WCAG 2.5.8 asks for at least 24 px; ours are 48 px), keyboard and screen reader support, text that reflows and resizes, real text with alt text, high contrast, reduced motion respected.
- Free, no sign-in, no ads, no tracking. Kids' accounts (stars, plans) stay optional.
- Later: offline reading (save a book to the device), printable PDFs, more languages.

## Later: the creators' portal (needs the database; not built)

- On the main site (grown-up accounts only): apply as an author or illustrator, upload pages, write text and alt text, preview the book, submit.
- Review queue for Stef: approve, ask for changes, publish.
- Tables to add then: KidsBook, KidsBookPage, KidsBookCreator, KidsBookReview. Art storage in Vercel Blob or Cloudinary (decide on cost at that time).

## Precedents

- StoryWeaver (Pratham Books): free open-licensed picture books under CC BY 4.0 in 100+ languages, credits for author, illustrator and translator: https://storyweaver.org.in/open_content
- EPUB Accessibility 1.1: https://www.w3.org/TR/2025/WD-epub-a11y-111-20250903/
- WCAG 2.2, target size minimum: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum
