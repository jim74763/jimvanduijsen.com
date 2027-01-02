import { cn } from "cn";
import {
	education,
	experience,
	projects,
	projectsNote,
	skills,
	story,
} from "../../content/about.js";
import { profileImage } from "../../content/home.js";
import { ItemList } from "./item-list.js";

const SectionTitle = ({
	children,
	first,
}: {
	children: string;
	first?: boolean;
}) => (
	<h2
		className={cn(
			"mb-2 text-3xl font-semibold tracking-tight",
			!first && "mt-14",
		)}
	>
		{children}
	</h2>
);

export const AboutView = () => (
	<div data-about-only x-show="$store.view.is('about')">
		<header className="mb-14 max-w-xl">
			<div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-border relative overflow-hidden">
				<img
					src={profileImage}
					alt="jim van duijsen"
					className="absolute inset-0 h-full w-full object-cover object-top"
				/>
			</div>

			<h1 className="mb-3 text-3xl font-semibold tracking-tight">About me</h1>

			{story.paragraphs.map((paragraph) => (
				<p
					key={paragraph}
					className="text-base font-medium leading-relaxed text-muted-foreground"
				>
					{paragraph}
				</p>
			))}
			<p className="mt-3 text-base font-medium leading-relaxed text-muted-foreground">
				<span className="text-foreground">Languages:</span> {story.languages}
			</p>
		</header>

		<SectionTitle first>Experience</SectionTitle>
		<ItemList items={experience} />

		<SectionTitle>Education</SectionTitle>
		<ItemList items={education} />

		<SectionTitle>Featured projects</SectionTitle>
		<ItemList items={projects} />
		<p className="mt-3 text-base font-medium leading-relaxed text-muted-foreground">
			{projectsNote}
		</p>

		<SectionTitle>Skills</SectionTitle>
		<ItemList items={skills} />
	</div>
);
