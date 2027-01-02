export type CvRole = {
	title: string;
	organisation: string;
	period?: string;
	points: string[];
};

export const cv = {
	name: "Jim van Duijsen",
	headline: "AI Operator | Automation & Web Development",
	location: "The Netherlands",
	availability: "Available for part-time work",
	summary:
		"I'm a frontend developer and International Business student at THUAS looking for part-time AI operator work. I build websites with Next.js, React and TypeScript and automate workflows with n8n. At Crypto Insiders, I migrated 50+ pages from WordPress to Next.js.",
	links: [
		{ label: "jimvanduijsen.com", href: "https://www.jimvanduijsen.com" },
		{
			label: "LinkedIn",
			href: "https://www.linkedin.com/in/jim-van-duijsen/",
		},
		{ label: "GitHub", href: "https://github.com/jim74763" },
		{ label: "Email", href: "mailto:hello@jimvanduijsen.nl" },
		{
			label: "Contact",
			href: "https://www.jimvanduijsen.com/contact",
		},
	],
	experience: [
		{
			title: "AI for business",
			organisation: "Agentic Fluxus",
			period: "2026 to present",
			points: [
				"I work with the Agentic Fluxus team at A’DAM Tower in Amsterdam. The team creates custom AI solutions for businesses and enterprises.",
			],
		},
		{
			title: "Frontend developer",
			organisation: "Crypto Insiders",
			period: "2025–2026",
			points: [
				"Largest crypto and blockchain news outlet in the Benelux.",
				"Migrated 50+ pages from WordPress to Next.js, rebuilding many of them pixel-perfect in React, TypeScript and Tailwind.",
				"Implemented Google Publisher Tag to serve ads.",
			],
		},
		{
			title: "Founder",
			organisation: "Web agency (jimvd.xyz)",
			period: "2025",
			points: [
				"Built Next.js and React sites for clients. Portfolio and testimonials are online at jimvd.xyz.",
			],
		},
	] satisfies CvRole[],
	education: [
		{
			title: "International Business",
			organisation: "The Hague University of Applied Sciences (THUAS)",
			period: "2026 to 2030",
		},
		{
			title: "HAVO",
			organisation: "Ashram College",
			period: "2020 to 2026",
		},
	],
	skills: [
		{
			label: "Frontend",
			value: "Next.js, React, TypeScript, Tailwind, Payload CMS",
		},
		{
			label: "AI & automation",
			value: "Claude Code, Codex, Pi, n8n, Grokbot",
		},
		{
			label: "Infrastructure",
			value: "Docker, Caddy, Coolify, Hetzner VPS, Grafana",
		},
		{
			label: "IoT and embedded",
			value: "Home Assistant, Zigbee, ESPHome, Tasmota, Arduino",
		},
	],
	projects: [
		{
			title: "Crypto Insiders website",
			text: "Migrated 50+ pages from WordPress to Next.js and integrated Google Publisher Tag to serve ads.",
			href: "https://crypto-insiders.nl",
		},
		{
			title: "DC Lab website, THUAS",
			text: "Built a Next.js site with Payload CMS so DC Lab researchers can publish events and papers without a developer.",
			href: "https://dc-lab.org",
		},
		{
			title: "Instantly add-on",
			text: "Built a self-hosted Instantly add-on that brings three tasks into one place: replying to cold emails, managing leads and testing email delivery.",
			href: "https://github.com/jim74763/instantly-addon",
		},
		{
			title: "AI website demo generator",
			text: "Built an AI tool that generates outreach demos from reusable templates instead of starting from scratch.",
			href: "https://github.com/jim74763/template-site",
		},
		{
			title: "This website",
			text: "Public source code. Runs on Cloudflare Workers, built with Hono, Tailwind and Alpine.js.",
			href: "https://github.com/jim74763/jimvanduijsen.com",
		},
		{
			title: "Self-hosted mail server",
			text: "Own mail server for email marketing on a Hetzner VPS with Docker and Grafana. Up to 100% Outlook inbox placement in Mailreach tests.",
		},
	],
	certificates:
		"Several Nebius AI certificates on using and implementing AI well (see LinkedIn).",
	languages: "Dutch (native), English (fluent)",
};
