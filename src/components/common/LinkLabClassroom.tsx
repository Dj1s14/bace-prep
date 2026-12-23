import React, {useEffect, useRef, useState} from 'react';
import { Trophy } from 'lucide-react';
import { getSupabase } from '../../lib/supabase';

type Room = {id:string; name:string; period:string};
type Task = {id:string; classId:string; board:number; race:boolean; closed:boolean; date:string; count:number; score:number|null; started:string|null};
type Summary = {staff:boolean; classes:Room[]; tasks:Task[]};
type Report = {roster:{name:string;score:number|null;started:string|null;completed:string|null;misses:number;hints:number}[];ranking:{alias:string;mine:boolean;score:number}[]};
type Entry = [string,string,string,string];
const button='rounded-lg border border-slate-300 px-3 py-2 font-semibold bg-white text-slate-800 hover:bg-slate-100 disabled:opacity-50';
const primary='rounded-lg bg-teal-700 px-4 py-2 font-bold text-white hover:bg-teal-800 disabled:opacity-50';
const field='block w-full rounded-lg border border-slate-300 bg-white p-2 mt-1 text-slate-900';
async function rpc(op:string,payload:Record<string,unknown>={}){
  const client=getSupabase();
  if(!client) throw new Error('Sign in to BACE Prep to use classroom activities.');
  const {data,error}=await client.rpc('linklab_classroom',{op,payload});
  if(error) throw new Error(error.message);
  return data;
}

export function LinkLabClassroom(){
 const dialog=useRef<HTMLDialogElement>(null);
 const [open,setOpen]=useState(false);
 return <>
  <button type="button" onClick={()=>{setOpen(true);dialog.current?.showModal()}}
    className="flex items-center gap-3 text-sm text-left font-semibold text-amber-200 w-full hover:bg-slate-800 px-3 py-3 rounded-lg">
    <Trophy className="h-5 w-5 shrink-0"/>LinkLab Classroom
  </button>
  <dialog ref={dialog} aria-label="LinkLab Classroom" onClose={()=>setOpen(false)}
    className="fixed inset-0 m-auto h-dvh max-h-dvh w-full max-w-5xl bg-slate-50 text-slate-900 backdrop:bg-slate-950/70 sm:h-[94dvh] sm:rounded-2xl p-0 overflow-hidden text-left text-sm font-normal">
    {open&&<Classroom close={()=>dialog.current?.close()}/>}
  </dialog>
 </>
}

function Classroom({close}:{close:()=>void}){
 const [data,setData]=useState<Summary|null>(null);
 const [catalog,setCatalog]=useState<Entry[]>([]);
 const [room,setRoom]=useState(''),[race,setRace]=useState(false);
 const [collection,setCollection]=useState('PBS'),[level,setLevel]=useState('Beginner'),[topic,setTopic]=useState(''),[choice,setChoice]=useState(0);
 const [busy,setBusy]=useState(false),[msg,setMsg]=useState('');
 const [report,setReport]=useState<{task:Task;data:Report}|null>(null);
 const [game,setGame]=useState<{task:Task;attempt:string}|null>(null);
 const frame=useRef<HTMLIFrameElement>(null);
 const working=useRef(false);
 async function perform(fn:()=>Promise<void>){
  if(working.current)return;
  working.current=true;setBusy(true);setMsg('');
  try{await fn()}catch(e){setMsg(e instanceof Error?e.message:'Connection failed. Please retry.')}
  finally{working.current=false;setBusy(false)}
 }
 async function reload(){
  const summary:Summary=await rpc('list');
  setData(summary);setRoom(old=>summary.classes.some(c=>c.id===old)?old:summary.classes[0]?.id||'');
 }
 async function init(){
  const res=await fetch('./linklab/catalog.json');
  if(!res.ok)throw new Error('Board list unavailable. Please refresh.');
  setCatalog(await res.json());await reload();
 }
 useEffect(()=>{void perform(init)},[]);
 useEffect(()=>{
  if(!game)return;
  const receive=(e:MessageEvent)=>{
   const v=e.data;
   if(e.origin!==location.origin||e.source!==frame.current?.contentWindow||v?.kind!=='linklab-finish'||v.task!==game.attempt||v.board!==game.task.board)return;
   void perform(async()=>{
    const r=await rpc('finish',{task:game.task.id,attempt:game.attempt,masks:v.masks,hints:v.hints});
    setGame(null);setMsg('Submitted. Your score is '+r.score+'/100.');await reload();
   });
  };
  window.addEventListener('message',receive);
  return ()=>window.removeEventListener('message',receive);
 },[game]);
 const describe=(n:number)=>'#'+n+' · '+(catalog[n-1]?.join(' · ')||'LinkLab');
 const available=catalog.map((entry,i)=>({entry,n:i+1})).filter(({entry:e})=>e[0]===collection&&e[2]===level);
 const topics=[...new Set(available.map(x=>x.entry[1]))];
 const filtered=available.filter(x=>x.entry[1]===(topic||topics[0]));
 const board=choice||filtered[0]?.n;
 const tasks=data?.tasks.filter(t=>t.classId===room)||[];
 const results=(task:Task)=>perform(async()=>setReport({task,data:await rpc('results',{task:task.id})}));
 return <div className="flex h-full flex-col">
 <header className="flex flex-wrap items-center gap-2 bg-slate-900 text-white px-4 py-3">
  <h2 className="mr-auto font-bold text-lg">LinkLab Classroom</h2>
  {game||report?<button className={button} disabled={busy} onClick={()=>{setGame(null);setReport(null);setMsg('');void perform(reload)}}>Assignments</button>:
  <button className={button} disabled={busy} onClick={()=>perform(init)}>Refresh</button>}
  <button className={button} disabled={busy} onClick={close}>Close</button>
 </header>
 {(msg||busy)&&<div role="status" className="bg-amber-50 p-3 font-medium text-slate-900">{busy?'Connecting…':msg}</div>}
 {game?<iframe className="min-h-0 w-full flex-1 border-none" title="Assigned LinkLab board" ref={frame}
 src={'./linklab/?attempt='+game.attempt+'#board-'+game.task.board} referrerPolicy="no-referrer"/>:
 <div className="overflow-y-auto p-4 sm:p-6 space-y-4">
 {report?<><div className="flex gap-3 items-center"><h3 className="mr-auto text-base font-bold">{describe(report.task.board)}</h3><button className={button} onClick={()=>results(report.task)}>Refresh results</button></div>
 {report.task.race&&<section className="bg-white border border-slate-200 rounded-xl p-4">
 <h3 className="font-bold text-lg mb-2">Class leaderboard</h3>
 {report.data.ranking.length===0&&<p>No submissions yet.</p>}
 {report.data.ranking.map((r,i)=><div key={i} className="flex gap-3 border-t border-slate-100 py-2"><strong>#{report.data.ranking.findIndex(row=>row.score===r.score)+1}</strong>
 <span className="mr-auto">{r.alias}{r.mine?' (you)':''}</span><b>{r.score}/100</b></div>)}
 </section>}
 {data?.staff&&<section className="bg-white border border-slate-200 rounded-xl p-4">
 <h3 className="font-bold text-lg">Completion · {report.data.roster.filter(s=>s.completed).length} of {report.data.roster.length}</h3>
 {report.data.roster.map((s,i)=><div key={i} className="border-t border-slate-100 py-3 flex flex-wrap justify-between gap-2">
 <strong>{s.name}</strong><span>{s.completed?s.score+'/100 · '+s.misses+' misses · '+s.hints+' hints · '+new Date(s.completed).toLocaleString():s.started?'In progress':'Not started'}</span></div>)}
 </section>}</>:data&&<>
 <p className="text-slate-600">{data.staff?'Assign one board at a time. Only your class sees a competition, and student names stay off the leaderboard.':'Open a board here and select Submit to class when you finish. Your first submission counts. Competitions display player aliases.'} Game scores do not change BACE mastery.</p>
 {data.classes.length===0?<p>No class connected to this account.</p>:<>
 <label className="block font-bold">Class<select className={field} value={room} onChange={e=>{setRoom(e.target.value);setMsg('')}}>
 {data.classes.map(c=><option key={c.id} value={c.id}>{c.name} · {c.period}</option>)}</select></label>
 {data.staff&&<section className="bg-white rounded-xl p-4 border border-slate-200 space-y-3">
 <h3 className="text-lg font-bold">New assignment</h3>
 <div className="grid gap-3 sm:grid-cols-2">
 <label>Collection<select className={field} value={collection} onChange={e=>{setCollection(e.target.value);setTopic('');setChoice(0);if(e.target.value==='Original')setLevel('Intermediate')}}>
 {[...new Set(catalog.map(e=>e[0]))].map(v=><option key={v}>{v}</option>)}</select></label>
 <label>Difficulty<select className={field} value={level} onChange={e=>{setLevel(e.target.value);setChoice(0);setTopic('')}}>
 {['Beginner','Intermediate','Advanced'].filter(v=>catalog.some(e=>e[0]===collection&&e[2]===v)).map(v=><option key={v}>{v}</option>)}</select></label>
 <label>Topic<select className={field} value={topic||topics[0]||''} onChange={e=>{setTopic(e.target.value);setChoice(0)}}>{topics.map(v=><option key={v}>{v}</option>)}</select></label>
 <label>Board<select className={field} value={board||''} onChange={e=>setChoice(Number(e.target.value))}>{filtered.map(x=><option key={x.n} value={x.n}>#{x.n} · {x.entry[3]}</option>)}</select></label></div>
 <label className="flex gap-2 items-center"><input type="checkbox" checked={race} onChange={e=>setRace(e.target.checked)}/>Class competition with a leaderboard</label>
 <div className="flex items-center gap-4"><a target="_blank" rel="noopener noreferrer" className="underline" href={'./linklab/#board-'+board}>Preview board</a>
 <button disabled={!board||!room||busy} className={primary} onClick={()=>perform(async()=>{await rpc('assign',{classId:room,board,race});setMsg('Board #'+board+' assigned.');await reload()})}>Assign to class</button></div></section>}
 <h3 className="text-lg font-bold">Assignments</h3>
 {!tasks.length&&<p>No LinkLab assignments yet.</p>}
 {tasks.map(t=><section key={t.id} className="bg-white rounded-xl p-4 space-y-2 border border-slate-200">
 <p className="text-xs font-semibold text-teal-800">{t.race?'Competition':'Practice'} · {new Date(t.date).toLocaleString()} · {t.closed?'Closed':'Open'}</p>
 <h4 className="font-bold text-base">{describe(t.board)}</h4>
 <p>{data.staff?t.count+' submitted':t.score!=null?'Submitted · '+t.score+'/100':t.started?'In progress':'Not started'}</p>
 <div className="flex flex-wrap gap-2">
 {!data.staff&&!t.closed&&t.score==null&&<button className={primary} disabled={busy} onClick={()=>perform(async()=>{const r=await rpc('start',{task:t.id});setGame({task:t,attempt:r.attempt})})}>{t.started?'Resume':'Start'}</button>}
 {(data.staff||t.race)&&<button className={button} onClick={()=>results(t)}>{data.staff?'View results':'Leaderboard'}</button>}
 {data.staff&&<button className={button} disabled={busy} onClick={()=>perform(async()=>{await rpc('toggle',{task:t.id,closed:!t.closed});await reload()})}>{t.closed?'Reopen':'Close assignment'}</button>}
 </div></section>)}
 </>}</>}
 </div>}
 </div>
}
