export type AboutItem = {
	title: string;
	subtitle?: string;
	period?: string;
	link?: string;
	linkLabel?: string;
	extraLink?: { href: string; label: string };
	body?: string;
	bullets?: string[];
};

export const story = {
	paragraphs: [
		"Frontend developer working in Next.js, React and TypeScript, growing into full stack. I started building websites in high school, taught myself TypeScript and React, and turned that into client work, then a job. Currently working at Crypto Insiders and studying International Business at THUAS. Available for part-time work.",
	],
	languages: "Dutch (native), English (fluent)",
};

export const experience: AboutItem[] = [
	{
		title: "Agentic Fluxus",
		period: "2026 to present",
		subtitle: "AI for business",
		body: "I work with the team at A’DAM Tower in Amsterdam. The team builds custom AI solutions for businesses and enterprises.",
	},
	{
		title: "Crypto Insiders",
		subtitle: "Frontend developer",
		period: "2025–2026",
		link: "https://crypto-insiders.nl",
		linkLabel: "Visit Crypto Insiders",
		body: "I worked on the move from WordPress to Next.js at one of the largest crypto news sites in the Benelux. My part was rebuilding pages in React and TypeScript and getting ads running on the new site.",
	},
	{
		title: "Web agency (jimvd.xyz)",
		period: "2025",
		link: "https://jimvd.xyz",
		linkLabel: "Visit Jimvd.xyz",
		extraLink: {
			href: "https://jimvd.xyz/testimonials",
			label: "Portfolio and testimonials",
		},
		body: "Before joining Crypto Insiders, I ran a small web agency. I built websites for clients using Next.js and React. The portfolio and client testimonials are still online at jimvd.xyz.",
		subtitle: "Founder",
	},
];

export const education: AboutItem[] = [
	{
		title: "The Hague University of Applied Sciences (THUAS)",
		subtitle: "International Business",
		period: "2026 to 2030",
	},
	{ title: "Ashram College", subtitle: "HAVO", period: "2020 to 2026" },
];

export const projectsNote =
	"I’ve also built plenty of smaller tools and experiments that I haven’t published yet.";

export const projects: AboutItem[] = [
	{
		title: "Crypto Insiders website",
		link: "https://crypto-insiders.nl",
		linkLabel: "Visit Crypto Insiders",
		body: "I migrated 50+ pages from WordPress to Next.js, matching the original designs in React, TypeScript and Tailwind. I also integrated Google Publisher Tag to serve ads.",
	},
	{
		title: "DC Lab website, THUAS",
		link: "https://dc-lab.org",
		linkLabel: "Visit DC Lab",
		body: "The researchers at DC Lab wanted to publish papers and announce events themselves. I built their site with Next.js and Payload CMS so they can do both without a developer.",
	},
	{
		title: "Instantly add-on",
		link: "https://github.com/jim74763/instantly-addon",
		linkLabel: "View the repo",
		body: "A feature I needed would have cost me an extra €50 a month. Instead, I used the Instantly API to build a dashboard where I can reply to cold emails, manage leads and test email delivery.",
	},
	{
		title: "AI website demo generator",
		link: "https://github.com/jim74763/template-site",
		linkLabel: "View the repo",
		extraLink: { href: "https://template.jimvd.xyz", label: "Live demo" },
		body: "I wanted to show potential clients what their website could look like. I built a set of reusable templates and a tool that uses AI to turn them into personalised demos.",
	},
	{
		title: "This website",
		link: "https://github.com/jim74763/jimvanduijsen.com",
		linkLabel: "View the repo",
		body: "I built this site with Hono, Tailwind and Alpine.js. It runs on Cloudflare Workers, and the source code is on GitHub.",
	},
	{
		title: "Self-hosted mail server",
		body: "I run a mail server on a Hetzner VPS with Docker and Grafana. I test how often emails reach the inbox when I send them directly versus through an SMTP relay.",
	},
	{
		title: "Self-hosting and automation",
		body: "I use Docker and Coolify to host my own tools, including n8n for cleaning and enriching data. At home, an old laptop running Linux handles longer coding tasks for my AI agents.",
	},
	{
		title: "IoT and home automation",
		body: "I’ve been tinkering with home automation since I was 12. I run Home Assistant on a Raspberry Pi and pair IKEA Zigbee bulbs with Philips Hue because the IKEA bulbs cost less.",
	},
];

export const skills: AboutItem[] = [
	{
		title: "AI coding agents",
		body: "I learned to code before I started using AI, so I can review what an agent writes and change it when needed. I use Claude Code, Codex, Grokbot and Pi.",
	},
	{
		title: "Next.js, React and TypeScript",
		body: "These are the tools I use most for client websites, dashboards and my own projects.",
	},
	{
		title: "Learning new tools",
		body: "When I needed to get Google Publisher Tag working, I used a coding agent alongside Google’s documentation. I learned Alpine.js the same way while building this site.",
	},
	{
		title: "AI certificates",
		extraLink: {
			href: "https://www.linkedin.com/in/jim-van-duijsen/",
			label: "LinkedIn profile",
		},
		body: "You can find my Nebius AI certificates on LinkedIn.",
	},
];
