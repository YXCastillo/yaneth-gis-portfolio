import HomeMark from "../../home-mark";
import type {Metadata} from "next";
import EmailCopy from "../../email-copy";
export const metadata:Metadata={title:"Municipal Web GIS Automation | Yaneth Castillo, GISP",description:"An anonymized case study of controlled configuration changes across municipal ArcGIS web maps."};
const steps=[["Inventory","Retrieve existing web map definitions through the ArcGIS REST API and inspect layer and table configurations."],["Backup","Preserve original definitions before preparing edits."],["Propose","Generate candidate changes to pop-up settings and field presentation."],["Preview and Review","Run in preview-only mode without writing to either map. Inspect the preview report and proposed JSON before authorizing changes."],["Apply","Require the reviewed preview hash before applying the approved changes."],["Validate","Re-read each saved configuration and verify the expected pop-up and field settings in the internal and public-facing maps."]];
export default function CaseStudy(){return <main className="webgis-case municipal-auto"><nav className="library-nav webgis-nav"><HomeMark/><div><a href="/">Home</a><a href="/workflows">Work Library</a><a href="/#contact">Contact</a></div></nav>
<header className="webgis-hero"><div><p>CASE STUDY 09 · MUNICIPAL WEB GIS</p><h1>Automating Municipal Web GIS for Long-Term Maintainability</h1></div><aside><p>Controlled configuration management across internal and public-facing ArcGIS web maps.</p><div><span>Python</span><span>ArcGIS REST API</span><span>JSON</span><span>QA/QC</span></div></aside></header>
<section className="webgis-proof webgis-proof-hero"><img src="/work-library/municipal-automation.svg" alt="Illustrative diagram of separate internal and public web maps passing through a controlled review workflow"/><p>Illustrative diagram. Client identity, geography and configuration details have been withheld.</p></section>
<section className="webgis-brief"><div><p>THE PROBLEM</p><h2>Two audiences.<br/>One repeatable process.</h2></div><div><p>Internal staff and public users need different information. Updating numerous layer configurations by hand introduces opportunities for inconsistent pop-ups, unnecessary fields and accidental changes. I wanted a repeatable way to inspect and modify existing web maps without rebuilding them.</p></div></section>
<section className="webgis-flow"><div><p>THE IMPLEMENTATION</p><h2>Preview first.<br/>Apply deliberately.</h2></div><ol>{steps.map(([t,d],i)=><li key={t}><span>{String(i+1).padStart(2,"0")}</span><b>{t}</b><p>{d}</p></li>)}</ol></section>
<section className="webgis-inherited"><p>THE TECHNICAL DECISIONS</p><h2>Automation requires safeguards.</h2><div><article><span>01</span><h3>Configuration, not data editing</h3><p>Focus on web map presentation and preserve underlying feature data.</p></article><article><span>02</span><h3>Review before write</h3><p>Separate preview and apply modes. Use a preview hash to tie implementation to the reviewed proposal.</p></article><article><span>03</span><h3>Audience boundaries</h3><p>Check the public and internal configurations independently. Presentation settings do not replace service-level access controls.</p></article></div></section>
<section className="webgis-brief"><div><p>ILLUSTRATIVE EXAMPLE</p><h2>A small configuration change.</h2></div><div><p>Turning off a pop-up changes what readers see when they click the map. Hiding a field removes it from the pop-up, but does not restrict access to the underlying data.</p>{[true,false].map(enabled=><div key={String(enabled)}><h3>{enabled?"Before":"After"}</h3><pre style={{overflowX:"auto",whiteSpace:"pre-wrap"}}>{JSON.stringify({id:"example-layer",popupEnabled:enabled,popupInfo:{fieldInfos:[{fieldName:"EXAMPLE_FIELD",visible:enabled}]}},null,2)}</pre></div>)}</div></section>
<section className="automation-examples">
<h2>What the script does</h2>

{[
{title:"Inventory the map",explanation:"Start with the map definition: it lists the layers drawn on the map and any standalone tables. The second argument to get() is a fallback, so a map with no tables counts as zero instead of causing an error. This gives you a baseline before you edit anything.",code:`layers = demo_map.get("operationalLayers", [])
tables = demo_map.get("tables", [])
inventory = {"layers": len(layers), "tables": len(tables)}`,before:"Demo map",after:"3 layers · 1 table"},
{title:"Preview a presentation change",explanation:"Make a deep copy so that editing a layer in the draft cannot also change the original. Here, setting popupEnabled to False turns off the first layer’s pop-up in the draft. Nothing is saved to the live map at this step.",code:`from copy import deepcopy

draft = deepcopy(demo_map)
layer = draft["operationalLayers"][0]
layer["popupEnabled"] = False
# Review the draft; leave the source unchanged.`,before:"Pop-up enabled",after:"Pop-up off in draft"},
{title:"Verify the reviewed draft",explanation:"Think of a hash as a fingerprint for the draft you reviewed. Sorting the keys keeps a different key order from changing that fingerprint. Compare the new fingerprint with the one recorded at review time. If they differ, stop and review the draft again before saving.",code:`from hashlib import sha256
from json import dumps

payload = dumps(draft, sort_keys=True).encode()
if sha256(payload).hexdigest() != reviewed_hash:
    raise ValueError("Preview changed; review again")`,before:"Reviewed preview hash",after:"Match: proceed · mismatch: stop"}
].map(({title,explanation,code,before,after})=><article key={title}><h3>{title}</h3><p>{explanation}</p><figure aria-label={before+" to "+after}><span>{before}</span><b aria-hidden="true">→</b><span>{after}</span></figure><pre><code>{code}</code></pre></article>)}
</section>
<section className="webgis-outcome"><p>THE OUTCOME</p><h2>A reviewed, repeatable workflow for maintaining live web maps.</h2><p>I used AI to save time drafting the Python and turn a one-off cleanup into a process I could repeat across two web maps with dozens of layers and different audiences. The manual alternative was to open layers one at a time, check their pop-ups and fields, and apply just the intended changes. Even a simple visibility check could mean toggling several other layers off and back on, then making sure those temporary settings weren’t saved.</p><p>I defined the rules for each audience, reviewed the proposed JSON, applied the approved changes, and validated both maps. The hash check kept the apply step tied to the reviewed proposal, and the backup preserved the original configuration in case I needed to reverse a change.</p></section>
<nav className="workflow-next"><a href="/workflows">← Work Library</a><a href="/case-studies/custom-web-gis">Custom Web GIS →</a></nav><footer className="library-footer"><p>Have a spatial question<br/>worth following?</p><EmailCopy/><div><span>Yaneth Castillo, GISP</span><span>© 2026</span></div></footer></main>}
