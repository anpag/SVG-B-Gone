After spending what felt like a geological epoch trying to convert an SVG to a PNG on my Mac, I descended into a spiral of despair. 😩 I scoured Google, begged forums, and even considered learning ancient command-line sorcery like ImageMagick, but my laptop just laughed. Defeated and on the brink of throwing my computer out the window, I turned to my last hope: Gemini. I pleaded, "Oh wise AI, build me an app!" And just like that, SVG-B-Gone was born.

This app is for anyone who's ever screamed at their screen trying to do one simple thing. No terminal, no weird dependencies, no tears. Just upload your SVG, click a button, and poof—it's a PNG. You're welcome. 


# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://aistudio-preprod.corp.google.com/apps/drive/1QDKXBklx0zjXzb0uwjoqWRqF9n2CPRq7

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
