import HomeMark from "../../home-mark";
import type {Metadata} from "next";

const footprintExcerpt = `import arcpy

def sheet_footprint(world_lines, width, height, spatial_ref):
    # World-file order: A, D, B, E, C, F.
    a, d, b, e, c, f = map(float, world_lines)
    # The transform starts at the first pixel's center;
    # half-pixel offsets trace the outer sheet boundary.
    corners = [(-.5, -.5), (width-.5, -.5),
               (width-.5, height-.5), (-.5, height-.5)]
    ring = [
        arcpy.Point(a*col + b*row + c, d*col + e*row + f)
        for col, row in corners
    ]
    return arcpy.Polygon(arcpy.Array(ring + ring[:1]), spatial_ref)
`;

export const metadata:Metadata={
  title:"Finding utility plans by location | Yaneth Castillo, GISP",
  description:"How georeferencing 300+ scanned utility plan sheets made them findable by infrastructure location."
};

export default function UtilityPlanIndex(){
  return <main className="workflow-article">
    <nav className="library-nav"><HomeMark/><div><a href="/workflows/">Work Library</a><a href="/resume/">Résumé</a></div></nav>
    <div className="webgis-case">
      <header className="webgis-hero">
        <div><p>CASE STUDY 10 · UTILITY RECORDS</p><h1>Finding utility plans by location.</h1></div>
        <aside><p>How can a field crew start with a location instead of a drawing number?</p><div><span>ArcGIS Pro</span><span>ArcPy</span><span>Georeferencing</span><span>391 footprints</span></div></aside>
      </header>
      <figure className="webgis-proof webgis-proof-hero" style={{contentVisibility:"visible"}}>
        <img src="/case-study/utility-record-coverage-redacted.webp" alt="Aerial map with overlapping water, stormwater, and sanitary record-drawing footprints." width={2048} height={1142} fetchPriority="high" style={{maxHeight:"none"}}/>
        <figcaption><p>Record-drawing coverage in the viewer. Street labels are off and the municipality name is masked.</p></figcaption>
      </figure>
    </div>
    <section className="workflow-intro"><p className="workflow-label">THE PROBLEM</p><div><p className="workflow-deck">The hard part wasn’t showing a PDF in a popup. It was figuring out where hundreds of scanned utility drawings belonged, then building a reliable way to turn each placed sheet into a searchable map footprint.</p><p>Our team georeferenced the scanned sheets and digitized utility features. My individual contribution was figuring out how to turn the already-georeferenced sheets into a selectable web map layer. I used ArcPy to build footprints from the sheets’ actual placement so field crews could find the source drawings by location instead of drawing number.</p></div></section>
    <section className="workflow-process utility-process"><p className="workflow-label">THE WORKFLOW · LOCATE, BOX, VERIFY</p><div>
      <article><span>01</span><h3>Locate and place the sheets</h3><p>Our team matched scanned pages to their source drawings and geographic context, georeferenced the sheets in ArcGIS Pro, and digitized utility features. That placement tells the script where each sheet belongs; the script doesn’t infer location from a filename.</p></article>
      <article><span>02</span><h3>Script the coverage boxes</h3><p>Read each raster’s dimensions and affine transform from its world file. Transform all four image corners into map coordinates and write a footprint polygon, preserving the sheet’s rotation or skew instead of using a north-aligned extent.</p></article>
      <article><span>03</span><h3>Handle exceptions and check the output</h3><p>The main batch produced 391 footprints and skipped three sheets without georeferencing. For a separate water drawing set, I used transform coefficients from auxiliary metadata where available and converted valid raster pixels to polygons for composite rasters. I visually checked those results and reviewed candidate PDF matches before relying on them.</p></article>
    </div></section>
    <section className="workflow-evidence utility-lookup">
      <div><p className="workflow-label">THE LOOKUP</p><h2>Start with the place.</h2><p>Each footprint is a georeferenced polygon computed from the placed raster’s real-world coordinates. The web map draws that geometry as a selectable feature, not a scan pasted onto the basemap. It shows the sheet’s coverage, not the location of the utility itself.</p><p>Selecting a footprint shows the drawing and page reference. Authorized staff can follow the record link to the complete original PDF stored on the company’s file network. This public portfolio shows the lookup without exposing that internal link.</p></div>
      <figure style={{margin:0}}><img src="/case-study/utility-record-lookup-redacted.webp" alt="Map with a selected drawing footprint and a popup listing a record drawing and its PDF page." width={2048} height={1140} loading="lazy" style={{display:"block",width:"100%",height:"auto",borderRadius:"8px"}}/><figcaption style={{marginTop:"1rem"}}>Record lookup in the viewer. The original filename and record ID are masked.</figcaption></figure>
    </section>
    <section className="workflow-evidence utility-geometry">
      <div><p className="workflow-label">ARCPY · FOOTPRINT GEOMETRY</p><h2>From raster corners to map geometry.</h2><p>The batch reads each sheet’s world-file transform and pixel dimensions. Transforming all four corners preserves rotation and skew that a north-aligned bounding box would lose.</p><p>This public-safe reconstruction illustrates the geometry step. It omits production paths and client data.</p></div>
      <figure className="utility-code"><figcaption>Python · Affine footprint calculation</figcaption><pre tabIndex={0}><code>{footprintExcerpt}</code></pre></figure>
    </section>
    <section className="workflow-result utility-outcome"><div><p className="workflow-label">THE OUTCOME</p><h2>From a point on the map to the right plan.</h2><p><strong>391 sheet footprints</strong> in the main batch gave field crews a way to start with the work location and find the drawing and page they needed.</p></div><aside><p className="workflow-label">WHAT THE MAP DOESN’T VERIFY</p><p>A footprint helps locate the source drawing. It shows sheet coverage, not the precise position of a utility or whether the drawing reflects current field conditions.</p></aside></section>
    <nav className="workflow-next" aria-label="Continue exploring"><a href="/resume/">Back to résumé</a><a href="/workflows/">Work Library</a></nav>
  </main>;
}
