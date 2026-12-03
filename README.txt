BIGGBOSSM FAN HUB - SETUP

FILES
- index.html: home page
- live.html: embedded live player, subscribe button and next-link message
- voting.html: contestant fan poll and demo results
- updates.html: channel announcements and next-link page
- account.html: sign-in/register interface demo
- style.css: responsive neon red/black/gold design
- config.js: edit your YouTube channel, embed and contestants
- app.js, voting.js, account.js: page behaviour

SETUP
1. Extract this ZIP.
2. Open config.js in a text editor.
3. Replace https://www.youtube.com/@YOUR_CHANNEL with your actual YouTube channel URL.
4. Set youtubeEmbed to an authorised YouTube video ID (11 characters) or a full YouTube embed URL. Leave blank to show the setup placeholder.
5. Optionally set nextLink to a valid destination URL. Keep it blank to use the updates page.
6. Edit contestants in the contestants array if needed.
7. Upload all files together to your web host. Keep the filenames and folder structure unchanged.

IMPORTANT LIMITATIONS
- The fan vote count uses browser localStorage. It is only a demo count on that visitor's device and is NOT a shared live/public vote count. For real shared voting, connect a secure backend/database and add rate limits and abuse prevention.
- The account page is only a front-end demonstration. It does not register users, authenticate accounts, or securely store passwords. For real accounts, use a trusted authentication provider and server-side validation. Never store plaintext passwords.
- Only embed videos/streams you are authorised to share. Do not place stream keys, passwords, or private API credentials in client-side files.
- This is an unofficial fan-made site and is not affiliated with Bigg Boss, Asianet, JioHotstar, or any rights holder.
