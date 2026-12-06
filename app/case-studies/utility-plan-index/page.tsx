import type {Metadata} from "next";

export const metadata:Metadata={
  title:"Finding utility plans by location | Yaneth Castillo, GISP",
  description:"How georeferencing 300+ scanned utility plan sheets made them findable by infrastructure location."
};

export default function UtilityPlanIndex(){
  return <main className="workflow-article">
    <nav className="library-nav"><a className="mark" href="/">YC<span>°</span></a><div><a href="/workflows/">Work Library</a><a href="/resume/">Résumé</a></div></nav>
    <header className="workflow-hero"><div><p>CASE STUDY · UTILITY RECORDS</p><h1>Finding utility plans by location.</h1><p className="workflow-question">How can a field crew start with a location instead of a drawing number?</p></div><div className="workflow-abstract" aria-hidden="true"><i/><i/><i/><b/><span/></div></header>
    <section className="workflow-intro"><p className="workflow-label">THE PROBLEM</p><div><p className="workflow-deck">Georeferenced 300+ scanned utility plan sheets so field crews supervising construction could find the relevant drawings by infrastructure location.</p><p>The drawings were already digital, but a scan alone doesn’t tell a map where it belongs. Georeferencing gives the sheets a spatial reference so the crew can start with the area they’re working in.</p></div></section>
    <section className="workflow-evidence"><div><p className="workflow-label">THE LOOKUP</p><h2>Start with the place.</h2></div><div><svg viewBox="0 0 540 205" role="img" aria-labelledby="plan-sketch" style={{width:"100%",height:"auto"}}><title id="plan-sketch">Illustrative map lookup: an infrastructure location falls within the coverage of a scanned plan sheet.</title><rect x="1" y="1" width="538" height="203" rx="8" fill="#203631" stroke="#b4c4c0"/><path d="M32 153 L147 100 L218 116 L305 57 L503 57" stroke="#b4c4c0" strokeWidth="4" fill="none"/><rect x="112" y="57" width="158" height="100" fill="#ba8394" fillOpacity=".23" stroke="#e5b5c3" strokeDasharray="5 4"/><circle cx="190" cy="110" r="7" fill="#f5efe5"/><path d="M278 124 H355" stroke="#f5efe5" strokeWidth="2"/><path d="m347 118 8 6-8 6" fill="none" stroke="#f5efe5" strokeWidth="2"/><rect x="373" y="89" width="122" height="72" fill="#f5efe5"/><path d="M390 111h82m-82 12h82m-82 12h52" stroke="#5d314f" strokeWidth="2"/><text x="112" y="43" fill="#f5efe5" fontSize="15">Sheet coverage</text><text x="372" y="184" fill="#f5efe5" fontSize="15">Relevant plan</text></svg><p>Illustrative diagram only. No actual plans or utility locations are shown.</p></div></section>
    <section className="workflow-process"><p className="workflow-label">THE WORKFLOW</p><div>
      <article><span>01</span><h3>Start with the scanned sheets</h3><p>Identify the legacy drawings that need to be discoverable from the map.</p></article>
      <article><span>02</span><h3>Place the drawings in geographic context</h3><p>Georeference each sheet so its coverage can be related to the infrastructure location.</p></article>
      <article><span>03</span><h3>Find the drawing from the field location</h3><p>Use the location to narrow the search, then consult the relevant plan for the construction question.</p></article>
    </div></section>
    <section className="workflow-result"><div><p className="workflow-label">THE OUTCOME</p><h2>300+ sheets findable by location.</h2></div><aside><p className="workflow-label">WHAT THE MAP DOESN’T VERIFY</p><p>A spatial match helps locate a record. It doesn’t establish that an older plan reflects current field conditions or survey-grade positions.</p></aside></section>
    <nav className="workflow-next" aria-label="Continue exploring"><a href="/resume/">Back to résumé</a><a href="/workflows/">Work Library</a></nav>
  </main>;
}
