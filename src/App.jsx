import {useEffect,useState} from 'react'
import {img,menu,projects,steps,stock} from './data'
import {Progress,Statement,Film} from './Extra'
import {Gallery,Compare} from './Show'
import {Hero,Programs,Materials,Projects,Explorer,Faq} from './Rich'
import Footer from './Footer'
import Logo from './Logo'
import Intro from './Intro'
import Banner from './Banner'
const route=()=>location.hash.slice(1).replace(/^join$/,'contact')
const Pic=({src,className})=><img src={src} alt="" loading="lazy" className={className} onError={e=>{e.currentTarget.onerror=null;e.currentTarget.src=img.a}}/>
const Btn=({href='#contact',children,light})=><a href={href} className={`inline-flex items-center gap-2 rounded-full px-7 py-3 font-semibold shadow-lg transition hover:-translate-y-1 ${light?'bg-white text-ink':'bg-brand text-white hover:bg-brand-dark'}`}>{children} <span>↗</span></a>
const Sec=({id,title,text,children})=><section id={id} className="reveal scroll-mt-28 mx-auto max-w-7xl px-5 py-20"><div className="mx-auto mb-12 max-w-2xl text-center"><h2 className="text-4xl font-extrabold tracking-tight md:text-5xl">{title}</h2>{text&&<p className="mt-4 text-slate-600">{text}</p>}</div>{children}</section>

function Nav({r}){const[o,setO]=useState(false);const[y,setY]=useState(false)
useEffect(()=>{const f=()=>setY(scrollY>20);f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[])
const side=y?'xl:invisible xl:opacity-0':''
const item='block rounded-full px-3 py-2 transition hover:bg-mist hover:text-ink'
const link=([l,h])=><a key={h} href={'#'+h} aria-current={(r||'home')===h?'page':undefined} className={`${item} ${(r||'home')===h?'text-ink':''}`}>{l}</a>
return <header className="sticky top-0 z-50" onClick={e=>e.target.closest('a')&&setO(false)}><div className="relative mx-auto flex h-20 max-w-[88rem] items-center justify-between gap-4 px-5">
<a href="#home" aria-label="IDoSTEM home" className={`rounded-full px-3 py-2 transition-all ${y?'max-xl:bg-white max-xl:shadow-lg':''} ${side}`}><Logo/></a>
<button className="rounded-full border bg-white px-5 py-2 text-sm font-semibold xl:hidden" aria-expanded={o} onClick={()=>setO(!o)}>{o?'Close':'Menu'}</button>
<div className={`${o?'flex':'hidden'} absolute inset-x-0 top-full max-h-[75vh] flex-col overflow-y-auto border-b bg-white p-5 text-sm font-semibold text-ink/60 xl:static xl:flex xl:flex-1 xl:flex-row xl:items-center xl:justify-between xl:overflow-visible xl:border-0 xl:bg-transparent xl:p-0`}>
<nav className="flex flex-col gap-1 xl:mx-auto xl:flex-row xl:items-center xl:rounded-full xl:border xl:bg-white xl:p-1.5 xl:shadow-lg xl:shadow-ink/10">
{link(['Home','home'])}{menu.map(([n,items])=><div key={n} className="group relative"><button className={item+' flex items-center gap-2'}>{n}<i className="mb-1 size-1.5 rotate-45 border-b-2 border-r-2 border-current"/></button><div className="xl:invisible xl:absolute xl:left-0 xl:top-full xl:pt-3 xl:opacity-0 xl:transition-all xl:group-hover:visible xl:group-hover:opacity-100 xl:group-focus-within:visible xl:group-focus-within:opacity-100"><div className="xl:w-72 xl:rounded-2xl xl:border xl:bg-white xl:p-2 xl:shadow-xl xl:shadow-ink/10">{items.map(([l,h])=><a key={h} href={'#'+h} className="block rounded-xl px-4 py-2.5 transition hover:bg-mist hover:text-brand">{l}</a>)}</div></div></div>)}
{link(['Events','events'])}{link(['Contact','contact'])}
<a href="#contact" className="rounded-full bg-ink px-5 py-2.5 text-center text-white shadow-md transition hover:bg-brand xl:ml-4">Book a demo</a></nav>
<div className={`flex flex-col gap-1 transition-all xl:flex-row ${side}`}>{link(['Careers','careers'])}<a href="https://idostem.com/portal/" className={item}>Sign in</a></div></div></div></header>}

const Ticket=({c,title,rows})=><div className={`${c} rounded-3xl p-8 text-white transition duration-300 hover:-translate-y-3 hover:rotate-1`}><h3 className="mb-6 text-3xl font-bold">{title}</h3>{rows.map(t=><p key={t} className="mb-3 rounded-full bg-white/25 px-5 py-2">{t}</p>)}</div>
const B={why:<section id="why-stem" className="reveal scroll-mt-28 mx-auto max-w-7xl px-5 py-24"><h2 className="text-3xl leading-snug tracking-tight md:text-5xl">IDoSTEM brings robotics into your school. <span className="text-slate-400">Students build robots, test sensors and present projects, growing critical thinking, creativity and teamwork.</span></h2>
<div className="mt-12 grid gap-4 md:grid-cols-3"><div className="relative min-h-80 overflow-hidden rounded-3xl"><Pic src={stock.student} className="absolute size-full object-cover"/><div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white p-5"><b className="text-4xl">1–12</b><p>Grades we teach</p></div></div>
<div className="rounded-3xl bg-mist p-8"><p>Robo Spark exhibition</p><b className="text-6xl">17+</b><p className="mt-16 text-2xl">Student-built projects solving everyday problems.</p></div>
<div className="grid gap-4"><div className="rounded-3xl bg-mist p-8"><p>Teaching method</p><b className="text-5xl">5 steps</b></div><div className="flex items-center justify-between rounded-3xl bg-brand p-6 text-white"><b className="text-2xl">Free labs*</b><a href="#schools" className="rounded-xl bg-tint px-4 py-2 text-ink">See terms ↗</a></div></div></div></section>,
schools:<Sec id="schools" title="Free school innovation labs" text="*Lab facilities are free of cost to schools, subject to agreed school terms."><div className="grid gap-4 md:grid-cols-4"><div className="relative min-h-96 overflow-hidden rounded-3xl md:row-span-2"><Pic src={stock.code} className="absolute size-full object-cover"/><p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white p-6 pt-20 text-2xl font-bold">Dedicated STEM space</p></div><div className="rounded-3xl bg-tint p-8"><b className="text-6xl">01</b><p>MoU and planning: grades, class size, costs and timetable.</p></div><div className="rounded-3xl border bg-white p-8 md:col-span-2"><b className="text-6xl">02</b><p>Lab setup: worktables, test kits and safety review with staff.</p></div><div className="rounded-3xl bg-tint p-8 md:col-span-2"><b className="text-6xl">03</b><p className="mb-6">Mentor-led training: builds, testing and an exhibition.</p><Btn light>Request a proposal</Btn></div><div className="rounded-3xl bg-tint p-8"><b className="text-6xl">🛡️</b><p>Safety is reviewed before students start.</p></div></div></Sec>,
partners:<section id="partners" className="reveal scroll-mt-20 mx-auto max-w-6xl px-5 py-24"><div className="overflow-hidden rounded-3xl bg-ink p-7 text-white md:p-12"><h2 className="max-w-2xl text-3xl md:text-5xl">Partner schools across North Maharashtra</h2><ul className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/15 md:grid-cols-3">{['Dhule','Shahada','Shirpur','Nandurbar','Jalgaon','Parola'].map(c=><li key={c} className="bg-ink px-6 py-8 text-2xl font-semibold"><i className="mb-4 block h-0.5 w-8 bg-accent"/>{c}</li>)}</ul></div></section>,
trainers:<Sec id="trainers" title="Trainers and training support" text="Simple explanations, live demonstrations and step-by-step project support."><div className="grid grid-cols-2 gap-5 md:grid-cols-4">{[img.g,img.b,img.d,img.arm].map(p=><Pic key={p} src={p} className="aspect-square w-full rounded-full object-cover grayscale transition duration-500 hover:scale-105 hover:grayscale-0"/>)}</div></Sec>,
method:<Sec id="methodology" title="Teaching methodology"><ol className="grid gap-3 rounded-[2rem] bg-mist p-3 md:grid-cols-5">{steps.map(([t,d],i)=><li key={t} className="rounded-3xl bg-white p-6 transition hover:-translate-y-3 hover:bg-ink hover:text-white"><b className="text-5xl">{i+1}</b><h3 className="mt-10 font-bold">{t}</h3><p className="text-sm">{d}</p></li>)}</ol></Sec>,
miles:<Sec id="achievements" title="Milestones and DPIIT recognition"><div className="grid gap-8 text-center md:grid-cols-3">{[['Mar 2026','Company incorporated'],['Oct 2026','Robo Spark exhibition'],['Nov 2026','DPIIT recognition, DIPP291516']].map(([a,b])=><div key={a}><b className="text-5xl">↑ {a}</b><p className="mt-3 text-slate-600">{b}</p></div>)}</div></Sec>,
robo:<Sec id="robo-spark" title="Robo Spark exhibition" text="Vasantrao Naik School, Shahada. Classes 5 to 12, covered by Deshonnati."><Pic src="/1774160077073.jpg" className="h-[28rem] w-full rounded-3xl object-cover"/></Sec>}
const pages={
'why-stem':['Programs','Learning by building','Why robotics belongs in every school day.',()=>B.why],
programs:['Programs','Build, mentor, present','A lab, a trainer and a stage, working as one program.',Programs],
'learning-materials':['Programs','Read it, then build it','Books and activities matched to each grade.',Materials],
projects:['Programs','Ideas that move','Working models students design, assemble and test.',()=><><Projects/><Explorer/></>],
partners:['For schools','Growing with our schools','Schools across North Maharashtra.',()=>B.partners],
schools:['For schools','A lab on your campus','Plan an innovation lab with the model that suits your school.',()=><>{B.schools}<Compare/><Faq/></>],
trainers:['For schools','Guidance at every step','Trainers who explain, demonstrate and support.',()=>B.trainers],
methodology:['For schools','From curiosity to confidence','How each session is taught.',()=>B.method],
achievements:['Achievements','Our journey so far','Company milestones and DPIIT recognition.',()=>B.miles],
'robo-spark':['Achievements','Students on stage','Highlights from the Robo Spark exhibition.',()=><>{B.robo}<Film/></>],
gallery:['Achievements','Moments from our labs','Students building, testing and presenting.',Gallery]}

function SectionPage({id}){const[group,title,text,Body]=pages[id]
return <><Banner key={id} crumb={group} word={{Programs:'Programs','For schools':'Schools',Achievements:'Journey'}[group]} title={title} text={text}/><Body/>
<nav aria-label={'More in '+group} className="mx-auto grid max-w-7xl gap-3 px-5 py-16 md:grid-cols-3">{menu.flatMap(([,l])=>l).filter(([,h])=>h!==id&&pages[h][0]===group).slice(0,3).map(([l,h])=><a key={h} href={'#'+h} className="rounded-3xl border bg-white p-6 transition hover:-translate-y-1 hover:border-brand hover:shadow-xl"><span className="text-sm text-slate-500">{group}</span><b className="mt-2 block text-lg">{l}</b></a>)}</nav></>}

function Home(){return <>
<Hero/>

<Statement/>
{B.why}
<Programs/>
<Materials/>
<Projects/>
<Explorer/>
<Film/>
{B.schools}
<Compare/>
{B.partners}
{B.trainers}
{B.method}
{B.miles}
{B.robo}
<Faq/>
<Gallery/></>}

const info={events:['Events','Exhibitions and STEM marathons.',stock.team,['Your name','Email']],
careers:['Careers','Help students learn by building.',stock.code,['Your name','Phone','Your experience']],
contact:['Contact','We are ready to answer your questions.',stock.circuit,['Full name','School name','Phone','Subject','Message']]}
const extra={events:[['Robo Spark, Shahada','Held in October 2026 with 17 student-built projects.'],['STEM marathons','Ask to be told when dates are announced.'],['Workshops and camps','Get updates about camps, competitions and trial kits.']],
careers:[['Simplify concepts','Explain ideas in clear, relatable language.'],['Guide projects','Help students design, assemble and test.'],['Track progress','Assess understanding and give feedback.']],
contact:[['Call','+91 91309 18799'],['Email','info@idostem.com'],['Office','218 Near Shree Swami Samarth Mandir, Nandarkheda, Shahada 425422']]}

function Page({id}){const[title,text,pic,fields]=info[id]
const send=e=>{e.preventDefault();location.href=`mailto:info@idostem.com?subject=${encodeURIComponent(title+' enquiry')}&body=${encodeURIComponent([...new FormData(e.target)].map(x=>x.join(': ')).join('\n'))}`}
const input='mt-1 w-full border-b border-ink/15 bg-transparent py-3 font-normal outline-none transition focus:border-brand'
const info2=id==='contact'?[...extra[id],['Areas we serve','Dhule, Shahada, Shirpur, Nandurbar, Jalgaon and Parola']]:extra[id]
return <><Banner key={id} crumb={title} word={{contact:'Contact',events:'Events',careers:'Careers'}[id]} title={title} text={text}/>
<div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-2 lg:gap-20"><div><p className="font-semibold text-brand">Get in touch</p><h2 className="mt-4 max-w-lg text-4xl leading-tight md:text-5xl">{({contact:'We are ready to answer your questions',events:'Come and see what students build',careers:'Help students learn by building'})[id]}</h2><p className="mt-5 max-w-md text-slate-600">Share a few details and our team will take it from there.</p><dl className="mt-10 grid gap-8 sm:grid-cols-2">{info2.map(([t,d])=><div key={t} className="border-t pt-5"><dt className="text-lg font-bold">{t}</dt><dd className="mt-2 break-words text-slate-600">{t==='Call'?<a href="tel:+919130918799">{d}</a>:t==='Email'?<a href={'mailto:'+d}>{d}</a>:d}</dd></div>)}</dl></div>
<form key={id} onSubmit={send} className="self-start rounded-[2rem] bg-mist p-8 md:p-12"><h3 className="text-2xl">Send us a message</h3><p className="mb-8 mt-2 text-sm text-slate-600">This opens a ready-made email draft for you to send.</p><div className="space-y-5">{fields.map(f=>{const long=/Message|experience/.test(f);return <label key={f} className="block text-sm font-semibold text-slate-500">{f}{long?<textarea name={f} rows={4} required className={input}/>:<input name={f} type={f==='Email'?'email':f==='Phone'?'tel':'text'} required={f!=='School name'} className={input}/>}</label>})}</div><button className="mt-8 rounded-full bg-ink px-8 py-4 font-semibold text-white transition hover:bg-brand">Send a message →</button></form></div>
{id==='contact'&&<iframe title="Shahada map" src="https://maps.google.com/maps?q=Shahada%20Nandurbar&output=embed" loading="lazy" className="mx-3 mb-5 h-[28rem] w-[calc(100%-1.5rem)] rounded-[2.5rem] grayscale md:mx-5 md:w-[calc(100%-2.5rem)]"/>}</>}

export default function App(){const[r,setR]=useState(route)
useEffect(()=>{const f=()=>setR(route());addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[])
useEffect(()=>{const el=document.getElementById(r);el&&!info[r]&&!pages[r]?el.scrollIntoView():scrollTo(0,0)
const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('seen')),{threshold:0});document.querySelectorAll('.reveal').forEach(x=>o.observe(x));return()=>o.disconnect()},[r])
return <div className="font-sans text-ink"><Intro/><Progress/><Nav r={r}/><main key={info[r]||pages[r]?r:'home'}>{info[r]?<Page id={r}/>:pages[r]?<SectionPage id={r}/>:<Home/>}</main>
<Footer/></div>}
