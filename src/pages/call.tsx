import { Footer } from "../components/footer.js";
import { Header } from "../components/header.js";
import { renderPage } from "../utils/document.js";

const event = "jim-van-duijsen/30min";
const embed = `
(function (C,A,L) {
 const push = (api, args) => api.q.push(args);
 const doc = C.document;
 C.Cal = C.Cal || function () {
  const cal = C.Cal, args = arguments;
  if (!cal.loaded) {
   cal.ns = {}; cal.q = []; cal.loaded = true;
   doc.head.appendChild(doc.createElement('script')).src = A;
  }
  push(cal, args);
 };
 C.Cal('init', {origin: L});
 C.Cal('inline', {elementOrSelector:'#call-calendar', calLink:'${event}', config:{layout:'month_view'}});
})(window,'https://app.cal.com/embed/embed.js','https://cal.com');`;

export const callPage = () =>
	renderPage({
		title: "Book a call with Jim | Jim van Duijsen",
		description: "Choose a time for a call with Jim van Duijsen.",
		canonicalPath: "/call",
		children: (
			<main className="relative flex min-h-screen flex-col overflow-x-hidden bg-background text-foreground">
				<Header />
				<section className="mx-auto w-full max-w-6xl flex-1 px-4 pb-16 pt-[104px] sm:px-12">
					<h1 className="mb-6 text-3xl font-semibold tracking-tight">
						Book a call with Jim
					</h1>
					<div id="call-calendar" className="w-full overflow-auto" />
					<script dangerouslySetInnerHTML={{ __html: embed }} />
				</section>
				<Footer />
			</main>
		),
	});
