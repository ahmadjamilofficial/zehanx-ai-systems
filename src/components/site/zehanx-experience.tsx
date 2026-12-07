/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Activity, Boxes, BrainCircuit, Database, Eye, GitBranch, Layers3, LockKeyhole, Menu, Network, ShieldCheck, Workflow, X } from "lucide-react";
import { CAL_URL, EMAIL, PHONE_DISPLAY, PHONE_TEL_URL, PHONE_SMS_URL, WHATSAPP_DISPLAY, WHATSAPP_URL, X_URL } from "@/lib/site";

export const PLATFORMS = [
  { slug:"meridian", code:"01", name:"Meridian", line:"Decision intelligence, in context.", category:"Decision systems", description:"A unified operational picture that connects fragmented information to the decisions teams need to make.", detail:"Meridian brings approved operational datasets, events, workflows and analytical outputs into one decision workspace. Teams can move from a high-level view into the underlying record, understand how information relates, and coordinate a response with a clear history of what changed and why. Views are configurable around an organisation’s own operating model rather than forcing teams into a generic dashboard.", capabilities:["Cross-system operational picture","Maps, timelines and relationship views","Event and exception management","Decision logs and human review","Role-scoped workspaces"] },
  { slug:"atlas", code:"02", name:"Atlas", line:"The data foundation for everything after.", category:"Data infrastructure", description:"A connected data layer for bringing databases, documents, APIs and business systems into a consistent operating model.", detail:"Atlas is the data foundation: ingestion, validation, transformation, entity modelling, lineage and access controls in one governed workflow. It reduces disconnected spreadsheets and brittle integrations while keeping the origin and quality of each dataset visible. Atlas can power dashboards, internal applications, AI workflows and reporting without replacing systems that already work.", capabilities:["Database and API connectivity","Batch and event-driven pipelines","Schema mapping and validation","Data lineage and quality checks","Governed access and export"] },
  { slug:"sentinel", code:"03", name:"Sentinel", line:"Awareness for places, assets and operations.", category:"Authorised site surveillance", description:"Authorised site surveillance and asset awareness for facilities, equipment and operational environments.", detail:"Sentinel connects approved site telemetry, equipment status, environmental sensors and facility events into a shared operational view. It helps teams understand asset condition, detect equipment exceptions, review site events and coordinate maintenance or safety responses. Deployments are designed around clear authorisation, purpose limitation, retention rules and auditability. Sentinel is not a covert people-tracking or biometric identification product.", capabilities:["Facility and asset telemetry","Equipment health and maintenance events","Environmental and safety alerts","Operator acknowledgement workflows","Access, retention and audit controls"] },
  { slug:"signal", code:"04", name:"Signal", line:"Human insight, with provenance.", category:"Human-intelligence analysis", description:"A human-intelligence analysis workspace for organising authorised reports, interview notes and human-submitted observations.", detail:"Signal structures information supplied through authorised, transparent channels: field reports, interview notes, customer observations and partner submissions. Analysts can record provenance, distinguish fact from interpretation, attach supporting material, track review status and preserve an auditable chain of edits. It supports careful human judgement—not covert collection, personal surveillance, automated suspicion scores or decisions about people without meaningful review.", capabilities:["Structured report intake","Source provenance and confidence notes","Evidence references and review history","Analyst annotations and collaboration","Purpose-based access and retention"] },
  { slug:"axiom", code:"05", name:"Axiom", line:"Agents that work inside real workflows.", category:"Agentic systems", description:"A governed agentic layer for connecting language models, business tools and repeatable operational tasks.", detail:"Axiom turns carefully scoped processes into AI-assisted workflows. Agents can retrieve approved context, prepare structured outputs, call permitted business tools and hand decisions to a person when confidence or policy requires it. Each workflow can include evaluations, approval gates, execution logs, versioned prompts and rollback paths. The emphasis is on dependable assistance and traceable automation—not unchecked autonomy.", capabilities:["Agent and tool orchestration","Human approval checkpoints","Model and workflow evaluations","Execution traces and version history","Private model and API integrations"] },
  { slug:"relay", code:"06", name:"Relay", line:"Data moving with discipline.", category:"Data pipelines", description:"Reliable pipelines that connect the systems an organisation already uses.", detail:"Relay is the integration and pipeline layer for moving information between operational databases, cloud services, business applications and analytical environments. It supports scheduled and event-driven jobs, transformations, retries, validation and observability. The aim is to make data movement predictable, inspectable and maintainable as the number of connected systems grows.", capabilities:["ETL and ELT workflows","API and database integrations","Scheduled and event-driven jobs","Retries, validation and monitoring","Documentation and handover"] },
  { slug:"prism", code:"07", name:"Prism", line:"Make complex information legible.", category:"Data representation", description:"Data representation software for dashboards, analytical views, maps and executive reporting.", detail:"Prism transforms complex datasets into clear, usable representations: operational dashboards, KPI systems, geographic views, timelines, charts and drill-down reporting. It is built around the questions people need to answer, with filters, definitions and source context kept close to the visualisation. Prism can be delivered as a standalone analytics product or as the presentation layer of a larger system.", capabilities:["Executive and operational dashboards","Interactive charts and maps","KPI definitions and drill-downs","Scheduled reporting and exports","Responsive analyst workspaces"] }  ,{ slug:"forge", code:"08", name:"Forge", line:"Commercial software, built to fit.", category:"Custom software", description:"Purpose-built business applications, portals, websites and digital products shaped around your workflows.", detail:"Forge is the ZehanX commercial software practice: the design and engineering of websites, customer portals, internal tools, e-commerce experiences, databases and full-stack applications. Each engagement begins with the users, business process and required outcomes, then moves through architecture, interface design, implementation, testing and deployment. The aim is maintainable software with clear ownership, integrations and handover.", capabilities:["Custom web and mobile applications","Business portals and internal tools","Websites and e-commerce systems","Database-backed workflows and APIs","Deployment, documentation and support"] }
] as const;

const INDUSTRIES = [
  {slug:"finance",name:"Financial services",description:"Reconciliation, portfolio operations, reporting and customer-facing financial software."},
  {slug:"logistics",name:"Logistics & supply chain",description:"Connected operations across inventory, dispatch, shipments and fulfilment."},
  {slug:"manufacturing",name:"Manufacturing",description:"Production visibility, equipment health, quality workflows and planning."},
  {slug:"healthcare",name:"Healthcare",description:"Privacy-conscious data systems, administration workflows and reporting tools."},
  {slug:"retail",name:"Retail & commerce",description:"Commerce platforms, inventory systems, customer operations and analytics."},
  {slug:"public-services",name:"Public services",description:"Transparent case workflows, resource planning and service-delivery analytics."}
];

function DataCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas && canvas.getContext("2d");
    if (!canvas || !ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, w = 0, h = 0, dpr = 1, scroll = 0, px = 0, py = 0;
    const nodes = Array.from({length: window.innerWidth < 700 ? 90 : 150}, (_, i) => {
      const u = (i * .61803398875) % 1, v = (i * .754877666) % 1;
      const theta = 2 * Math.PI * u, phi = Math.acos(2 * v - 1);
      return {x:Math.sin(phi)*Math.cos(theta),y:Math.cos(phi),z:Math.sin(phi)*Math.sin(theta)};
    });
    const resize = () => { w=canvas.clientWidth; h=canvas.clientHeight; dpr=Math.min(window.devicePixelRatio||1,1.5); canvas.width=Math.round(w*dpr); canvas.height=Math.round(h*dpr); ctx.setTransform(dpr,0,0,dpr,0,0); };
    const onScroll = () => { scroll=window.scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight); };
    const onPointer = (e:PointerEvent) => { px=(e.clientX/Math.max(1,w)-.5)*2; py=(e.clientY/Math.max(1,h)-.5)*2; };
    resize(); onScroll();
    window.addEventListener("resize",resize); window.addEventListener("scroll",onScroll,{passive:true}); window.addEventListener("pointermove",onPointer,{passive:true});
    const draw = (now:number) => {
      ctx.clearRect(0,0,w,h);
      const cx=w*.70+px*10, cy=h*.48+py*8, radius=Math.min(w,h)*(w<700?.29:.34), rot=now*.00012+scroll*2.1;
      const points=nodes.map(n=>{const x=n.x*Math.cos(rot)-n.z*Math.sin(rot),z=n.x*Math.sin(rot)+n.z*Math.cos(rot),p=1/(1.9-z*.42);return{x:cx+x*radius*p,y:cy+n.y*radius*p,z};});
      ctx.save();ctx.translate(cx,cy);ctx.strokeStyle="rgba(255,255,255,.16)";ctx.lineWidth=1;
      for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(0,0,radius*(1.08+i*.15),radius*(.34+i*.06),-.34+i*.34,0,Math.PI*2);ctx.stroke();}
      ctx.setLineDash([2,9]);ctx.beginPath();ctx.arc(0,0,radius*1.45,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);ctx.restore();
      for(let i=0;i<points.length;i++){const a=points[i];if(a.z<-.25)continue;for(let j=i+1;j<points.length;j++){const b=points[j];if(b.z<-.25)continue;const dist=Math.hypot(a.x-b.x,a.y-b.y);if(dist<(w<700?34:48)){ctx.strokeStyle="rgba(255,255,255,"+((1-dist/48)*.20*Math.max(.25,a.z))+")";ctx.lineWidth=.65;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}}}
      points.forEach(p=>{ctx.fillStyle="rgba(255,255,255,"+(.24+Math.max(0,p.z)*.58)+")";ctx.beginPath();ctx.arc(p.x,p.y,p.z>.55?1.8:1.1,0,Math.PI*2);ctx.fill();});
      const sweep=((scroll*1.8+now*.000025)%1)*h, grad=ctx.createLinearGradient(0,sweep-70,0,sweep+70);grad.addColorStop(0,"rgba(255,255,255,0)");grad.addColorStop(.5,"rgba(255,255,255,.10)");grad.addColorStop(1,"rgba(255,255,255,0)");ctx.fillStyle=grad;ctx.fillRect(0,sweep-70,w,140);
      if(!reduced)raf=requestAnimationFrame(draw);
    };
    draw(0);if(!reduced)raf=requestAnimationFrame(draw);
    return()=>{cancelAnimationFrame(raf);window.removeEventListener("resize",resize);window.removeEventListener("scroll",onScroll);window.removeEventListener("pointermove",onPointer);};
  },[]);
  return <canvas ref={ref} aria-hidden="true" className="zx-data-canvas"/>;
}

function Reveal({children,className="",delay=0}:{children:ReactNode;className?:string;delay?:number}) {
  const ref=useRef<HTMLDivElement>(null);
  useEffect(()=>{const el=ref.current;if(!el)return;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){el.classList.add("zx-visible");return;}const ob=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){el.classList.add("zx-visible");ob.disconnect();}},{threshold:.12,rootMargin:"0px 0px -5% 0px"});ob.observe(el);return()=>ob.disconnect();},[]);
  return <div ref={ref} className={"zx-reveal "+className} style={{transitionDelay:delay+"ms"}}>{children}</div>;
}
function Mark(){return <img className="zx-logo-image" src="/favicon.png" alt="" aria-hidden="true"/>;}
function Kicker({children}:{children:ReactNode}){return <span className="zx-kicker">{children}</span>;}
function SectionTitle({index,eyebrow,title,body}:{index:string;eyebrow:string;title:ReactNode;body?:string}){return <div className="zx-section-heading"><Kicker>{index} / {eyebrow}</Kicker><h2>{title}</h2>{body&&<p>{body}</p>}</div>;}

function Header(){
  const[open,setOpen]=useState(false),[scrolled,setScrolled]=useState(false);
  useEffect(()=>{const fn=()=>setScrolled(window.scrollY>24);fn();window.addEventListener("scroll",fn,{passive:true});return()=>window.removeEventListener("scroll",fn);},[]);
  useEffect(()=>{document.body.style.overflow=open?"hidden":"";return()=>{document.body.style.overflow="";};},[open]);
  const links=[["PLATFORMS","/platforms"],["INDUSTRIES","/industries"],["APPROACH","/approach"],["COMPANY","/about"],["INSIGHTS","/insights"]];
  return <><header className={"zx-header "+(scrolled?"zx-header-scrolled":"")}><a href="/" className="zx-brand" aria-label="ZehanX Tech home"><Mark/><span>ZEHANX<br/><i>TECH</i></span></a><div className="zx-header-hairline"/><nav className="zx-desktop-nav" aria-label="Primary navigation">{links.map(l=><a key={l[1]} href={l[1]}>{l[0]}</a>)}</nav><div className="zx-header-actions"><a className="zx-header-cta" href={CAL_URL} target="_blank" rel="noreferrer">SCHEDULE A BRIEFING <ArrowUpRight size={14}/></a><button className="zx-menu-toggle" type="button" onClick={()=>setOpen(!open)} aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open}>{open?<X/>:<Menu/>}</button></div></header><div className={"zx-mobile-menu "+(open?"zx-mobile-menu-open":"")} aria-hidden={!open}><div className="zx-mobile-menu-top"><a href="/" className="zx-brand" onClick={()=>setOpen(false)}><Mark/><span>ZEHANX <i>TECH</i></span></a><button type="button" onClick={()=>setOpen(false)} aria-label="Close menu"><X/></button></div><nav>{links.map((l,i)=><a key={l[1]} href={l[1]} tabIndex={open?0:-1} onClick={()=>setOpen(false)}><span>0{i+1}</span>{l[0]}<ArrowUpRight size={18}/></a>)}</nav><div className="zx-mobile-contact"><a href={"mailto:"+EMAIL}>{EMAIL}</a><a href={PHONE_TEL_URL}>CALL · {PHONE_DISPLAY}</a><a href={PHONE_SMS_URL}>SEND SMS</a><a href={WHATSAPP_URL} target="_blank" rel="noreferrer">WHATSAPP</a></div></div></>;
}

function Footer(){
  return <footer className="zx-footer"><div className="zx-footer-cta"><div><Kicker>THE NEXT SYSTEM STARTS HERE</Kicker><h2>Make the complex<br/><em>work together.</em></h2></div><a href={CAL_URL} target="_blank" rel="noreferrer" className="zx-round-link">SCHEDULE A BRIEFING <ArrowUpRight/></a></div><div className="zx-footer-grid"><div className="zx-footer-brand"><a href="/" className="zx-brand"><Mark/><span>ZEHANX <i>TECH</i></span></a><p>Engineering software, data systems and applied intelligence for organisations with real operational work to do.</p><div className="zx-socials"><a href={X_URL} target="_blank" rel="noreferrer">X / TWITTER <ArrowUpRight size={13}/></a><a href={"mailto:"+EMAIL}>EMAIL <ArrowUpRight size={13}/></a></div></div><div><span className="zx-footer-label">PLATFORMS</span>{PLATFORMS.map(p=><a key={p.slug} href={"/services/"+p.slug}>{p.name}</a>)}</div><div><span className="zx-footer-label">CAPABILITIES</span><a href="/platforms">Data foundations</a><a href="/platforms">Decision systems</a><a href="/platforms">Agentic workflows</a><a href="/platforms">Operational software</a><a href="/platforms">Dashboards & analytics</a><a href="/approach">Delivery approach</a></div><div><span className="zx-footer-label">COMPANY</span><a href="/about">About ZehanX</a><a href="/industries">Industries</a><a href="/insights">Insights</a><a href="/contact">Contact</a><a href="/privacy">Privacy</a><a href="/security">Security</a><a href="/terms">Terms</a></div><div><span className="zx-footer-label">CONTACT</span><a href={"mailto:"+EMAIL}>{EMAIL}</a><a href={PHONE_TEL_URL}>Call · {PHONE_DISPLAY}</a><a href={PHONE_SMS_URL}>Send SMS</a><a href={WHATSAPP_URL} target="_blank" rel="noreferrer">WhatsApp</a><a href={CAL_URL} target="_blank" rel="noreferrer">Schedule a briefing</a><span className="zx-footer-note">Remote engagements · Pakistan and international</span></div></div><div className="zx-footer-bottom"><span>© {new Date().getFullYear()} ZEHANX TECH. ALL RIGHTS RESERVED.</span><span>BUILT FOR CLARITY. ENGINEERED FOR OPERATIONS.</span><a href="#top">BACK TO TOP ↑</a></div></footer>;
}
function Shell({children,canvas=false}:{children:ReactNode;canvas?:boolean}){return <div className="zx-site">{canvas&&<DataCanvas/>}<Header/>{children}<Footer/></div>;}
function ProductCard({item}:{item:typeof PLATFORMS[number]}){return <a className="zx-product-card" href={"/services/"+item.slug}><div className="zx-card-top"><span>{item.code} / {item.category}</span><ArrowUpRight size={17}/></div><div className="zx-card-graphic"><div className="zx-card-orbit"><span/><span/><span/><i/></div><span className="zx-card-index">{item.code}</span></div><h3>{item.name}</h3><h4>{item.line}</h4><p>{item.description}</p><div className="zx-card-bottom"><span>EXPLORE SYSTEM</span><ArrowRight size={15}/></div></a>;}
function Architecture(){const stages=[["01","CONNECT","Databases · APIs · Documents"],["02","STRUCTURE","Models · Context · Provenance"],["03","UNDERSTAND","Analytics · Models · Evaluation"],["04","ACT","Workflows · Agents · People"]];const icons=[<Database/>,<Layers3/>,<BrainCircuit/>,<Workflow/>];return <div className="zx-architecture"><div className="zx-architecture-top"><span>ZEHANX SYSTEM ARCHITECTURE</span><span>FIG. 01 — DATA TO DECISION</span></div><div className="zx-flow">{stages.map((s,i)=><div className="zx-flow-stage" key={s[0]}><span>{s[0]}</span><div className="zx-flow-icon">{icons[i]}</div><strong>{s[1]}</strong><small>{s[2]}</small>{i<3&&<ArrowRight className="zx-flow-arrow"/>}</div>)}</div><div className="zx-architecture-bottom"><span>ONE GOVERNED OPERATING MODEL</span><span>HUMAN OVERSIGHT · AUDITABILITY · CONTROL</span></div></div>;}


function ScrollExperience() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let disposed = false;
    let raf = 0;
    let tickerCallback: any;
    let renderer: any;
    let lenis: any;
    let gsap: any;
    let ScrollTrigger: any;
    let scenes: any[] = [];
    let targets: any[] = [];
    let camera: any;
    let compositeMaterial: any;
    let compositeScene: any;
    let compositeCamera: any;
    let resizeHandler: (() => void) | undefined;
    let scrollY = window.scrollY;
    let lastTime = 0;
    let heights: number[] = [];
    let starts: number[] = [];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 743px)").matches;

    const init = async () => {
      try {
        const threeName = "three", gsapName = "gsap", triggerName = "gsap/ScrollTrigger", lenisName = "lenis";
        const [THREE, gm, tm, lm] = await Promise.all([
          import(/* @vite-ignore */ threeName), import(/* @vite-ignore */ gsapName),
          import(/* @vite-ignore */ triggerName), import(/* @vite-ignore */ lenisName),
        ]);
        if (disposed || !canvasRef.current || !rootRef.current) return;
        gsap = gm.gsap || gm.default?.gsap || gm.default;
        ScrollTrigger = tm.ScrollTrigger || tm.default?.ScrollTrigger || tm.default;
        const Lenis = lm.default || lm.Lenis;
        gsap.registerPlugin(ScrollTrigger);

        renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, antialias: false, alpha: false, powerPreference: "high-performance" });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.5));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.NoToneMapping;
        camera = new THREE.PerspectiveCamera(38, 1, 0.1, 1800);

        const scene = (bg: number, fog: number, density: number) => {
          const s = new THREE.Scene(); s.background = new THREE.Color(bg); s.fog = new THREE.FogExp2(fog, density);
          s.add(new THREE.HemisphereLight(0xf4f4f8, 0x77737a, 1.7));
          const key = new THREE.DirectionalLight(0xffffff, 2); key.position.set(-3, 7, 8); s.add(key);
          const fill = new THREE.PointLight(0xd3d5db, 32, 55); fill.position.set(7, 2, -3); s.add(fill);
          return s;
        };
        const particles = (count: number, radius: number, spread: number, size: number, opacity: number) => {
          const values = new Float32Array(count * 3);
          for (let i = 0; i < count; i++) {
            const theta = Math.random() * Math.PI * 2, y = Math.random() * 2 - 1, r = radius * Math.sqrt(1 - y * y);
            values.set([Math.cos(theta) * r, y * spread, Math.sin(theta) * r], i * 3);
          }
          const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(values, 3));
          return new THREE.Points(g, new THREE.PointsMaterial({ color: 0xd3d5db, size, transparent: true, opacity, sizeAttenuation: true, depthWrite: false, blending: THREE.AdditiveBlending }));
        };
        const wire = (radius: number, detail: number, color: number, opacity: number) => new THREE.Mesh(new THREE.IcosahedronGeometry(radius, detail), new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity }));

        // 01 — connected records converging into a single operating picture.
        const s1 = scene(0x1d1b1d, 0x55525a, 0.026), vortex = new THREE.Group(); s1.add(vortex);
        const curve = new THREE.CatmullRomCurve3(Array.from({length:9},(_,i)=>{const a=i/9*Math.PI*2;return new THREE.Vector3(Math.cos(a)*4.8,Math.sin(a*2)*1.1,Math.sin(a)*3.8);}),true,"catmullrom",0.85);
        vortex.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(curve.getPoints(320)),new THREE.LineBasicMaterial({color:0x9a9ba7,transparent:true,opacity:.3})));
        vortex.add(particles(mobile?650:1300,5.3,2.6,.035,.7));
        const core=wire(1.15,2,0xd3d5db,.68); vortex.add(core);
        [2.4,3.1,4.2].forEach((r,i)=>{const ring=new THREE.Mesh(new THREE.TorusGeometry(r,.008,8,180),new THREE.MeshBasicMaterial({color:0xd3d5db,transparent:true,opacity:.4-i*.08}));ring.rotation.set(.3+i*.4,.5+i*.3,0);vortex.add(ring);});
        vortex.add(particles(mobile?600:1400,10,9,.024,.36));

        // 02 — a connected data globe, with relationships and source nodes.
        const s2=scene(0x201e22,0x201e22,.018), globe=new THREE.Group();s2.add(globe);
        globe.add(new THREE.Mesh(new THREE.SphereGeometry(4,48,36),new THREE.MeshBasicMaterial({color:0x88858d,wireframe:true,transparent:true,opacity:.32})));
        const nodePos: any[]=[]; const nodeCount=mobile?65:135;
        for(let i=0;i<nodeCount;i++){const y=1-i/(nodeCount-1)*2,r=Math.sqrt(1-y*y),a=Math.PI*(3-Math.sqrt(5))*i,p=new THREE.Vector3(Math.cos(a)*r*4.04,y*4.04,Math.sin(a)*r*4.04);nodePos.push(p);const n=new THREE.Mesh(new THREE.SphereGeometry(i%11===0?.07:.032,8,8),new THREE.MeshBasicMaterial({color:i%11===0?0xeeeff2:0x9a9ba7}));n.position.copy(p);globe.add(n);}
        const lines:number[]=[];for(let i=0;i<nodePos.length;i++)for(let j=i+1;j<Math.min(i+5,nodePos.length);j++)if(nodePos[i].distanceTo(nodePos[j])<2)lines.push(...nodePos[i].toArray(),...nodePos[j].toArray());
        const lg=new THREE.BufferGeometry();lg.setAttribute("position",new THREE.Float32BufferAttribute(lines,3));globe.add(new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:0xa7a8b0,transparent:true,opacity:.25})));
        const halo=new THREE.Mesh(new THREE.TorusGeometry(5.2,.008,8,220),new THREE.MeshBasicMaterial({color:0xd3d5db,transparent:true,opacity:.3}));halo.rotation.x=1.18;globe.add(halo);globe.add(particles(mobile?400:900,9,8,.02,.3));

        // 03 — a layered analytical landscape and a lens over the detail.
        const s3=scene(0x211f22,0x211f22,.012), terrain=new THREE.Group();s3.add(terrain);
        const pg=new THREE.PlaneGeometry(42,42,100,100), pa=pg.attributes.position;
        for(let i=0;i<pa.count;i++){const x=pa.getX(i),y=pa.getY(i);pa.setZ(i,Math.sin(x*.22)*.18+Math.cos(y*.19)*.16+Math.sin((x+y)*.08)*.12);}
        pg.computeVertexNormals();const surface=new THREE.Mesh(pg,new THREE.MeshStandardMaterial({color:0x77747b,metalness:.4,roughness:.65,wireframe:true,transparent:true,opacity:.48,side:THREE.DoubleSide}));surface.rotation.x=-Math.PI/2.8;surface.position.y=-2.7;terrain.add(surface);
        const crystals=new THREE.Group();terrain.add(crystals);
        for(let i=0;i<(mobile?18:34);i++){const m=new THREE.Mesh(new THREE.OctahedronGeometry(.3+Math.random()*.9),new THREE.MeshStandardMaterial({color:0xd3d5db,metalness:.5,roughness:.28,transparent:true,opacity:.55,wireframe:i%3===0}));m.position.set((Math.random()-.5)*13,Math.random()*4-1.3,(Math.random()-.5)*12);m.rotation.set(Math.random(),Math.random(),Math.random());m.scale.setScalar(.55+Math.random()*1.15);crystals.add(m);}
        const lens=new THREE.Mesh(new THREE.TorusGeometry(2.1,.018,10,160),new THREE.MeshBasicMaterial({color:0xeeeff2,transparent:true,opacity:.65}));lens.position.set(-3.5,1.2,2);terrain.add(lens);
        const lens2=new THREE.Mesh(new THREE.TorusGeometry(1.85,.008,8,160),new THREE.MeshBasicMaterial({color:0x9a9ba7,transparent:true,opacity:.55}));lens2.position.copy(lens.position);terrain.add(lens2);
        terrain.add(particles(mobile?600:1300,13,7,.02,.32));

        // 04 — governed agentic workflows and human review.
        const s4=scene(0x1d1b1d,0x1d1b1d,.016), flow=new THREE.Group();s4.add(flow);
        const pts=[[-5,1.4,0],[-2.1,2.8,-1],[1.1,2.1,.4],[4.8,1,-.6],[-4.4,-2.2,-1],[-1.2,-1.3,.5],[2.1,-2.4,-.8],[5,-1.6,.8],[-.1,.3,2.1],[3.3,3.5,1.2],[-3.1,-3.5,1.4]];
        const fLines:number[]=[];
        pts.forEach((p,i)=>{const m=wire(i===8?.62:.3,1,i===8?0xd3d5db:0x9a9ba7,.75);m.position.set(p[0],p[1],p[2]);flow.add(m);if(i<pts.length-1)fLines.push(...p,...pts[i+1]);});
        const fg=new THREE.BufferGeometry();fg.setAttribute("position",new THREE.Float32BufferAttribute(fLines,3));flow.add(new THREE.LineSegments(fg,new THREE.LineDashedMaterial({color:0xb5b5bd,dashSize:.12,gapSize:.16,transparent:true,opacity:.42})));
        [3.2,4.4,5.7].forEach((r,i)=>{const ring=new THREE.Mesh(new THREE.TorusGeometry(r,.007,8,220),new THREE.MeshBasicMaterial({color:0xd3d5db,transparent:true,opacity:.18-i*.03}));ring.rotation.set(.3+i*.25,.4+i*.2,i*.18);flow.add(ring);});
        flow.add(particles(mobile?750:1500,13,9,.024,.34));
        scenes=[s1,s2,s3,s4];
        targets=scenes.map(()=>new THREE.WebGLRenderTarget(2,2,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat,type:THREE.HalfFloatType}));
        compositeScene=new THREE.Scene();compositeCamera=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
        compositeMaterial=new THREE.ShaderMaterial({
          uniforms:{uFrom:{value:targets[0].texture},uTo:{value:targets[1].texture},uProgress:{value:0},uMode:{value:0},uAspect:{value:1},uTime:{value:0}},
          vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position,1.0);}",
          fragmentShader:"varying vec2 vUv;uniform sampler2D uFrom;uniform sampler2D uTo;uniform float uProgress;uniform float uMode;uniform float uAspect;uniform float uTime;vec2 rot(vec2 p,float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c)*p;}void main(){vec4 a=texture2D(uFrom,vUv);vec2 uv=vUv;float p=clamp(uProgress,0.0,1.0);float mask=0.0;if(uMode<0.5){float d=length((uv-0.5)*vec2(uAspect,1.0));float r=mix(-0.08,length(vec2(0.5*uAspect,0.5))+0.12,p);mask=1.0-smoothstep(r-0.035,r+0.035,d);}else if(uMode<1.5){vec2 q=rot(uv-0.5,0.23);mask=1.0-smoothstep(-0.008,0.008,q.y-(p-0.5));}else{vec2 o=vec2(0.25,0.52);vec2 d=uv-o;float dist=length(d*vec2(uAspect,1.0));float r=mix(0.0,length(vec2(uAspect,1.0)),p);float ripple=sin(dist*34.0-uTime*5.0)*0.006*(1.0-p);vec2 z=o+d*mix(0.56,1.0,p)+normalize(d+vec2(0.0001))*ripple;vec4 b=mix(texture2D(uTo,z),texture2D(uTo,uv),p);float lens=1.0-smoothstep(r-0.04,r+0.04,dist);gl_FragColor=mix(a,b,lens);return;}gl_FragColor=mix(a,texture2D(uTo,uv),mask);}",
          depthWrite:false,depthTest:false,
        });
        compositeScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),compositeMaterial));

        const resize=()=>{if(!canvasRef.current||!renderer)return;const w=canvasRef.current.clientWidth||innerWidth,h=canvasRef.current.clientHeight||innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();targets.forEach(t=>t.setSize(Math.max(2,Math.floor(w*renderer.getPixelRatio())),Math.max(2,Math.floor(h*renderer.getPixelRatio()))));compositeMaterial.uniforms.uAspect.value=w/h;ScrollTrigger.refresh();};
        resizeHandler=resize;window.addEventListener("resize",resize);resize();
        const sections=Array.from(rootRef.current!.querySelectorAll<HTMLElement>("[data-experience-section]"));
        heights=[3,7,6,10].map(n=>n*innerHeight);starts=[0,heights[0],heights[0]+heights[1],heights[0]+heights[1]+heights[2]];
        sections.forEach((el,i)=>{ScrollTrigger.create({trigger:el,start:"top top",end:"bottom top",onUpdate:(self:any)=>{el.dataset.progress=self.progress.toFixed(4);}});const copy=el.querySelector(".zx-exp-copy-inner");if(copy&&!reduced)gsap.fromTo(copy,{y:34,autoAlpha:0},{y:0,autoAlpha:1,ease:"power3.out",scrollTrigger:{trigger:el,start:i===0?"top 65%":"top 72%",end:"top 20%",scrub:1.5}});});
        const magnifier=rootRef.current.querySelector(".zx-exp-magnifier");if(magnifier&&!reduced)gsap.fromTo(magnifier,{autoAlpha:0,scale:.82},{autoAlpha:.42,scale:1,scrollTrigger:{trigger:sections[2],start:"top 60%",end:"top 10%",scrub:1.5}});
        if(!reduced&&Lenis){lenis=new Lenis({duration:2,easing:(t:number)=>1-Math.pow(1-t,3),smoothWheel:true});lenis.on("scroll",(e:any)=>{scrollY=e.scroll;ScrollTrigger.update();});const ticker=(t:number)=>lenis?.raf(t*1000);tickerCallback=ticker;gsap.ticker.add(tickerCallback);gsap.ticker.lagSmoothing(0);window.addEventListener("pagehide",()=>lenis?.destroy(),{once:true});}
        else window.addEventListener("scroll",()=>{scrollY=window.scrollY;},{passive:true});
        setReady(true);
        const renderTo=(sc:any,target:any)=>{renderer.setRenderTarget(target);renderer.clear();renderer.render(sc,camera);};
        const draw=(time:number)=>{
          if(disposed)return;const dt=Math.min(.05,Math.max(0,(time-lastTime)/1000||.016));lastTime=time;if(lenis)scrollY=lenis.scroll;
          const y=Math.max(0,scrollY),vh=innerHeight,total=heights.reduce((a,b)=>a+b,0),cy=Math.min(y,total-vh);
          let idx=0;for(let i=0;i<starts.length;i++)if(cy>=starts[i])idx=i;
          const p=Math.min(1,Math.max(0,(cy-starts[idx])/Math.max(1,heights[idx]))),t=time*.001;
          vortex.rotation.y=t*.035+p*.28;vortex.rotation.x=Math.sin(t*.11)*.06;core.rotation.set(t*.08,t*.12,t*.04);
          globe.rotation.y=t*.035+p*.25;globe.rotation.x=Math.sin(t*.13)*.06;
          crystals.rotation.y=t*.018;crystals.children.forEach((m:any,i:number)=>{m.rotation.y+=dt*(i%2?.08:-.06);});lens.rotation.z=t*.09;lens2.rotation.z=-t*.06;
          flow.rotation.y=t*.025;flow.children.forEach((m:any,i:number)=>{if(m.rotation)m.rotation.y=t*(.08+i*.003);});
          const settings=[{x:0,y:-.15+p*.45,z:17-p*1.7,ty:0},{x:0,y:-.2+p*.3,z:16.8-p*1.2,ty:0},{x:-.2+p*.8,y:2.5-p*4.2,z:18-p*3,ty:-.2},{x:0,y:-.3-p,z:17-p*2.5,ty:0}];
          const windowSize=vh*.16;let from=-1,to=-1,blend=0,mode=0;
          for(let boundaryIndex=0;boundaryIndex<3;boundaryIndex++){const boundary=starts[boundaryIndex+1];if(cy>boundary-windowSize&&cy<boundary+windowSize){from=boundaryIndex;to=boundaryIndex+1;blend=(cy-(boundary-windowSize))/(windowSize*2);mode=boundaryIndex;break;}}
          if(from>=0){const a=settings[from],b=settings[to];camera.position.set(THREE.MathUtils.lerp(a.x,b.x,blend),THREE.MathUtils.lerp(a.y,b.y,blend),THREE.MathUtils.lerp(a.z,b.z,blend));camera.lookAt(0,THREE.MathUtils.lerp(a.ty,b.ty,blend),0);camera.updateProjectionMatrix();renderTo(scenes[from],targets[0]);renderTo(scenes[to],targets[1]);renderer.setRenderTarget(null);compositeMaterial.uniforms.uFrom.value=targets[0].texture;compositeMaterial.uniforms.uTo.value=targets[1].texture;compositeMaterial.uniforms.uProgress.value=blend;compositeMaterial.uniforms.uMode.value=mode;compositeMaterial.uniforms.uTime.value=t;renderer.clear();renderer.render(compositeScene,compositeCamera);}
          else{const a=settings[idx];camera.position.set(a.x,a.y,a.z);camera.lookAt(0,a.ty,0);camera.updateProjectionMatrix();renderer.setRenderTarget(null);renderer.render(scenes[idx],camera);}
          raf=requestAnimationFrame(draw);
        };
        raf=requestAnimationFrame(draw);
      } catch(error) { console.error("ZehanX 3D experience initialisation failed:",error); if(!disposed){setFailed(true);setReady(true);} }
    };
    void init();
    return ()=>{disposed=true;cancelAnimationFrame(raf);if(resizeHandler)window.removeEventListener("resize",resizeHandler);if(gsap&&tickerCallback)gsap.ticker.remove(tickerCallback);lenis?.destroy();if(ScrollTrigger)ScrollTrigger.getAll().forEach((t:any)=>t.kill());targets.forEach(t=>t.dispose());renderer?.dispose();};
  },[]);

  const chapters=[
    {id:"systems",label:"THE SYSTEM",kicker:"ZEHANX TECH / SYSTEMS DIVISION",title:<>Complex systems.<br/><em>Clear decisions.</em></>,body:"We engineer the software, data foundations and intelligent workflows that help organisations understand their operations and move with confidence.",align:"center"},
    {id:"platforms",label:"THE NETWORK",kicker:"01 / CONNECTED INTELLIGENCE",title:<>One operating picture.<br/><em>Many connected systems.</em></>,body:"Bring approved data, business applications and operational signals into a governed environment—where relationships become visible and context stays close.",align:"left"},
    {id:"context",label:"THE DETAIL",kicker:"02 / DATA WITH PROVENANCE",title:<>Every signal<br/><em>has a source.</em></>,body:"Explore the detail behind the dashboard. Keep lineage, quality, permissions and human review part of the same workflow.",align:"right"},
    {id:"execution",label:"THE OUTCOME",kicker:"03 / FROM CONTEXT TO ACTION",title:<>Built to understand.<br/><em>Engineered to act.</em></>,body:"From data pipelines and decision workspaces to governed agents and commercial software, build the systems that move work forward.",align:"center"},
  ];
  return <div ref={rootRef} className="zx-scroll-experience">
    <canvas ref={canvasRef} className="zx-experience-canvas" aria-label="Animated three-dimensional visualisation of connected data systems"/>
    {!ready&&<div className="zx-experience-loader"><div className="zx-loader-ring"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48"/><circle className="zx-loader-arc" cx="50" cy="50" r="48"/></svg><img className="zx-loader-logo" src="/favicon.png" alt="ZehanX Tech"/><span>LOADING</span></div><p>INITIALISING SYSTEMS EXPERIENCE</p></div>}
    {failed&&<div className="zx-experience-fallback" aria-hidden="true"/>}
    <div className="zx-experience-frame"><div className="zx-experience-hairline"/><div className="zx-experience-coordinate">31°31' N<br/>74°21' E<br/><span>ZEHANX / GLOBAL</span></div></div>
    {chapters.map((c,i)=><section key={c.id} id={c.id} data-experience-section className={"zx-exp-section zx-exp-align-"+c.align}><div className="zx-exp-copy"><div className="zx-exp-copy-inner"><span className="zx-exp-kicker">{c.kicker}</span><h1>{c.title}</h1><p>{c.body}</p>
      {i===0&&<div className="zx-exp-actions"><a className="zx-exp-pill zx-exp-pill-fill" href="/platforms">EXPLORE OUR SYSTEMS <ArrowUpRight size={14}/></a><a className="zx-exp-pill" href={CAL_URL} target="_blank" rel="noreferrer">SCHEDULE A BRIEFING <ArrowUpRight size={14}/></a></div>}
      {i===1&&<a className="zx-exp-pill" href="/platforms">DISCOVER THE PLATFORMS <ArrowUpRight size={14}/></a>}
      {i===2&&<a className="zx-exp-pill" href="/approach">HOW WE ENGINEER <ArrowUpRight size={14}/></a>}
      {i===3&&<div className="zx-exp-actions"><a className="zx-exp-pill zx-exp-pill-fill" href="/request-demo">REQUEST A DEMO <ArrowUpRight size={14}/></a><a className="zx-exp-pill" href="/contact">CONTACT ZEHANX <ArrowUpRight size={14}/></a></div>}
    </div></div></section>)}
    <div className="zx-exp-magnifier" aria-hidden="true"><svg viewBox="0 0 300 300"><circle cx="150" cy="150" r="149"/><circle className="zx-exp-magnifier-inner" cx="150" cy="150" r="138"/><path d="M150 132v-14m0 50v14m-18-32h-14m50 0h14"/></svg><span>DATA DETAIL<br/><small>PROVENANCE / TRACEABILITY</small></span></div>
    <div className="zx-exp-scroll-indicator"><span>SCROLL TO EXPLORE</span><i/></div>
    <div className="zx-exp-progress"><span>01</span><i/><span>04</span></div>
  </div>;
}

export function HomePage(){ return <Shell><ScrollExperience/></Shell>; }

export function PlatformsPage(){return <Shell><main className="zx-inner-page"><div className="zx-inner-hero"><Kicker>ZEHANX TECH / PLATFORMS</Kicker><h1>Connected systems.<br/><em>Distinct capabilities.</em></h1><p>A suite of software systems for data foundations, operational awareness, decision support, analytics and governed automation.</p></div><div className="zx-inner-grid">{PLATFORMS.map(p=><ProductCard key={p.slug} item={p}/>)}</div><div className="zx-inner-note"><ShieldCheck/> Each platform can be delivered independently or integrated into an existing enterprise environment.</div></main></Shell>;}

export function PlatformDetailPage({slug}:{slug:string}){
 const aliases:Record<string,string>={"custom-software":"forge","business-systems":"meridian","websites":"forge","ai-ml":"axiom","data-engineering":"relay","zehanx-ml-platform":"atlas"};
 const item=PLATFORMS.find(p=>p.slug===(aliases[slug]||slug));
 if(!item)return <Shell><main className="zx-inner-page"><Kicker>PLATFORM / NOT FOUND</Kicker><h1>System not found.</h1><a className="zx-text-link" href="/platforms">BACK TO PLATFORMS <ArrowUpRight size={15}/></a></main></Shell>;
 return <Shell><main className="zx-detail-page"><div className="zx-detail-hero"><div><Kicker>PLATFORM {item.code} / {item.category}</Kicker><h1>{item.name}<br/><em>{item.line}</em></h1><p>{item.description}</p><a className="zx-button zx-button-light" href={"/request-demo?product="+item.slug}>REQUEST A DEMO <ArrowUpRight size={15}/></a></div><div className="zx-detail-orbit"><div className="zx-detail-orbit-core">{item.code}</div><span className="zx-detail-orbit-caption">ZEHANX / SYSTEMS</span></div></div><div className="zx-detail-body"><div><Kicker>OVERVIEW</Kicker><h2>Designed around<br/><em>the work itself.</em></h2></div><div><p>{item.detail}</p><p>Every implementation begins with a requirements review. We define data sources, users, permissions, integrations, delivery milestones and acceptance criteria before engineering begins.</p></div></div><div className="zx-detail-capabilities"><Kicker>CORE CAPABILITIES</Kicker><div>{item.capabilities.map((c,i)=><div key={c}><span>0{i+1}</span><strong>{c}</strong><ArrowUpRight size={15}/></div>)}</div></div><div className="zx-detail-next"><span>CONTINUE EXPLORING</span><a href="/platforms">ALL PLATFORMS <ArrowUpRight size={15}/></a><a href="/approach">OUR APPROACH <ArrowUpRight size={15}/></a><a href="/contact">CONTACT <ArrowUpRight size={15}/></a></div></main></Shell>;
}



type DemoRequest = {
  product: string;
  name: string;
  email: string;
  company: string;
  role: string;
  phone: string;
  useCase: string;
  timeline: string;
};

const EMPTY_DEMO: DemoRequest = {
  product: "",
  name: "",
  email: "",
  company: "",
  role: "",
  phone: "",
  useCase: "",
  timeline: "Exploring / no fixed timeline",
};

export function DemoRequestPage() {
  const [details, setDetails] = useState<DemoRequest>(EMPTY_DEMO);
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [confirmationSent, setConfirmationSent] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("product") || "";
    const selected = PLATFORMS.find((platform) => platform.slug === slug);
    setDetails((current) => ({ ...current, product: selected?.name || (slug ? slug.replace(/-/g, " ") : "") }));
  }, []);

  const update = (key: keyof DemoRequest, value: string) => setDetails((current) => ({ ...current, [key]: value }));

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy || !consent) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/demo-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...details, consent: true, website }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "We couldn't send your request. Please try again.");
      setConfirmationSent(Boolean(data.confirmationSent));
      setSubmitted(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return <Shell><main className="zx-inner-page zx-demo-page">
    <div className="zx-inner-hero">
      <Kicker>ZEHANX TECH / PRODUCT BRIEFING</Kicker>
      <h1>See what the system<br/><em>could do for you.</em></h1>
      <p>Tell us a little about your organisation and what you want to explore. Our team will review your request and arrange a focused product demonstration.</p>
    </div>
    {submitted ? <section className="zx-demo-success" aria-live="polite">
      <Kicker>REQUEST RECEIVED</Kicker>
      <h2>Thank you.<br/><em>We’ll be in touch.</em></h2>
      <p>Your demo request has been sent to the ZehanX team. {confirmationSent ? "A receipt was also emailed to you." : "We couldn't send an automatic receipt, but your request reached our team."} We’ll review your requirements and contact you to coordinate a suitable demonstration.</p>
      <a className="zx-button zx-button-light" href="/platforms">EXPLORE PLATFORMS <ArrowUpRight size={15}/></a>
    </section> : <form className="zx-demo-form" onSubmit={submit}>
      <div className="zx-demo-form-heading"><div><Kicker>DEMO REQUEST</Kicker><h2>Tell us about<br/><em>your requirements.</em></h2></div><span>01 / REQUEST DETAILS</span></div>
      <div className="zx-demo-fields">
        <label><span>Product or system of interest *</span>
          <select required value={details.product} onChange={(event) => update("product", event.target.value)}>
            <option value="">Select a platform</option>
            {PLATFORMS.map((platform) => <option key={platform.slug} value={platform.name}>{platform.name} — {platform.category}</option>)}
            <option value="Multiple systems / custom solution">Multiple systems / custom solution</option>
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </label>
        <label><span>Full name *</span><input required minLength={2} maxLength={100} autoComplete="name" value={details.name} onChange={(event) => update("name", event.target.value)} placeholder="Your name"/></label>
        <label><span>Work email *</span><input required type="email" maxLength={200} autoComplete="email" value={details.email} onChange={(event) => update("email", event.target.value)} placeholder="you@company.com"/></label>
        <label><span>Organisation *</span><input required minLength={2} maxLength={140} autoComplete="organization" value={details.company} onChange={(event) => update("company", event.target.value)} placeholder="Company or institution"/></label>
        <label><span>Your role</span><input maxLength={100} autoComplete="organization-title" value={details.role} onChange={(event) => update("role", event.target.value)} placeholder="e.g. Operations Director"/></label>
        <label><span>Phone / WhatsApp (optional)</span><input type="tel" maxLength={40} autoComplete="tel" value={details.phone} onChange={(event) => update("phone", event.target.value)} placeholder="+1 555 000 0000"/></label>
        <label className="zx-demo-wide"><span>What would you like to explore? *</span><textarea required minLength={20} maxLength={1800} rows={5} value={details.useCase} onChange={(event) => update("useCase", event.target.value)} placeholder="Describe the workflow, challenge or capability you would like to see in the demonstration."/></label>
        <label><span>When are you looking to evaluate this?</span>
          <select value={details.timeline} onChange={(event) => update("timeline", event.target.value)}>
            <option>Exploring / no fixed timeline</option><option>Immediately</option><option>Within 30 days</option><option>1–3 months</option><option>3–6 months</option>
          </select>
        </label>
        <label className="zx-demo-honeypot" aria-hidden="true"><span>Website</span><input tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)}/></label>
      </div>
      <label className="zx-demo-consent"><input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)}/><span>I agree to the <a href="/privacy">Privacy Policy</a> and consent to ZehanX Tech using these details to respond to my demo request.</span></label>
      {error && <p className="zx-demo-error" role="alert">{error}</p>}
      <div className="zx-demo-submit"><p>We’ll use your information only to review and respond to this enquiry.</p><button className="zx-button zx-button-light" type="submit" disabled={busy || !consent}>{busy ? "SENDING REQUEST…" : "REQUEST A DEMO"} <ArrowUpRight size={15}/></button></div>
    </form>}
  </main></Shell>;
}

export function IndustriesPage(){return <Shell><main className="zx-inner-page"><div className="zx-inner-hero"><Kicker>ZEHANX TECH / INDUSTRIES</Kicker><h1>Built for the<br/><em>work behind the work.</em></h1><p>We design systems around the operational context of each organisation—its data, constraints, users and outcomes.</p></div><div className="zx-industry-list zx-industry-list-inner">{INDUSTRIES.map((it,i)=><a key={it.slug} href={"/industries/"+it.slug}><span>0{i+1}</span><strong>{it.name}</strong><p>{it.description}</p><ArrowUpRight/></a>)}</div></main></Shell>;}

export function IndustryDetailPage({slug}:{slug:string}){
 const item=INDUSTRIES.find(i=>i.slug===slug);
 if(!item)return <Shell><main className="zx-inner-page"><h1>Industry not found.</h1><a href="/industries">Explore industries</a></main></Shell>;
 return <Shell><main className="zx-detail-page"><div className="zx-detail-hero"><div><Kicker>INDUSTRY / {item.slug.toUpperCase()}</Kicker><h1>{item.name}<br/><em>Systems that fit.</em></h1><p>{item.description}</p><a className="zx-button zx-button-light" href={CAL_URL} target="_blank" rel="noreferrer">DISCUSS YOUR REQUIREMENTS <ArrowUpRight size={15}/></a></div><div className="zx-detail-orbit"><div className="zx-detail-orbit-core"><Boxes size={30}/></div><span className="zx-detail-orbit-caption">CONTEXT / OPERATIONS</span></div></div><div className="zx-detail-body"><div><Kicker>OUR FOCUS</Kicker><h2>Understand the<br/><em>operating context.</em></h2></div><div><p>We start by mapping the workflows, data sources, existing software and decision points that define the organisation’s day-to-day work. From there, we design an appropriate combination of integrations, dashboards, applications and automation.</p><p>The result is a scoped system that fits the environment rather than an off-the-shelf feature list looking for a problem.</p></div></div><div className="zx-detail-next"><span>EXPLORE MORE</span><a href="/industries">ALL INDUSTRIES <ArrowUpRight size={15}/></a><a href="/platforms">PLATFORMS <ArrowUpRight size={15}/></a><a href="/contact">CONTACT <ArrowUpRight size={15}/></a></div></main></Shell>;
}

export function CompanyPage(){return <Shell><main className="zx-inner-page"><div className="zx-inner-hero"><Kicker>ZEHANX TECH / COMPANY</Kicker><h1>Engineering for<br/><em>what comes next.</em></h1><p>ZehanX Tech is a software and applied intelligence company focused on building useful, dependable systems for businesses and institutions.</p></div><div className="zx-company-grid"><div><Kicker>OUR PRINCIPLE</Kicker><h2>Build for the<br/><em>real environment.</em></h2></div><div><p>We believe strong software starts with a clear understanding of the work it needs to support. That means understanding existing systems, constraints, people, data and the decisions that need to improve.</p><p>Our work spans custom commercial software, data engineering, machine learning, operational dashboards and agentic systems. We choose the technology based on the problem—not the other way around.</p><p>We value clear scope, direct communication, documented decisions and systems that can be maintained after delivery.</p></div></div><div className="zx-company-values">{[{n:"01",t:"CLARITY",d:"Make the problem and the solution understandable."},{n:"02",t:"DISCIPLINE",d:"Build with defined scope, quality checks and accountability."},{n:"03",t:"UTILITY",d:"Deliver software that earns its place in daily operations."},{n:"04",t:"RESPONSIBILITY",d:"Keep access, oversight and data handling explicit."}].map(v=><div key={v.n}><span>{v.n}</span><strong>{v.t}</strong><p>{v.d}</p></div>)}</div></main></Shell>;}

export function ApproachPage(){return <Shell><main className="zx-inner-page"><div className="zx-inner-hero"><Kicker>ZEHANX TECH / DELIVERY APPROACH</Kicker><h1>From a difficult problem<br/><em>to a working system.</em></h1><p>We keep delivery close to the operational challenge, with clear milestones and a shared view of what success means.</p></div><div className="zx-approach-steps">{[{n:"01",t:"Discovery",d:"We understand the users, operating environment, existing tools, data sources, constraints and intended outcomes. The output is a concise problem definition and an agreed scope."},{n:"02",t:"System design",d:"We map architecture, user journeys, data flows, integrations, security boundaries and delivery milestones. Decisions are documented before implementation."},{n:"03",t:"Engineering",d:"We build in reviewable increments, test the important paths and share progress against agreed acceptance criteria."},{n:"04",t:"Deployment",d:"We prepare production deployment, documentation, handover and support arrangements. Where appropriate, we establish monitoring and evaluation from day one."}].map(s=><article key={s.n}><span>{s.n}</span><div><h2>{s.t}</h2><p>{s.d}</p></div><ArrowUpRight/></article>)}</div><div className="zx-approach-cta"><h2>Start with the<br/><em>decision you need to make.</em></h2><a className="zx-button zx-button-light" href={CAL_URL} target="_blank" rel="noreferrer">SCHEDULE A BRIEFING <ArrowUpRight size={15}/></a></div></main></Shell>;}

export function ContactPage(){return <Shell><main className="zx-inner-page"><div className="zx-inner-hero"><Kicker>ZEHANX TECH / CONTACT</Kicker><h1>Bring us the<br/><em>hard problem.</em></h1><p>Tell us what needs to work better. We’ll arrange a briefing, understand the requirements and define a practical next step.</p></div><div className="zx-contact-grid"><a href={"mailto:"+EMAIL}><span>01 / EMAIL</span><strong>{EMAIL}</strong><p>Project discussions and general enquiries</p><ArrowUpRight/></a><a href={WHATSAPP_URL} target="_blank" rel="noreferrer"><span>02 / WHATSAPP · TEXT ONLY</span><strong>{WHATSAPP_DISPLAY}</strong><p>Message the team. Text only.</p><ArrowUpRight/></a><a href={X_URL} target="_blank" rel="noreferrer"><span>03 / SOCIAL</span><strong>@ZehanxTech</strong><p>Follow ZehanX Tech on X</p><ArrowUpRight/></a><a href={CAL_URL} target="_blank" rel="noreferrer"><span>04 / SCHEDULE</span><strong>Book a briefing</strong><p>Choose a suitable time through Cal.com</p><ArrowUpRight/></a></div><p className="zx-contact-footnote">We do not use a generic contact form. Use the channel that works best for your enquiry or schedule a briefing directly.</p></main></Shell>;}

const INSIGHT_ITEMS = [
 {slug:"business-ready-for-ai",title:"Is your business ready for AI?",tag:"DATA & AI",desc:"A practical checklist for data ownership, quality, access and measurable use cases."},
 {slug:"whatsapp-automation-cost",title:"The real cost of business automation",tag:"OPERATIONS",desc:"How to scope integrations, handoffs, consent, support and ongoing maintenance."},
 {slug:"website-vs-custom-software",title:"Website or custom software?",tag:"SOFTWARE",desc:"A framework for choosing the smallest useful digital product for your workflow."}
];
export function InsightsPage(){return <Shell><main className="zx-inner-page"><div className="zx-inner-hero"><Kicker>ZEHANX TECH / INSIGHTS</Kicker><h1>Ideas for better<br/><em>systems.</em></h1><p>Notes on software architecture, data, applied AI and the operating decisions behind effective digital products. Editorial outlines are labelled clearly until researched and approved.</p></div><div className="zx-insights-grid">{INSIGHT_ITEMS.map((item,i)=><a key={item.slug} href={"/insights/"+item.slug} className="zx-insight-card"><span>0{i+1} / {item.tag}</span><h2>{item.title}</h2><p>{item.desc}</p><div>READ OUTLINE <ArrowUpRight size={15}/></div></a>)}</div></main></Shell>;}
export function InsightDetailPage({slug}:{slug:string}){const item=INSIGHT_ITEMS.find(x=>x.slug===slug);if(!item)return <Shell><main className="zx-inner-page"><h1>Insight not found.</h1><a href="/insights">Back to insights</a></main></Shell>;const outlines:Record<string,string[]>={"business-ready-for-ai":["Start with the business decision, not the model","Inventory the data you already collect","Check quality, access, ownership and permissions","Identify a measurable pilot and its risks"],"whatsapp-automation-cost":["Map the workflow before choosing a provider","Understand platform and integration costs","Plan handoff, consent and support","Measure time saved and response quality"],"website-vs-custom-software":["When a content-led website is enough","Signals that you need workflows and user accounts","Integration, ownership and maintenance trade-offs","How to scope the smallest useful first release"]};return <Shell><main className="zx-inner-page"><div className="zx-inner-hero"><Kicker>INSIGHTS / DRAFT OUTLINE</Kicker><h1>{item.title}</h1><p>{item.desc}</p></div><p className="zx-contact-footnote">This is an editorial outline, not a finished article. Research, fact-check and approve the complete content before publication.</p><ol className="zx-insight-outline">{(outlines[slug]||[]).map((line,i)=><li key={line}><span>0{i+1}</span>{line}</li>)}</ol><a href="/insights" className="zx-text-link">BACK TO INSIGHTS <ArrowUpRight size={15}/></a></main></Shell>;}
export function WorkPage(){return <Shell><main className="zx-inner-page"><div className="zx-inner-hero"><Kicker>ZEHANX TECH / WORK</Kicker><h1>Useful software.<br/><em>Purpose-built.</em></h1><p>Our work spans connected data systems, custom commercial applications, dashboards and applied AI. Each engagement is scoped around a defined operating need.</p></div><div className="zx-inner-grid">{[{t:"Operational dashboards",d:"Decision views that connect KPIs, source context and day-to-day workflows."},{t:"Business software",d:"Portals, internal tools and applications shaped around the way teams work."},{t:"Data infrastructure",d:"Pipelines, validation, database integrations and governed data foundations."},{t:"Agentic workflows",d:"AI-assisted processes with tool permissions, evaluation and human approval."},{t:"Web and commerce",d:"Responsive digital products, websites and commerce experiences."},{t:"Applied ML",d:"Model development, evaluation and deployment for clearly scoped use cases."}].map((x,i)=><article className="zx-work-card" key={x.t}><span>0{i+1} / CAPABILITY</span><h2>{x.t}</h2><p>{x.d}</p></article>)}</div><p className="zx-contact-footnote">We only publish named client case studies and measured outcomes when the work and details are approved for public reference.</p></main></Shell>;}

export function PricingPage(){return <Shell><main className="zx-inner-page"><div className="zx-inner-hero"><Kicker>ZEHANX TECH / COMMERCIAL SOFTWARE</Kicker><h1>Clear scope.<br/><em>Practical pricing.</em></h1><p>Smaller software engagements can be priced from a defined scope. Larger systems are estimated after requirements, integrations and delivery constraints are understood.</p></div><div className="zx-pricing-grid"><article><span>01 / SMALLER BUILDS</span><strong>$100–$500</strong><p>Focused websites, landing pages, small internal tools and clearly defined integrations.</p></article><article><span>02 / COMPLEX BUILDS</span><strong>$800–$4,000</strong><p>Multi-page applications, business software, dashboards and connected workflows.</p></article><article><span>03 / ENTERPRISE SYSTEMS</span><strong>SCOPED</strong><p>Data platforms, custom ML, agentic systems and multi-system deployments are scoped to requirements.</p></article></div><p className="zx-contact-footnote">Indicative starting ranges only. Final price, scope, deliverables, milestones and timeline are confirmed in a written proposal before development begins.</p><a className="zx-button zx-button-light" href={CAL_URL} target="_blank" rel="noreferrer">SCHEDULE A BRIEFING <ArrowUpRight size={15}/></a></main></Shell>;}
