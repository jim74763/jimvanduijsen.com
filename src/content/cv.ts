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
		{ label: "hello@jimvanduijsen.nl", href: "mailto:hello@jimvanduijsen.nl" },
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
				"Migrated 50+ pages from WordPress to Next.js using React, TypeScript and Tailwind. Implemented Google Publisher Tag to serve ads.",
			],
		},
		{
			title: "Founder",
			organisation: "Web agency (jimvd.xyz)",
			period: "2025",
			points: [
				"Built Next.js and React websites for clients through my own web agency.",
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
			label: "Languages",
			value: "Dutch (native), English (fluent)",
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
	],
	projectsNote:
		"I’ve built a lot more cool projects that I haven’t published yet.",
};
