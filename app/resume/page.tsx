import HomeMark from "../home-mark";
import EmailCopy from "../email-copy";
import type { Metadata } from "next";
import PreviewLink from "./preview-link";
import "./resume-refinement.css";

export const metadata: Metadata = {
  title: "Résumé | Yaneth Castillo, GISP",
  description: "Experience, technical capabilities, education, and credentials for GIS Analyst Yaneth Castillo, GISP.",
};

const roles = [
  {
    dates: "FEB 2024—PRESENT",
    title: "GIS Analyst",
    company: "LJA Engineering · Dallas, Texas",
    points: [
      "Prepared boundary exhibits and GIS deliverables for Texas Public Utility Commission (PUC) service-area filings. Reconstructed boundaries from deeds and survey calls, resolved a traverse closure error, and reconciled acreage differences before resubmittal.",
      "Made 133 layers navigable in a public Web GIS viewer by adapting its JSON configuration to group related layers and control legends and visibility across aerial and street basemaps.",
      "Reduced manual reprojection and schema cleanup by building an ArcGIS Pro tool that converts utility DWG drawings into standardized geodatabase feature datasets across three coordinate systems.",
      "Built a Python workflow that backs up the configurations of two live municipal web maps and applies only updates that match the reviewed preview.",
      "Built a searchable footprint layer from 300+ scanned utility plan sheets georeferenced by the team, so field crews could find the relevant drawings by location.",
    ],
  },
  {
    dates: "OCT 2022—JAN 2024",
    title: "GIS Analyst",
    company: "Landpoint · Fort Worth, Texas",
    points: [
      "Built FME Workbench workflows that converted utility datasets to target schemas and checked geometry and attributes before loading the data.",
      "Made utility data conversions repeatable for other analysts by turning stakeholder requirements into specifications and documenting the validation and handoff steps.",
    ],
  },
  {
    dates: "MAR—SEP 2022",
    title: "GIS Analyst Intern",
    company: "Halff · Richardson, Texas",
    points: [
      "Turned LiDAR and terrain data into layers used in published web maps and prepared spatial datasets for machine-learning model training.",
      "Collected LiDAR and survey rod measurements and helped establish and locate control points during a two-week field assignment with a survey crew.",
    ],
  },
  {
    dates: "JAN—APR 2022",
    title: "Geosciences Intern",
    company: "Fort Hays State University · Hays, Kansas",
    points: [
      "Estimated landfill capacity from field GPS measurements using ArcGIS volumetric modeling. Also supported research on salt dissolution, subsidence, and seismic reflection.",
    ],
  },
];

const capabilities = [
  ["Web GIS & Enterprise Publishing", "ArcGIS Online, ArcGIS Enterprise, Experience Builder, Dashboards, Survey123, StoryMaps, hosted feature layers, vector tiles, Arcade, role-based sharing and permissions"],
  ["Spatial Analysis & Cartography", "ArcGIS Pro, enterprise geodatabases, legal descriptions and metes-and-bounds, LiDAR and terrain modeling, remote sensing, cartographic design"],
  ["Automation, ETL & Configuration", "Python (ArcPy), FME Workbench, JSON configuration, SQL, AutoCAD (DWG/DXF), Azure Blob Storage, Sanity CMS, technical documentation"],
  ["Frontend & Cloud Integration", "React, TypeScript, CSS, SVG, AWS Lambda, Amazon API Gateway, Amazon SES, component prototyping and UI architecture"],
];

function ScaleDivider() {
  return <div aria-hidden="true" style={{padding:"1rem 6vw"}}>
    <svg width="100%" height="30" viewBox="0 0 400 30" preserveAspectRatio="xMinYMid meet" style={{display:"block",maxWidth:680}} fill="none" stroke="currentColor">
      <rect x="1" y="18" width="40" height="5" fill="currentColor"/><rect x="41" y="18" width="40" height="5"/><rect x="81" y="18" width="40" height="5" fill="currentColor"/><rect x="121" y="18" width="40" height="5"/>
      <path d="M1 14v9m40-7v7m40-9v9m40-7v7m40-9v9"/><path d="M161 20.5H400" opacity=".25"/>
      <g fill="currentColor" stroke="none" fontFamily="monospace" fontSize="9"><text x="1" y="11">0</text><text x="78" y="11">1</text><text x="155" y="11">2 MI</text></g>
    </svg>
  </div>;
}

function emphasize(text: string, phrase: string) {
  const index = text.indexOf(phrase);
  if (index === -1) return text;
  return <>{text.slice(0,index)}<span className="resume-preview-emphasis">{phrase}</span>{text.slice(index+phrase.length)}</>;
}

export default function ResumePage() {
  return (
    <main className="resume-page">
      <nav className="library-nav resume-nav">
        <HomeMark/>
        <div><a href="/">Home</a><a href="/#work">Selected Work</a><a href="/workflows">Library</a><a href="/#about">About</a><a href="/resume" aria-current="page">Résumé</a><a href="/#contact">Contact</a></div>
      </nav>

      <header className="resume-hero">
        <p>RÉSUMÉ · YANETH CASTILLO, GISP</p>
        <h1>The chronology<br/>behind the work.</h1>
        <div className="resume-hero-bottom">
          <p>GIS Analyst turning complex spatial data and legal records into reliable tools people actually use.</p>
          <div className="resume-downloads">
            <a href="/resume/Yaneth-Castillo-GISP-Resume.pdf?v=enterprise-lab" download>Export PDF</a>
            <a href="/resume/Yaneth-Castillo-GISP-Resume.docx?v=enterprise-lab" download>Export DOCX</a>
          </div>
        </div>
      </header>

      <section className="resume-summary">
        <p>PROFILE</p>
        <div>
          <h2>I make complex spatial systems legible—and dependable.</h2>
          <p>I started in geoscience and spatial production, then moved into legal-description research, cartographic design, and configuration-driven Web GIS. Today I focus on what keeps published maps reliable: automated workflows, schema validation, and documentation that helps the next person maintain the system.</p>
        </div>
      </section>

      <ScaleDivider/>
      <section className="resume-experience">
        <div className="resume-section-head"><p>EXPERIENCE</p><h2>Work in layers.</h2></div>
        <div className="resume-role-list">
          {roles.map((role, i) => <article className="resume-role" key={role.dates}>
            <div><span>{String(i + 1).padStart(2, "0")}</span><time>{i === 0 && <span aria-hidden="true" className="resume-current-station"/>}{role.dates}</time></div>
            <div><h3>{role.title}</h3><p className="resume-company">{role.company}</p><ul>{role.points.map((point,j) => <li key={point}>{i===0&&j===1?<PreviewLink href="/case-studies/custom-web-gis/" title="Turning 133 layers into one navigable system" tag="Web GIS & configuration" summary="Organized related layers across aerial and street basemaps." image="/case-study/dcol/dcol-overview-sanitized.webp">{emphasize(point,"133 layers navigable in a public Web GIS viewer")}</PreviewLink>:i===0&&j===3?<PreviewLink href="/case-studies/municipal-web-gis-automation/" title="Automating Municipal Web GIS for Long-Term Maintainability" tag="Python · Municipal Web GIS" summary="Backed up configurations and reviewed changes before applying them." image="/work-library/municipal-automation.svg">{emphasize(point,"Python workflow that backs up the configurations of two live municipal web maps")}</PreviewLink>:i===0&&j===4?<PreviewLink href="/case-studies/utility-plan-index/" title="Finding utility plans by location" tag="GIS · Utility records" summary="Made 300+ scanned drawings discoverable from an infrastructure location." diagram="Field location → Sheet coverage → Plan drawing">{emphasize(point,"300+ scanned utility plan sheets")}</PreviewLink>:point}</li>)}</ul></div>
          </article>)}
        </div>
      </section>

      <ScaleDivider/>
      <section className="resume-capabilities">
        <div><p>TECHNICAL CAPABILITIES</p><h2>The tools are part of the story.</h2></div>
        <div className="resume-capability-list">
          {capabilities.map(([title, body], i) => <article key={title}><span>{String(i + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{body}</p></article>)}
        </div>
      </section>

      <section className="resume-experience">
        <div className="resume-section-head"><p>INDEPENDENT PROJECTS</p><h2>Beyond the day job.</h2></div>
        <div className="resume-role-list"><article className="resume-role"><div/><div><h3><PreviewLink href="#feedback-architecture" title="Serverless feedback backend" tag="AWS · Node.js" summary="A serverless route for validating feedback and integrating email." diagram="API Gateway → Lambda → Amazon SES">Serverless feedback backend</PreviewLink></h3><p style={{marginTop:"1rem"}}>Built and tested a Node.js feedback backend using Amazon API Gateway for routing, AWS Lambda for validation and CORS handling, and Amazon SES for email integration.</p>
          <p id="feedback-architecture" className="resume-project-detail"><strong>Architecture:</strong> API Gateway routes the request to the Node.js Lambda handler, which validates the payload and handles CORS. Amazon SES handles the email integration.</p>
          </div></article>
          <article className="resume-role"><div/><div><h3><PreviewLink href="#enterprise-architecture" title="ArcGIS Enterprise installation and configuration" tag="Enterprise GIS · Virtual lab" summary="Federated Portal and ArcGIS Server and configured a hosting server." diagram="Web Adaptor → Portal ↔ ArcGIS Server ↔ Data Store">ArcGIS Enterprise installation and configuration</PreviewLink></h3><p style={{marginTop:"1rem"}}>Built a virtual ArcGIS Enterprise lab by installing and configuring Portal for ArcGIS, ArcGIS Server, ArcGIS Data Store, and ArcGIS Web Adaptor. Federated ArcGIS Server with Portal and configured it as the hosting server.</p><p id="enterprise-architecture" className="resume-project-detail"><strong>Architecture:</strong> ArcGIS Web Adaptor provides web access. Portal manages sharing and content, the federated ArcGIS Server acts as the hosting server, and ArcGIS Data Store supports hosted data.</p></div></article>
          <article className="resume-role"><div/><div><h3>CAD-to-GIS knowledge exchange</h3><p style={{marginTop:"1rem"}}>Provided a county GIS team with my DWG-to-GIS automation script as a technical reference for adapting their own CAD conversion workflow.</p></div></article>
        </div>
      </section>

      <section className="resume-education">
        <p>EDUCATION &amp; CREDENTIALS</p>
        <div><h2>Bachelor of Science in Geosciences</h2><p>Minor in Geography · Fort Hays State University</p></div>
        <div><h2>GIS Professional<br/> (GISP)</h2><p>GIS Certification Institute · August 2026</p></div>
        <div><h2>Leadership Studies Certificate</h2><p>Fort Hays State University</p></div>
        <aside><b>Languages</b><span>Spanish — fluent/bilingual</span><span>French — proficient</span></aside>
      </section>

      <footer className="library-footer resume-footer">
        <p>Save or share my résumé.</p>
        <svg viewBox="0 0 32 104" aria-hidden="true" fill="none" stroke="currentColor" style={{display:"block",width:"2rem",height:"clamp(4.5rem,8vw,7rem)",margin:".75rem 0"}}>
          <path d="M16 1v71" strokeWidth="2" strokeDasharray="5 5"/>
          <path d="M16 73v26m-9-9 9 10 9-10" strokeWidth="2" strokeLinejoin="round"/>
        </svg>
        <a href="/resume/Yaneth-Castillo-GISP-Resume.pdf?v=enterprise-lab" download>Export PDF</a>
        <a href="/resume/Yaneth-Castillo-GISP-Resume.docx?v=enterprise-lab" download>Export DOCX</a>
        <div className="resume-footer-contact" style={{flexDirection:"column",alignItems:"flex-start",gap:".65rem"}}>
          <h2 style={{fontSize:"1rem",margin:0,textTransform:"none"}}>Get in touch</h2>
          <EmailCopy showRoute={false}/>
          <span>Yaneth Castillo, GISP</span>
          <span>© 2026</span>
          <span style={{fontFamily:"monospace",fontSize:".8rem"}}>Dallas · 32.7767° N, 96.7970° W</span>
          <span style={{fontFamily:"monospace",fontSize:".8rem",border:"1px solid currentColor",borderRadius:3,padding:"3px 6px"}}>Texas North Central · EPSG:2276 · NAD83</span>
        </div>
      </footer>
    </main>
  );
}
