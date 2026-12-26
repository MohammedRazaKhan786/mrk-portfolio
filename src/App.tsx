import {useEffect,useRef,useState,type ReactNode} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {projects,skills,education,certs,type Project} from './data'
import {Gallery,Contact,Intro,shots,slugs,type Pic} from './ui'
import Case from './Case'
gsap.registerPlugin(ScrollTrigger)
const nav=[['about','About'],['experience','Experience'],['projects','Work'],['skills','Skills'],['academics','Academics'],['research','Research'],['contact','Contact']]
const GH='https://github.com/MohammedRazaKhan786',LI='https://www.linkedin.com/in/mohammedraza-khan',MAIL='mohammedrazakhan507@gmail.com'
const certPics:Pic[]=certs.map(([a],i)=>[`/img/cert${i+1}.webp`,a+' certificate'])
const Ext=({href,children}:{href:string;children:ReactNode})=><a className="arrow" href={href} target="_blank" rel="noopener noreferrer">{children}</a>
const Head=({n,t,sub}:{n:string;t:string;sub?:string})=><div className="head"><span className="idx">{n}</span><h2 className="reveal">{t}</h2>{sub&&<p>{sub}</p>}</div>
function Modal({onClose,children}:{onClose:()=>void;children:ReactNode}){
 const r=useRef<HTMLDialogElement>(null)
 useEffect(()=>{r.current!.showModal();document.body.style.overflow='hidden';return()=>{document.body.style.overflow=''}},[])
 return <dialog ref={r} onClose={onClose} onClick={e=>e.target===r.current&&onClose()}><button className="close" onClick={onClose}>Close</button>{children}</dialog>}
function Visual({p}:{p:Project}){
 const s=shots(slugs[projects.indexOf(p)]);if(s.length)return <img src={s[0][0]} alt={p.name+" screenshot"}/>
 if(p.name.startsWith('Care'))return <div className="plate dark"><ol>{p.flow!.map(x=><li key={x}>{x}</li>)}</ol><dl>{[['2,000','patient cases'],['11,600','original events'],['12,044','messy events'],['11,348','cleaned events']].map(([n,l])=><div key={l}><dt>{n}</dt><dd>{l}</dd></div>)}</dl></div>
 if(p.name.startsWith('Geo'))return <div className="plate geo"><svg viewBox="0 0 400 260" role="img" aria-label="Illustration of three overlapping store catchments"><defs><pattern id="g" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#d8d3c9"/></pattern></defs><rect width="400" height="260" fill="url(#g)"/>{[[145,105],[245,120],[190,180]].map(([x,y])=><g key={x}><circle cx={x} cy={y} r="72" fill="#385aab22" stroke="#385aab"/><circle cx={x} cy={y} r="5" fill="#121a2d"/></g>)}</svg><small>Concept illustration of 500 m catchments, not real data</small></div>
 return <div className="plate type"><em>{p.name.split(/[:,]/)[0]}</em><small>{p.tags.join(' / ')}</small></div>}
export default function App(){
 const [f,setF]=useState('All'),[menu,setMenu]=useState(false),[on,setOn]=useState(''),[path,setPath]=useState(location.pathname),[cert,setCert]=useState<number|null>(null)
 useEffect(()=>{const go=()=>{setPath(location.pathname);setMenu(false);setTimeout(()=>{const t=location.hash&&document.getElementById(location.hash.slice(1));t?t.scrollIntoView():scrollTo({top:0,behavior:'instant'})},80)}
 const c=(e:MouseEvent)=>{const h=(e.target as Element).closest('a')?.getAttribute('href');if(!h?.startsWith('/')||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();history.pushState(null,'',h);go()}
 addEventListener('popstate',go);addEventListener('click',c);return()=>{removeEventListener('popstate',go);removeEventListener('click',c)}},[])
 useEffect(()=>{if(path!=='/')return;const mm=gsap.matchMedia();mm.add('(prefers-reduced-motion: no-preference)',()=>{
  gsap.timeline({defaults:{ease:'power3.out',duration:.8}}).from('.mono span',{y:30,opacity:0,stagger:.1}).from('.name span',{yPercent:110,stagger:.12},'-=.5').from('.portrait',{clipPath:'inset(100% 0 0 0)',duration:1.1},'<').from('.intro>p,.intro>.links',{y:20,opacity:0,stagger:.08},'-=.6')
  gsap.utils.toArray<HTMLElement>('.reveal').forEach(e=>gsap.from(e,{y:50,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 90%'}}))
  gsap.from('.rail',{scaleY:0,transformOrigin:'top',ease:'none',scrollTrigger:{trigger:'#experience',start:'top 70%',end:'bottom 60%',scrub:true}})
  gsap.utils.toArray<HTMLElement>('[data-n]').forEach(e=>{const o={v:0};gsap.to(o,{v:+e.dataset.n!,duration:1.4,scrollTrigger:{trigger:e,start:'top 90%'},onUpdate:()=>{e.textContent=o.v.toFixed(2)+e.dataset.s}})})})
  gsap.to('.progress',{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:true}})
  nav.forEach(([id])=>ScrollTrigger.create({trigger:'#'+id,start:'top 45%',end:'bottom 45%',onToggle:s=>s.isActive&&setOn(id)}))
  return()=>{mm.revert();ScrollTrigger.getAll().forEach(t=>t.kill())}},[path])
 useEffect(()=>{ScrollTrigger.refresh()},[f])
 return <><Intro/><header><span className="progress"/><a href="/" className="mark" aria-label="MRK, back to top"><i>M</i><i>R</i><i>K</i></a><button className="toggle" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?'Close':'Menu'}</button>
 <nav className={menu?'open':''}>{nav.map(([id,l])=><a key={id} href={id==='contact'?'/contact':'/#'+id} aria-current={on===id?'true':undefined} onClick={()=>setMenu(false)}>{l}</a>)}</nav></header>
 <main id="top">{path==='/contact'?<Contact/>:slugs.includes(path.slice(6))?<Case i={slugs.indexOf(path.slice(6))}/>:<><div className="hero"><div className="intro"><p className="mono idx" aria-hidden="true"><span>M</span><span>R</span><span>K</span> / Udaipur, India</p>
 <h1 className="name"><b><span>Mohammed</span></b><b><span><em>Raza</em> Khan</span></b></h1><p className="lead">Exploring technology through data, code and ideas.</p>
 <p>Computer Science undergraduate, exploring data analytics, AI/ML and software development through practical projects.</p>
 <p className="links"><a className="btn arrow" href="#projects">Explore work</a><a className="arrow" href="/contact">Contact</a><Ext href={GH}>GitHub</Ext><Ext href={LI}>LinkedIn</Ext></p></div>
 <figure className="portrait"><img src="/img/me.webp" alt="Portrait of Mohammed Raza Khan"/><figcaption>B.Tech CSE, class of 2028</figcaption></figure></div>
 <section id="about" className="about"><h2 className="reveal">Curiosity, <em>translated</em> into creation.</h2><div className="reveal"><p className="statement">I learn by building, then finding out where it breaks.</p><p>I’m a third-year Computer Science undergraduate at GITS, Udaipur. Curiosity about AI/ML got me started, and my learning grew into data analytics, Python, data processing and software projects. Through internship and hands-on work I’ve explored how raw information is cleaned, transformed, analysed and visualised. I also enjoy building for the web, and I’m still discovering where these interests will take me.</p></div>
 <dl className="facts reveal">{[['Degree','B.Tech CSE'],['Graduating','2028'],['CGPA','8.64'],['Exploring','Data, AI/ML, APIs, web']].map(([a,b])=><div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></section>
 <section id="experience" className="exp"><Head n="01" t="Infotact Solutions"/><div className="time"><span className="rail"/><p className="idx">October 2026 to present</p><h3>Data Analytics Intern and Team Lead</h3><p>CareFlow, clinical pathway process mining. Selected by the team to lead its four members.</p>
 <details><summary>View experience details</summary><p>Objective: study patient journeys, process variants and repeated activities in synthetic emergency-department logs.</p><ul><li>Manage GitHub branches and pull requests, and take part in code reviews</li><li>Clean and standardise synthetic event logs with Python and Pandas</li><li>Work with BigQuery and dbt</li><li>Use PM4Py for process discovery and loop-back analysis</li><li>Work on dashboard and reporting workflows</li></ul></details></div></section>
 <section id="projects" className="work"><Head n="02" t="Selected Work." sub="Projects, experiments and ideas explored through code and data."/><div className="filters" role="group" aria-label="Filter projects">{['All','Data Analytics','AI/ML','Web Development','Backend & APIs','Creative Experiments'].map(c=><button key={c} aria-pressed={f===c} onClick={()=>setF(c)}>{c}</button>)}</div>
 <div className="grid">{projects.map((p,i)=><article key={p.name} hidden={f!=='All'&&!p.cat.includes(f)} className={'p'+i}><a className="visual reveal" href={'/work/'+slugs[i]} aria-label={'View case study: '+p.name}><Visual p={p}/><span>View case study</span></a><div><p className="idx">0{i+1} / {p.status}</p><h3>{p.name}</h3><p>{p.text}</p><p className="links"><a className="arrow" href={'/work/'+slugs[i]}>Case study</a>{p.live&&<Ext href={p.live}>Live demo</Ext>}{p.code&&<Ext href={p.code}>GitHub</Ext>}</p></div></article>)}</div></section>
 <section id="skills"><Head n="03" t="Tools I Explore." sub="A growing toolkit shaped by practical experimentation."/>{skills.map(([a,b],i)=><details className="skill reveal" key={a} open={i<3}><summary><span className="idx">0{i+1}</span>{a}</summary><ul>{b.split(/, (?![^(]*\))/).map(s=><li key={s}>{s}</li>)}</ul></details>)}</section>
 <section id="research" className="paper"><p className="idx">04 / Research presentation, ICMART-2026, Paper ID 103</p><h2 className="reveal">Privacy-Preserving Synthetic Tabular Data Generation: <em>A Survey of Modern Techniques</em></h2><p>Presented at college level.</p></section>
 <section id="academics" className="scores"><h2 className="reveal">Academic highlights</h2><dl>{[['8.64','CGPA, B.Tech CSE',''],['89.20','Class XII','%'],['86.60','Class X','%']].map(([n,l,u])=><div key={l}><dt data-n={n} data-s={u}>{n}{u}</dt><dd>{l}</dd></div>)}<div><dt>2028</dt><dd>Expected graduation</dd></div></dl></section>
 <section id="education"><Head n="05" t="Education"/><ol className="edu">{education.map(([a,b,c])=><li className="reveal" key={a}><span className="idx">{a}</span><h3>{b}</h3><p>{c}</p></li>)}</ol></section>
 <section id="certifications" className="creds"><Head n="06" t="Credentials"/><div className="certs">{certs.map(([a,b,c],i)=><button key={a} className="reveal" onClick={()=>setCert(i)}><img src={certPics[i][0]} alt={certPics[i][1]} loading="lazy"/><span className="idx">0{i+1} / {b}</span><strong>{a}</strong><small>{c}</small></button>)}</div></section>
 <Contact/></>}</main>
 <footer><strong>MRK</strong><span>© 2026 Mohammed Raza Khan, Udaipur. Still learning, still building.</span><p className="links"><Ext href={GH}>GitHub</Ext><Ext href={LI}>LinkedIn</Ext><a href="#top">Back to top</a></p></footer>
 {cert!==null&&<Modal onClose={()=>setCert(null)}><Gallery pics={certPics} start={cert}/></Modal>}</>}
