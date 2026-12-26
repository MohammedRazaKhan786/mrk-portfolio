import {useEffect,useState} from 'react'
export type Pic=[string,string]
export const slugs=['careflow','geopulse','cafe-aura','sillage','patient-management','breed-recognition']
const files=import.meta.glob('./shots/**/*.{jpg,jpeg,png,webp}',{eager:true,query:'?url',import:'default'}) as Record<string,string>
export const shots=(s:string):Pic[]=>Object.keys(files).filter(k=>k.startsWith(`./shots/${s}/`)).sort().map(k=>[files[k],k.split('/').pop()!.replace(/^\d+-|\.\w+$/g,'').replace(/-/g,' ')])
export function Gallery({pics,start=0}:{pics:Pic[];start?:number}){
 const [i,set]=useState(start),go=(d:number)=>set(x=>(x+d+pics.length)%pics.length)
 useEffect(()=>{const k=(e:KeyboardEvent)=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[])
 return <figure className="gallery"><img src={pics[i][0]} alt={pics[i][1]}/><figcaption><button onClick={()=>go(-1)}>Previous</button><span>{pics[i][1]}, {i+1} of {pics.length}</span><button onClick={()=>go(1)}>Next</button></figcaption></figure>}
export function Contact(){const [ok,set]=useState(''),m='mohammedrazakhan507@gmail.com'
 return <section id="contact"><p className="idx">Contact / Udaipur, Rajasthan, India</p><h2>Have something <em>interesting</em> in mind?</h2><p>I’m always interested in exploring technology, learning through projects and connecting around meaningful ideas.</p>
 <a className="mail arrow" href={'mailto:'+m}>{m}</a><p className="links"><button onClick={()=>navigator.clipboard.writeText(m).then(()=>set('Email copied'),()=>set('Copy failed, please select the address'))}>Copy email</button><a className="arrow" href="https://github.com/MohammedRazaKhan786" target="_blank" rel="noopener noreferrer">GitHub</a><a className="arrow" href="https://www.linkedin.com/in/mohammedraza-khan" target="_blank" rel="noopener noreferrer">LinkedIn</a></p><p role="status">{ok}</p></section>}
export function Intro(){
 const [show,set]=useState(()=>{try{return location.pathname==='/'&&!sessionStorage.getItem('mrk')&&!matchMedia('(prefers-reduced-motion: reduce)').matches}catch{return false}})
 const done=()=>{try{sessionStorage.setItem('mrk','1')}catch{}set(false)}
 useEffect(()=>{if(!show)return;const t=setTimeout(done,6400),k=(e:KeyboardEvent)=>e.key==='Escape'&&done();addEventListener('keydown',k);return()=>{clearTimeout(t);removeEventListener('keydown',k)}},[show])
 if(!show)return null
 return <div className="intro-screen" role="dialog" aria-label="Introduction"><div className="s1" aria-hidden="true"><span>M</span><span>R</span><span>K</span></div><div className="s2" aria-hidden="true"><span>Moh</span><span>Ra</span><span>Kh</span></div><div className="s3">Mohammed <em>Raza</em> Khan</div><p className="s4">Exploring technology through data, code and ideas.</p><button autoFocus onClick={done}>Skip intro</button></div>}
