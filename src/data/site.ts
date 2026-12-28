/**
 * Site content in one place. Components read from here so copy changes
 * never mean touching markup.
 */

export type Accent = "love" | "gold" | "rose" | "pine" | "foam" | "iris";

export interface Ability {
	title: string;
	body: string;
}

export interface Interest {
	label: string;
	accent: Accent;
}

export const SITE = {
	title: "Deb — About Me",
	description:
		"Deb (ghost) — BCA student in Durgapur, India. Into Linux, self-hosting, networking and cloud infrastructure.",
	url: "https://aboutme.debsec.top",
	name: "Deb",
	handle: "ghost",
	role: "BCA student · cloud & DevOps learner",
	location: "Durgapur, India",
	intro:
		"I'm Deb (ghost). I spend most of my time around Linux, small servers and self-hosted tools — usually learning by breaking things and fixing them again.",
	links: {
		// Codeberg is the primary remote. GitHub is a read-only mirror.
		codeberg: "D3B-0x0",
		codebergUrl: "https://codeberg.org/D3B-0x0",
		github: "D3B-0x0",
		githubUrl: "https://github.com/D3B-0x0",
		blog: "https://blog.debsec.top",
		email: "d3b@tutamail.com",
		linkedin: "deb69420",
		linkedinUrl: "https://www.linkedin.com/in/deb69420/",
		mastodon: "deb69420",
		mastodonUrl: "https://mastodon.social/@deb69420",
	},
} as const;

export const NAV = [
	{ label: "About", href: "#about" },
	{ label: "What I do", href: "#what-i-do" },
	{ label: "Interests", href: "#interests" },
	{ label: "Contact", href: "#contact" },
] as const;

export const ABOUT = [
	"I'm Deb (ghost), a BCA student in Durgapur, India. Most of what I know about computers comes from running my own Linux machines, breaking them, and reading the logs until things make sense again.",
	"I'm working toward cloud engineering and SRE. I'm not an expert yet, but I'm comfortable getting my hands dirty with servers, containers, networking and backups — and I like problems where I actually have to understand the system to fix it.",
] as const;

export const ABILITIES: Ability[] = [
	{
		title: "Linux & shell",
		body: "Fedora and Debian daily drivers. Comfortable with systemd, bash and digging through logs to find out what broke.",
	},
	{
		title: "Containers",
		body: "Docker and Compose for small self-hosted stacks — wiring services together and keeping them running.",
	},
	{
		title: "Networking",
		body: "WireGuard and NetBird meshes, DNS, IPv4/IPv6 basics. I test the path instead of assuming it works.",
	},
	{
		title: "Security basics",
		body: "OIDC/SSO, passkeys, TLS and firewall rules. Keeping services off the public internet unless I mean to expose them.",
	},
	{
		title: "Self-hosting",
		body: "Running small services on a VPS with Coolify and Traefik. Backups included — and I've actually restored from them.",
	},
	{
		title: "Automation",
		body: "Bash scripts and systemd timers for backups, updates and the repetitive parts.",
	},
];

export const INTERESTS: Interest[] = [
	{ label: "Linux & FOSS", accent: "iris" },
	{ label: "Self-hosting", accent: "foam" },
	{ label: "Homelab", accent: "pine" },
	{ label: "Networking", accent: "gold" },
	{ label: "Cloud infrastructure", accent: "love" },
	{ label: "Security", accent: "rose" },
	{ label: "SRE & reliability", accent: "foam" },
	{ label: "Tinkering with hardware", accent: "iris" },
];
