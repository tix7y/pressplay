import React, { useEffect, useState } from "react";
import { BottomSheet } from "../components/ui/BottomSheet.jsx";
import { TabBar } from "../components/ui/TabBar.jsx";
import { ScreenTransition } from "../components/ui/MotionPrimitives.jsx";
import { hapticForConfirmation, hapticForPress } from "../lib/motion.js";
import { getTelegramWebApp } from "../lib/telegram.js";

const MODES = [{ id:"silence", label:"Тишина", hint:"без спешки" },{ id:"loop", label:"Луп", hint:"мягкий ритм" },{ id:"night", label:"Ночь", hint:"глубокая пауза" }];
const KEY = "cup-protocol.sessions.v1";
const readLog = () => { try { const data = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(data) ? data : []; } catch { return []; } };
const clock = n => `${String(Math.floor(n/60)).padStart(2,"0")}:${String(n%60).padStart(2,"0")}`;
const dateText = d => new Date(d).toLocaleDateString("ru-RU",{day:"2-digit",month:"short",year:"numeric"});

function CupMark() {
  const [imageFailed,setImageFailed] = useState(false);
  return <div className="cup-mark" aria-label="CUP logo">{!imageFailed ? <img src="/cup-logo.svg" alt="" onError={()=>setImageFailed(true)}/> : <svg viewBox="0 0 120 120" role="img" aria-label="Чашка"><path d="M24 42h62v27a26 26 0 0 1-26 26H50a26 26 0 0 1-26-26V42Z M86 49h7a14 14 0 0 1 0 28h-9M34 105h51M42 29c-8-8 7-10 0-19m22 19c-8-8 7-10 0-19" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round"/></svg>}</div>;
}

export default function CupProtocol() {
  const [tab,setTab] = useState("core"), [mode,setMode] = useState("silence");
  const [duration,setDuration] = useState(15), [remaining,setRemaining] = useState(900);
  const [running,setRunning] = useState(false), [log,setLog] = useState(readLog);
  const [sheet,setSheet] = useState(false), [last,setLast] = useState(null);
  const selected = MODES.find(m=>m.id===mode) || MODES[0];
  const total = log.reduce((sum,item)=>sum+item.minutes,0);
  const latest = last || log[0] || null;
  const deepLink = window.location.origin + window.location.pathname;

  function finish(minutes=duration, sessionMode=mode) {
    const entry={id:`cup-${Date.now()}`,mode:sessionMode,minutes,date:new Date().toISOString()};
    setLog(previous=>{const next=[entry,...previous].slice(0,100);try{localStorage.setItem(KEY,JSON.stringify(next));}catch{}return next;});
    setLast(entry); hapticForConfirmation("cup-session-finished");
  }
  useEffect(()=>{setRemaining(duration*60);},[duration]);
  useEffect(()=>{
    if(!running)return;
    const id=window.setInterval(()=>setRemaining(value=>{
      if(value<=1){window.clearInterval(id);setRunning(false);finish(duration,mode);return 0;}
      return value-1;
    }),1000);
    return ()=>window.clearInterval(id);
  },[running,duration,mode]);

  function stop(){if(!running)return;setRunning(false);const elapsed=Math.max(1,Math.round((duration*60-remaining)/60));finish(elapsed);setRemaining(duration*60);}
  function share(){
    const summary=latest ? `CUP // PROTOCOL · ${latest.minutes} MIN · ${MODES.find(m=>m.id===latest.mode)?.label} · ${dateText(latest.date)}` : "CUP // PROTOCOL — моя пауза начинается здесь.";
    const url=`https://t.me/share/url?url=${encodeURIComponent(deepLink)}&text=${encodeURIComponent(summary)}`;
    const webApp=getTelegramWebApp(); if(webApp?.openTelegramLink)webApp.openTelegramLink(url);else window.open(url,"_blank","noopener,noreferrer");
  }
  function clearLog(){setLog([]);setLast(null);try{localStorage.removeItem(KEY);}catch{}}
  const tabs=[{id:"core",label:"Core"},{id:"card",label:"Card"},{id:"log",label:"Log"}];

  return <main className="cup-app">
    <header className="cup-topbar"><span className="cup-wordmark">CUP <i>//</i> PROTOCOL</span><span className="cup-status"><b/> PERSONAL SPACE</span></header>
    <ScreenTransition transitionKey={tab}>
      {tab==="core" && <section className="cup-screen cup-core">
        <div className="cup-kicker">01 / THE DAILY PAUSE</div>
        <div className={`cup-hero-mark ${running?"is-running":""}`}><CupMark/></div>
        <h1>Make room<br/><em>for a moment.</em></h1>
        <p className="cup-lead">Небольшая пауза. Твой ритм. Никаких обязательств.</p>
        <div className="cup-mode-grid">{MODES.map(item=><button key={item.id} className={`cup-mode ${mode===item.id?"is-active":""}`} disabled={running} onClick={()=>setMode(item.id)}><span>{item.label}</span><small>{item.hint}</small></button>)}</div>
        <div className="cup-session-panel">
          <div className="cup-session-meta"><span>SESSION TIMER</span><button onClick={()=>setSheet(true)}>НАСТРОИТЬ ↗</button></div>
          <div className="cup-clock">{clock(remaining)}</div><div className="cup-progress"><span style={{width:`${running?(1-remaining/(duration*60))*100:0}%`}}/></div>
          <button className={`cup-primary ${running?"is-stop":""}`} onClick={()=>{if(running)stop();else{hapticForPress("cup-start");setRemaining(duration*60);setRunning(true);}}}>{running?"ЗАВЕРШИТЬ ПАУЗУ":"НАЧАТЬ ПАУЗУ"} <span>↗</span></button>
        </div>
        <div className="cup-stats"><div><strong>{total}</strong><span>МИНУТ СОХРАНЕНО</span></div><div><strong>{log.length}</strong><span>СЕРИЙ</span></div><div><strong>{log.length}</strong><span>ШТАМПОВ</span></div></div>
      </section>}
      {tab==="card" && <section className="cup-screen cup-card-screen">
        <div className="cup-kicker">02 / SESSION OBJECT</div><h1>Your pause,<br/><em>made tangible.</em></h1>
        <p className="cup-lead">Карточка последнего ритуала — для себя или чтобы поделиться.</p>
        <article className="session-card">
          <div className="session-card__top"><CupMark/><span>CUP // PROTOCOL<br/>PERSONAL RECORD</span></div>
          <div className="session-card__center"><span>TIME WELL SPENT</span><strong>{latest?.minutes||0}<small> MIN</small></strong></div>
          <div className="session-card__bottom"><div><span>MODE</span><b>{MODES.find(m=>m.id===latest?.mode)?.label||selected.label}</b></div><div><span>DATE</span><b>{dateText(latest?.date||new Date().toISOString())}</b></div></div>
          <div className="session-card__url">{deepLink.replace(/^https?:\/\//,"")}</div><span className="session-card__stamp">PAUSE<br/>APPROVED</span>
        </article>
        <button className="cup-primary" onClick={share}>ПОДЕЛИТЬСЯ В TELEGRAM <span>↗</span></button>
        <p className="cup-footnote">Карточка формируется локально. Данные остаются на устройстве.</p>
      </section>}
      {tab==="log" && <section className="cup-screen cup-log-screen">
        <div className="cup-kicker">03 / PERSONAL ARCHIVE</div><h1>Quietly<br/><em>consistent.</em></h1>
        <div className="cup-log-summary"><strong>{log.length}</strong><span>СОХРАНЁННЫХ ПАУЗ</span><strong>{total}<small> MIN</small></strong></div>
        {log.length ? <div className="cup-log-list">{log.map((item,index)=><article className="cup-log-item" key={item.id}><span className="cup-log-index">{String(log.length-index).padStart(2,"0")}</span><div><b>{MODES.find(m=>m.id===item.mode)?.label||"Тишина"}</b><small>{dateText(item.date)}</small></div><strong>{item.minutes} MIN</strong><span className="cup-log-stamp">✳</span></article>)}</div> : <div className="cup-empty"><CupMark/><b>Здесь пока тихо.</b><span>Первая завершённая пауза появится в архиве.</span></div>}
        {log.length>0 && <button className="cup-clear" onClick={clearLog}>ОЧИСТИТЬ АРХИВ</button>}
      </section>}
    </ScreenTransition>
    <TabBar tabs={tabs} value={tab} onChange={setTab} label="CUP Protocol screens"/>
    <BottomSheet open={sheet} onClose={()=>setSheet(false)} title="Длина паузы"><p className="cup-sheet-copy">Выбери спокойный интервал.</p><div className="cup-duration-options">{[5,10,15,20,30].map(value=><button key={value} className={duration===value?"is-active":""} onClick={()=>{setDuration(value);setSheet(false);}}>{value} MIN</button>)}</div></BottomSheet>
    <footer className="cup-footer"><span>DESIGNED TO SLOW DOWN</span><span>V.01 — LOCAL ONLY</span></footer>
  </main>;
}
