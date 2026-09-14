# Brian McKiernan Portfolio

A modern recruiter-facing profile built with React and Vite. It uses the provided portrait and resume from `info/`.

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite.

## Share on the same network

Start the network-accessible dev server:

```bash
npm run dev:network
```

For this computer, share this URL with devices connected to the same network:

`http://172.20.100.101:5173/`

Keep the terminal running while others are viewing the site. If Windows Firewall asks, allow Node.js/Vite on private networks.

## Deploy to Vercel

1. Push this project to a GitHub repository, including `public/info/`.
2. Open [vercel.com](https://vercel.com), choose **Add New Project**, and import the repository.
3. Keep the detected Vite settings:
	- Build command: `npm run build`
	- Output directory: `dist`
	- Install command: `npm install`
4. Click **Deploy** and share the generated `.vercel.app` URL.

The portrait and resume are stored in `public/info/` because Vite copies that folder into the production output.

## Included interactions

- Responsive navigation menu
- Interactive experience highlights
- Animated ambient background and scroll progress
- Hover states and scroll reveals
- Resume links in the primary recruiter flow
- Responsive profile, strengths, and contact sections
