import {projects} from './data'
import {shots,slugs,Gallery} from './ui'
const info:[string,string,string,string][]=[
['Team Lead of four','Emergency-department journeys vary, repeat and stall, and raw event logs hide where.','Discover process variants, loop-backs and bottlenecks in synthetic logs.','Synthetic data only. No clinical outcomes or hospital improvements are claimed.'],
['Infotact internship project, team of four','Nearby stores may share the same morning visitors.','Measure footfall, 500 m catchments and device-day overlap from synthetic pings.','In progress. Cloud execution is not verified as a production deployment, and a GPS presence is not a purchase.'],
['Independent concept and pitch, AI-assisted','A real Udaipur cafe, explored as a richer web experience.','Present the story, menu, photography and location with cinematic motion.','Not a confirmed paid engagement. The reservation form is a demo with no backend.'],
['Design and development','Fragrance choice is easier when it is explored by mood and occasion.','Build an editorial guide to eight masculine fragrances.','No public source repository.'],
['Learning project, considerably AI-assisted','Patient records and premium categories need validated inputs.','Practise REST APIs, validation and a prediction workflow.','Not production healthcare software.'],
['Team member: model, training, AI-assisted prototype UI','Identifying cattle and buffalo breeds can be hard for farmers.','Explore breed recognition with machine learning.','Academic hackathon project with no public link. No accuracy figures are claimed.']]
export default function Case({i}:{i:number}){
 const p=projects[i],s=shots(slugs[i]),n=(i+1)%projects.length,[role,problem,goal,limit]=info[i]
 return <article className="case"><header className={i<2?'chero dark':'chero'}><a className="arrow" href="/#projects">All work</a><p className="idx">0{i+1} / {p.cat.join(' / ')} / {p.status}</p><h1>{p.name}</h1><p>{p.text}</p></header>
 <div className="cbody"><dl className="rows">{[['My role',role],['Problem',problem],['Objective',goal]].map(([a,b])=><div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
 {s.length>0&&<><h2>Screens</h2><Gallery pics={s}/></>}
 {p.flow&&<><h2>Workflow</h2><ol className="flow">{p.flow.map(x=><li key={x}>{x}</li>)}</ol></>}
 <h2>Contributions and features</h2><ul>{p.points.map(x=><li key={x}>{x}</li>)}</ul>
 {p.tags.length>0&&i!==3&&<><h2>Technology</h2><p>{p.tags.join(', ')}</p></>}
 <h2>Limitations</h2><p>{limit}</p>
 <p className="links">{p.live&&<a className="arrow" href={p.live} target="_blank" rel="noopener noreferrer">Live demo</a>}{p.code&&<a className="arrow" href={p.code} target="_blank" rel="noopener noreferrer">GitHub</a>}</p></div>
 <a className="next arrow" href={'/work/'+slugs[n]}><small>Next project</small>{projects[n].name}</a></article>}
