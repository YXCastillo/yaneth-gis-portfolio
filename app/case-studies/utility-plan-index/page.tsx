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
    <section className="workflow-evidence"><div><p className="workflow-label">THE LOOKUP</p><h2>Start with the place.</h2><p>Select a footprint to see which record drawing and PDF page cover that location.</p></div><figure style={{margin:0}}><img src="/case-study/utility-record-lookup-redacted.webp" alt="Map with a selected drawing footprint and a popup listing a record drawing and its PDF page." width={1440} height={802} style={{display:"block",width:"100%",height:"auto",borderRadius:"8px"}}/><figcaption style={{marginTop:"1rem"}}>Record lookup in the viewer. The original filename and record ID are masked.</figcaption></figure></section>
    <section className="workflow-related" aria-labelledby="coverage-heading">
      <div><p className="workflow-label">RECORD DRAWING FOOTPRINTS</p><h2 id="coverage-heading">See which sheets cover the site.</h2><p>Each footprint shows the area covered by a drawing, not the position of the utility itself. Where footprints overlap, crews can check which records are relevant to the work area.</p></div>
      <figure style={{margin:0,alignSelf:"center"}}>
        <img src="/case-study/utility-record-coverage-redacted.webp" alt="Aerial map with overlapping water, stormwater, and sanitary record-drawing footprints." width={1440} height={803} loading="lazy" style={{display:"block",width:"100%",height:"auto",borderRadius:"8px"}}/>
        <figcaption style={{marginTop:"1rem"}}>Record-drawing coverage in the viewer. Street labels are off and the municipality name is masked.</figcaption>
      </figure>
    </section>
    <section className="workflow-process"><p className="workflow-label">THE WORKFLOW</p><div>
      <article><span>01</span><h3>Start with the scanned sheets</h3><p>Identify the legacy drawings that need to be discoverable from the map.</p></article>
      <article><span>02</span><h3>Place the drawings in geographic context</h3><p>Georeference each sheet so its coverage can be related to the infrastructure location.</p></article>
      <article><span>03</span><h3>Find the drawing from the field location</h3><p>Use the location to narrow the search, then consult the relevant plan for the construction question.</p></article>
    </div></section>
    <section className="workflow-result"><div><p className="workflow-label">THE OUTCOME</p><h2>300+ sheets findable by location.</h2></div><aside><p className="workflow-label">WHAT THE MAP DOESN’T VERIFY</p><p>A spatial match helps locate a record. It doesn’t establish that an older plan reflects current field conditions or survey-grade positions.</p></aside></section>
    <nav className="workflow-next" aria-label="Continue exploring"><a href="/resume/">Back to résumé</a><a href="/workflows/">Work Library</a></nav>
  </main>;
}
