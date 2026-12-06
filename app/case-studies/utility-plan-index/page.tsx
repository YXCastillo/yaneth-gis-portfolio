import type {Metadata} from "next";

export const metadata:Metadata={
  title:"Finding utility plans by location | Yaneth Castillo, GISP",
  description:"How georeferencing 300+ scanned utility plan sheets made them findable by infrastructure location."
};

export default function UtilityPlanIndex(){
  return <main className="workflow-article">
    <nav className="library-nav"><a className="mark" href="/">YC<span>°</span></a><div><a href="/workflows/">Work Library</a><a href="/resume/">Résumé</a></div></nav>
    <header className="workflow-hero"><div><p>CASE STUDY · UTILITY RECORDS</p><h1>Finding utility plans by location.</h1><p className="workflow-question">How can a field crew start with a location instead of a drawing number?</p></div><div className="workflow-abstract" aria-hidden="true"><i/><i/><i/><b/><span/></div></header>
    <section className="workflow-intro"><p className="workflow-label">THE PROBLEM</p><div><p className="workflow-deck">The hard part wasn’t showing a PDF in a popup. It was figuring out where hundreds of scanned utility drawings belonged, then building a reliable way to turn each placed sheet into a searchable map footprint.</p><p>I located and georeferenced the drawings, then used a batch ArcPy script to build the coverage boxes from the sheets’ actual placement. The result was an index that field crews could search by location instead of drawing number.</p></div></section>
    <section className="workflow-process"><p className="workflow-label">THE WORKFLOW · LOCATE, BOX, VERIFY</p><div>
      <article><span>01</span><h3>Locate and place the sheets</h3><p>Match scanned pages to their source drawings and geographic context, then georeference them in ArcGIS Pro. That placement tells the script where each sheet belongs; the script doesn’t infer location from a filename.</p></article>
      <article><span>02</span><h3>Script the coverage boxes</h3><p>Read each raster’s dimensions and affine transform from its world file. Transform all four image corners into map coordinates and write a footprint polygon, preserving the sheet’s rotation or skew instead of using a north-aligned extent.</p></article>
      <article><span>03</span><h3>Handle exceptions and check the output</h3><p>The main batch produced 391 footprints and skipped three sheets without georeferencing. For a separate water drawing set, I used transform coefficients from auxiliary metadata where available and converted valid raster pixels to polygons for composite rasters. I visually checked those results and reviewed candidate PDF matches before relying on them.</p></article>
    </div></section>
    <section className="workflow-related" aria-labelledby="coverage-heading">
      <div><p className="workflow-label">RECORD DRAWING FOOTPRINTS</p><h2 id="coverage-heading">See which sheets cover the site.</h2><p>Each footprint shows the area covered by a drawing, not the position of the utility itself. Where footprints overlap, crews can check which records are relevant to the work area.</p></div>
      <figure style={{margin:0,alignSelf:"center"}}>
        <img src="/case-study/utility-record-coverage-redacted.webp" alt="Aerial map with overlapping water, stormwater, and sanitary record-drawing footprints." width={1440} height={803} loading="lazy" style={{display:"block",width:"100%",height:"auto",borderRadius:"8px"}}/>
        <figcaption style={{marginTop:"1rem"}}>Record-drawing coverage in the viewer. Street labels are off and the municipality name is masked.</figcaption>
      </figure>
    </section>
    <section className="workflow-evidence"><div><p className="workflow-label">THE LOOKUP</p><h2>Start with the place.</h2><p>Select a footprint to see which record drawing and PDF page cover that location.</p></div><figure style={{margin:0}}><img src="/case-study/utility-record-lookup-redacted.webp" alt="Map with a selected drawing footprint and a popup listing a record drawing and its PDF page." width={1440} height={802} style={{display:"block",width:"100%",height:"auto",borderRadius:"8px"}}/><figcaption style={{marginTop:"1rem"}}>Record lookup in the viewer. The original filename and record ID are masked.</figcaption></figure></section>
    <section className="workflow-result"><div><p className="workflow-label">THE OUTCOME</p><h2>391 footprints in the main batch.</h2></div><aside><p className="workflow-label">WHAT THE MAP DOESN’T VERIFY</p><p>A footprint helps locate the source drawing. It shows sheet coverage, not the precise position of a utility or whether the drawing reflects current field conditions.</p></aside></section>
    <nav className="workflow-next" aria-label="Continue exploring"><a href="/resume/">Back to résumé</a><a href="/workflows/">Work Library</a></nav>
  </main>;
}
