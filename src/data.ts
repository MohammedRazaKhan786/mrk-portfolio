export type Project={name:string;cat:string[];status:string;text:string;tags:string[];points:string[];live?:string;code?:string;img?:string;flow?:string[];need?:string;big?:boolean}
const gh='https://github.com/MohammedRazaKhan786/'
export const projects:Project[]=[
{name:'CareFlow: clinical pathway process mining',cat:['Data Analytics'],status:'Infotact internship, Team Lead',big:true,
text:'Analyses synthetic Emergency Department event logs to follow patient journeys, find process variants and bottlenecks, and study repeated activities.',
tags:['Python','Pandas','BigQuery','dbt','PM4Py','FastAPI','React','TypeScript','Vite','Recharts'],
points:['Synthetic event logs with controlled data-quality issues, then cleaning and validation','BigQuery warehouse with dbt transformations and data-quality tests','Directly-Follows Graphs, process variants and loop-back analysis in PM4Py','Web dashboard in React and FastAPI; Power BI was an earlier dashboard artifact','Loop-backs: 40% configured in the simulator, 38.4% observed in the cleaned log','The web dashboard reads CSV data; it does not query BigQuery directly'],
flow:['Synthetic event logs','Pandas cleaning','BigQuery + dbt','PM4Py discovery','FastAPI + React'],live:'https://clinical-pathway-process-mining.vercel.app/#/scenario'},
{name:'GeoPulse: hyper-local retail mobility',cat:['Data Analytics'],status:'In progress',big:true,
text:'A Jaipur retail scenario using synthetic GPS pings to study footfall, 500 m store catchments and customer overlap between nearby stores.',
tags:['Synthetic GPS data','Geospatial joins','Footfall analysis'],
points:['World Trade Park, Pink Square, MGF Metropolitan, Triton and Mall of Jaipur','Committed 10,000-ping sample; a 5,000,000-ping profile is specified','30% Store A/B overlap is a synthetic target: device-date pairs seen at both in the morning, over Store A','Date and store selection, time playback, footfall and daily breakdown','Device-day overlap and cannibalisation analysis','Documented stack: Python, PySpark, Apache Sedona, Snowflake, dbt, Airflow, React, Kepler.gl','The local demo uses sample data. Cloud execution is not verified as a production deployment.'],
flow:['Synthetic GPS pings','500 m catchments','Spatial join','Overlap analysis','Map exploration']},
{name:'Cafe Aura',cat:['Web Development','Creative Experiments'],status:'Concept website',img:'cafe',
text:'A pitch website for a real Udaipur cafe, built with significant AI assistance.',
tags:['HTML','CSS','JavaScript','GSAP','Vercel'],points:['Animated hero, story, menu highlights and gallery','Responsive navigation and location details','The reservation form is a demo and has no backend'],live:'https://cafe-aura-udaipur.vercel.app/',code:gh+'cafe-aura'},
{name:'Sillage',cat:['Web Development','Creative Experiments'],status:'Live',need:'Sillage screenshot pending',
text:'An editorial guide to masculine perfumery: eight curated fragrances, explored by family, mood and occasion.',
tags:['Editorial design','Interaction design'],points:['Dior, Chanel, Creed, Tom Ford, Yves Saint Laurent, Giorgio Armani, Versace and Paco Rabanne','Brand collection, recommendations and editorial picks','Notes, intensity, longevity and sillage for each fragrance'],live:'https://helpful-faun-881f5a.netlify.app/'},
{name:'Patient API and premium predictor',cat:['Backend & APIs','AI/ML'],status:'Learning project',
text:'A patient-record API and an insurance premium category predictor, developed with considerable AI assistance. Not a production healthcare system.',
tags:['Python','FastAPI','Pydantic','Streamlit'],points:['CRUD operations, BMI calculation and health categories','Model-backed prediction through an API and Streamlit interface'],code:gh+'patient_proj'},
{name:'Cattle and buffalo breed recognition',cat:['AI/ML'],status:'Smart India Hackathon team project',
text:'A machine-learning approach to help farmers identify cattle and buffalo breeds.',
tags:['Python','Machine learning'],points:['I worked with the recognition model and took part in training','I built a prototype interface using AI-assisted tools']}]
export const skills:[string,string][]=[
['Programming','Python, C++, C, SQL'],['Data analytics','Data cleaning, preprocessing, EDA, transformation, event log processing, visualisation, Excel'],
['Python libraries','NumPy, Pandas, Matplotlib, Seaborn'],['Machine learning','Fundamentals, linear regression, model training'],
['Databases and data','MySQL, DBMS fundamentals, Power BI (project exposure)'],['Tools','Git, GitHub, VS Code, Jupyter Notebook, HTML, CSS'],
['Core concepts','Data structures and algorithms (C++), object-oriented programming, problem solving']]
export const education=[['2024 to 2028 (expected)','B.Tech, Computer Science and Engineering','Geetanjali Institute of Technical Studies, Udaipur. CGPA 8.64'],['Class XII','Guru Nanak Public Senior Secondary School','89.20%'],['Class X','Guru Nanak Public Senior Secondary School','86.60%']]
export const certs=[['Artificial Intelligence and Machine Learning','GRRAS Solutions Pvt. Ltd.','15 May to 30 June 2026. Completed with Distinction'],['30 Days MasterClass in Data Analytics','NoviTech R&D Pvt. Ltd.','2 September to 9 October 2026. Certificate of Completion'],['Google Cloud Study Jams Labs 2025','Google Developer Groups on Campus, GITS','Certificate of Completion'],['Data Analytics Using Power BI','Tech Tip 24','13 September 2026. Beginner workshop, Certificate of Participation']]
