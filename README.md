# XION — personal portfolio of Kris Xion

Five tabs: home, music, projects, journal, more. Plain HTML, CSS and JavaScript, no build step.

## Run locally

    python3 -m http.server 3000

Open http://localhost:3000. On Windows use `py -m http.server 3000`.

## Customize (`config.js`)

| What | Field |
| --- | --- |
| Photo | `profile.avatar` (put the file in ``) |
| Discord activity | `profile.discordUserId` |
| Music | `music.embedType`, `music.embedId`, `music.embedName` |
| Projects and screenshots | `projects[]` (`image` is about 1600×793) |
| Journal | `journal.posts[]`: add `content` paragraphs, `date`, `dateLabel`, `category` |
| About, skills | `more.about`, `more.stack` |
| Email and socials | `more.contact` |

`config.js` is public once deployed, so never put secrets in it.

The title, description and Open Graph tags are also in `index.html`.
After deploying, change `og:image` there to a full URL.

## Deploy

Any static host works. `vercel.json` is included for Vercel.
