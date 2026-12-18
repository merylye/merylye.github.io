---
description: Turn a Google Doc (or pasted text) into a blog post, ready to push
---

Turn Meryl's draft into a post in `_posts/`. The draft is usually a Google Doc
link; it may also be text pasted straight into the message.

## Steps

1. **Get the draft.**
   - Google Doc link → load the Docs connector with ToolSearch
     (`select:mcp__883adf0d-ad3f-450b-a561-7f94a76fc864__read_doc`) and read it.
     If the connector is unavailable or the doc cannot be opened, say so and ask
     her to paste the text — do not guess at the content.
   - Pasted text → use it as given.

2. **Convert to markdown.** Keep her words exactly; this is a format change, not
   an edit. Headings, bold, italics, links, bullet and numbered lists and block
   quotes all carry over. Leave smart quotes, em dashes and emoji as they are.
   Do not reflow, tighten, retitle or "improve" her prose. If something genuinely
   cannot be represented (a table that needs restructuring, a comment thread, a
   suggestion left unaccepted), flag it rather than dropping it silently.

3. **Work out the filename and front matter.**

   File: `_posts/YYYY-MM-DD-<slug>.md`. Existing posts are named `blogN.md`
   (latest is `blog11`), so continue that sequence unless she asks otherwise.

   ```
   ---
   layout: post
   title: <the doc title, unless she says otherwise>
   date: <today, local time, from the actual clock>
   description:
   tags: [<one or more>]
   related_posts: false
   thumbnail:
   ---
   ```

   - **Date**: take it from `date "+%Y-%m-%d %H:%M:%S%z"`. Never write a time
     later than now. `future: true` is set in `_config.yml` so a future date no
     longer silently drops the post, but a wrong date still sorts it wrongly.
   - **Tags**: reuse her existing set where they fit — `reflections`, `thoughts`,
     `year in review`, `advice`, `braindump`. Ask rather than invent a new one.
   - `description` and `thumbnail` are left empty in her existing posts.

4. **Images.** Google Docs image URLs expire, so never link them. Download each
   into `assets/img/blogN/` and rewrite the markdown to point there. Mention the
   file sizes — the repo has had multi-megabyte images before.

5. **Check before showing her.**
   - prettier on the new file (see how other commands in this repo run it from
     the scratchpad; `main.css` fails prettier already and is not your problem)
   - the post appears where expected in the blog list order
   - any links in the post resolve

6. **Show her the result and stop.** Give the title, date, tags, filename, word
   count, and anything flagged in step 2. Do not push without her say-so.

## Tone

Her words are hers. The job is conversion and plumbing, not editing. If
something reads like an error (a broken link, a heading that looks like a
leftover note, a date contradicting the content), point it out and let her
decide — never fix prose on her behalf.
