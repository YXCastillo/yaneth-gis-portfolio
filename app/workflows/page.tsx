import HomeMark from "../home-mark";
import EmailCopy from "../email-copy";
import type {Metadata} from "next";
import LibraryGrid from "./library-grid";
export const metadata:Metadata={title:"Work Library | Yaneth Castillo, GISP",description:"GIS workflows, project patterns, and selected problem-solving notes from Yaneth Castillo, GISP."};
export default function WorkLibrary(){return <main className="work-library"><nav className="library-nav"><HomeMark/><div><a href="/">Home</a><a href="/#work">Selected Work</a><a href="/resume">Résumé</a><a href="/#contact">Contact</a></div></nav><header className="library-hero"><p>CASE STUDIES · WORKFLOWS · CREATIVE TECHNOLOGY</p><h1>A growing library<br/>of how I think and build.</h1><div><p>Selected projects show the outcome. This library follows the data, trade-offs, technical decisions, and experiments behind the work.</p></div></header><LibraryGrid/><footer className="library-footer"><p>Have a spatial question<br/>worth following?</p><EmailCopy/><div><span>Yaneth Castillo, GISP</span><span>© 2026</span></div></footer></main>}
