 "use client";
import { useState } from "react";
import { Box, ChevronDown, CircleHelp, Download, Eye, FileBox, FolderOpen, Grid3X3, Layers3, Move3D, RotateCcw, Ruler, Settings2, Sparkles, Upload, WandSparkles } from "lucide-react";
import Viewer from "./Viewer";

type ModelInfo = { name: string; size: string; source: string };
export default function Workspace() {
  const [fileUrl, setFileUrl] = useState<string | null>(null);
  const [model, setModel] = useState<ModelInfo>({ name: "No model loaded", size: "—", source: "Waiting for STL" });
  const [prompt, setPrompt] = useState("A minimal cylindrical planter with a drainage hole");
  const [mode, setMode] = useState<"CAD" | "Organic">("CAD");
  const [unit, setUnit] = useState("mm");
  const [wire, setWire] = useState(false);
  const [notice, setNotice] = useState("Import an STL to begin inspecting your model.");
  function onFile(file?: File) {
    if (!file) return;
    if (!file.name.toLowerCase().endsWith(".stl")) { setNotice("Please choose an .stl file."); return; }
    if (fileUrl) URL.revokeObjectURL(fileUrl);
    setFileUrl(URL.createObjectURL(file));
    setModel({ name: file.name, size: `${(file.size / 1024).toFixed(1)} KB`, source: "Local STL · loaded" });
    setNotice("STL loaded locally. Rotate, inspect and export your model.");
  }
  function exportModel() {
    if (!fileUrl) { setNotice("Load an STL file before exporting."); return; }
    const a = document.createElement("a"); a.href = fileUrl; a.download = model.name || "protofy-model.stl"; a.click();
  }
  return <main className="app-shell">
    <header className="topbar">
      <div className="brand"><div className="brand-mark"><Box size={19}/></div><span>protofy<span className="brand-dot">.</span></span><span className="beta">WORKSPACE / BETA</span></div>
      <div className="top-center"><span className="crumb">Projects</span><span className="slash">/</span><strong>Untitled project</strong><ChevronDown size={14}/><span className="saved">● Local session</span></div>
      <div className="top-actions"><button className="icon-btn" title="Help"><CircleHelp size={17}/></button><button className="icon-btn" title="Settings"><Settings2 size={17}/></button><button className="export-btn" onClick={exportModel}><Download size={15}/> Export STL</button></div>
    </header>
    <div className="workspace">
      <aside className="left-panel">
        <div className="panel-heading"><span>CREATE</span><button className="tiny-icon"><FolderOpen size={15}/></button></div>
        <div className="mode-switch"><button className={mode==="CAD"?"active":""} onClick={()=>setMode("CAD")}><Ruler size={14}/> Parametric CAD</button><button className={mode==="Organic"?"active":""} onClick={()=>setMode("Organic")}><WandSparkles size={14}/> Organic</button></div>
        <div className="section-label">DESIGN PROMPT</div>
        <textarea className="prompt" value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="Describe the object you want to create..."/>
        <div className="prompt-foot"><span>Be specific about dimensions</span><span>{prompt.length}/500</span></div>
        <button className="generate" onClick={()=>setNotice(mode==="CAD"?"Prompt captured. CAD generation endpoint is the next integration milestone.":"Prompt captured. Connect an organic mesh provider to generate this model.")}><Sparkles size={15}/> Generate 3D model <span className="soon">ENGINE SETUP</span></button>
        <div className="divider"/>
        <div className="section-label">MODEL PARAMETERS</div>
        <div className="field-row"><label>Units</label><select value={unit} onChange={e=>setUnit(e.target.value)}><option>mm</option><option>cm</option><option>in</option></select></div>
        <div className="field-row"><label>Generation engine</label><span className="field-value">{mode==="CAD"?"CadQuery":"AI Mesh Provider"}</span></div>
        <div className="field-row"><label>Quality preset</label><select defaultValue="Standard"><option>Draft</option><option>Standard</option><option>High detail</option></select></div>
        <div className="divider"/>
        <div className="section-label">MODEL FILE</div>
        <label className="upload-zone"><Upload size={18}/><strong>Import STL file</strong><span>Drag a file here or browse</span><small>STL · Local processing</small><input type="file" accept=".stl,model/stl" onChange={e=>onFile(e.target.files?.[0])}/></label>
        <div className="model-card"><div className="file-icon"><FileBox size={17}/></div><div className="file-meta"><strong>{model.name}</strong><span>{model.source}</span></div><span className="file-size">{model.size}</span></div>
        <div className="left-bottom"><span className="status-dot"/> Geometry workspace <span className="version">v0.1.0</span></div>
      </aside>
      <section className="viewport-column">
        <div className="viewport-toolbar"><div className="tool-group"><button className="tool active"><Move3D size={15}/><span>Orbit</span></button><button className="tool" onClick={()=>setNotice("Pan: use right mouse button or trackpad gesture in the viewport.")}><Grid3X3 size={15}/><span>Pan</span></button><button className="tool" onClick={()=>setWire(!wire)}><Layers3 size={15}/><span>{wire?"Solid":"Wireframe"}</span></button></div><div className="tool-group"><button className="tool" onClick={()=>setNotice("Viewport reset requested. Reload the page to reset camera.")}><RotateCcw size={15}/></button><button className="tool"><Eye size={15}/></button></div></div>
        <div className="viewport"><div className="viewport-label"><span className="live-dot"/> 3D VIEWPORT <span className="viewport-sep">/</span> PERSPECTIVE</div><Viewer fileUrl={fileUrl} wireframe={wire}/><div className="axis"><span className="axis-x">X</span><span className="axis-y">Y</span><span className="axis-z">Z</span></div><div className="viewport-hint">Drag to orbit · Scroll to zoom · Right-drag to pan</div><div className="viewport-coords">X 0.00 &nbsp; Y 0.00 &nbsp; Z 0.00 <span>UNIT: {unit.toUpperCase()}</span></div></div>
        <div className="bottom-console"><div className="console-head"><div><span className="console-pulse"/> ACTIVITY</div><span>SESSION LOG</span></div><div className="console-message"><span className="console-time">12:00:01</span><span>{notice}</span></div></div>
      </section>
      <aside className="right-panel">
        <div className="right-tabs"><button className="selected">INSPECT</button><button>HISTORY</button></div>
        <div className="inspect-title">Model inspector <span className="muted-pill">STL</span></div>
        <div className="preview-placeholder"><div className="preview-cube"><Box size={38} strokeWidth={1}/></div><span>{fileUrl?"MODEL LOADED":"NO GEOMETRY"}</span><small>{fileUrl?"Inspect your imported mesh in the viewport":"Your model preview will appear here"}</small></div>
        <div className="section-label">GEOMETRY</div>
        <div className="stat-grid"><div className="stat"><span>File size</span><strong>{model.size}</strong></div><div className="stat"><span>Format</span><strong>{fileUrl?"STL":"—"}</strong></div><div className="stat"><span>Triangles</span><strong>—</strong></div><div className="stat"><span>Components</span><strong>—</strong></div></div>
        <div className="divider"/>
        <div className="section-label">PRINTABILITY CHECKS</div>
        <div className="check-row"><span className="check-neutral"/> Watertight mesh <em>Pending</em></div>
        <div className="check-row"><span className="check-neutral"/> Wall thickness <em>Pending</em></div>
        <div className="check-row"><span className="check-neutral"/> Build volume <em>Pending</em></div>
        <div className="check-row"><span className="check-neutral"/> Manifold edges <em>Pending</em></div>
        <div className="validation-note"><Sparkles size={14}/> Automated mesh analysis will be enabled in the geometry service.</div>
        <div className="right-bottom"><button className="secondary-btn" onClick={()=>setNotice("Model analysis service is planned for the next milestone.")}> <Eye size={14}/> Analyze model</button></div>
      </aside>
    </div>
    <footer className="statusbar"><span><span className="status-dot"/> All systems operational</span><span>PROTOFY ENGINE <b>NOT CONNECTED</b></span><span>WEBGL VIEWPORT <b>READY</b></span><span className="footer-right">Made for makers <Sparkles size={12}/></span></footer>
  </main>;
}