"use client";
import {useState} from "react";
import {workflows} from "./workflow-data";
import "./card-contrast.css";

const caseStudies=[
  {slug:"/case-studies/utility-plan-index",number:"10",lens:"Utility Records",title:"Finding utility plans by location",question:"How can a field crew start with a location instead of a drawing number?",tools:["Georeferencing","Record drawings","Spatial indexing"],tone:"teal"},
  {slug:"/case-studies/municipal-web-gis-automation",number:"09",lens:"Municipal Web GIS",title:"Automating Municipal Web GIS for Long-Term Maintainability",question:"How do you update live web maps without losing track of what changed?",tools:["Python","ArcGIS REST API","JSON"],tone:"teal"},
  {slug:"/case-studies/custom-web-gis",number:"05",lens:"Custom Web GIS",title:"Turning 133 layers into one navigable system",question:"How do you preserve a complex planning dataset while making it usable for a public audience?",tools:["JSON","Sanity","Layer architecture"],tone:"sand"},
  {slug:"/case-studies/municipal-cartography",number:"07",lens:"Municipal Cartography",title:"Making municipal complexity legible",question:"How do you hold overlapping jurisdictions, infrastructure, imagery, and local context in one readable exhibit?",tools:["ArcGIS Pro","Symbology","Visual hierarchy"],tone:"teal"}
];
const creative=[{slug:"/case-studies/svg-symbology",number:"08",lens:"Creative Technology",title:"Building custom SVG symbology for GIS",question:"How do you design GIS symbols that stay legible at map scale?",tools:["SVG","ArcGIS","Vector design"],tone:"plum"},{slug:"/case-studies/portfolio",number:"06",lens:"Creative Technology",title:"Designing a portfolio that behaves like a map",question:"How can a portfolio show spatial thinking before you even open a project?",tools:["React","TypeScript","CSS + SVG"],tone:"ink"}];

const previews:Record<string,string>={
  "/case-studies/utility-plan-index":"/work-library/utility-plan-index.svg",
  "/case-studies/svg-symbology":"/work-library/svg-symbology-rich.webp",
  "/case-studies/municipal-web-gis-automation":"/work-library/municipal-automation.svg",
  "site-feasibility":"/work-library/site-feasibility-rich.webp",
  "corridor-impact":"/parcel-transportation.webp",
  "ordinances-to-gis":"/parcel-municipality.webp",
  "public-facing-web-gis":"/work-library/public-web-gis-rich.webp",
  "/case-studies/custom-web-gis":"/case-study/dcol/dcol-overview-sanitized.png",
  "/case-studies/portfolio":"/case-study/debug-collage/hero-ripple.png",
  "/case-studies/municipal-cartography":"/case-study/municipal-cartography/portfolio-cover.webp"
};

export default function LibraryGrid(){
  const [filter,setFilter]=useState("All");
  const items=[...workflows.map(w=>({...w,href:`/workflows/${w.slug}`,category:"Workflows"})),...caseStudies.map(w=>({...w,href:w.slug,category:"Case Studies"})),...creative.map(w=>({...w,href:w.slug,category:"Creative Technology"}))].sort((a,b)=>Number(a.number)-Number(b.number));
  const visible=filter==="All"?items:items.filter(item=>item.category===filter);
  return <>
    <div className="library-filter" aria-label="Filter work library">{["All","Workflows","Case Studies","Creative Technology"].map(label=><button className={filter===label?"is-active":""} onClick={()=>setFilter(label)} key={label}>{label}<span>{label==="All"?items.length:items.filter(x=>x.category===label).length}</span></button>)}</div>
    <section className="library-grid" aria-live="polite">{visible.map(w=><a className={`library-card ${w.tone}`} href={w.href} data-slug={w.slug} key={w.href}><img className="library-card-preview" src={previews[w.slug]} alt="" loading="lazy" decoding="async"/><div className="library-card-shade"/><div className="library-card-copy"><span>{w.number} · {w.lens}</span><h2>{w.title}</h2><p>{w.question}</p><div className="library-card-tools">{w.tools.slice(0,3).map(t=><i key={t}>{t}</i>)}</div><b>{w.category==="Workflows"?"Read workflow":"Read case study"} ↗</b></div></a>)}</section>
  </>
}
