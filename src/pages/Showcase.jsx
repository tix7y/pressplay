import React, { useState } from "react";
import { Button } from "../components/ui/Button.jsx";
import { Card } from "../components/ui/Card.jsx";
import { ListItem } from "../components/ui/ListItem.jsx";
import { MetricTile } from "../components/ui/MetricTile.jsx";
import { TabBar } from "../components/ui/TabBar.jsx";
import { BottomSheet } from "../components/ui/BottomSheet.jsx";
import { RevealGroup, ScreenTransition } from "../components/ui/MotionPrimitives.jsx";
import { hapticForConfirmation } from "../lib/motion.js";

const tabs = [{ id: "overview", label: "Overview" }, { id: "activity", label: "Activity" }, { id: "settings", label: "Settings" }];
export default function Showcase() {
  const [tab, setTab] = useState("overview");
  const [sheet, setSheet] = useState(false);
  return <main className="showcase">
    <header className="showcase__header"><p className="eyebrow">MOBILE UI CORE / COMPONENT LAB</p><h1>Quietly<br/>capable.</h1><p className="lede">A reusable mobile foundation. Clear hierarchy, tactile controls, and no decorative noise.</p></header>
    <TabBar tabs={tabs} value={tab} onChange={setTab} />
    <ScreenTransition transitionKey={tab}>
      {tab === "overview" && <>
        <section className="section-heading"><span className="eyebrow">AT A GLANCE</span><h2>Overview</h2></section>
        <div className="metric-grid"><MetricTile label="Focus time" value="02:48" detail="Today"/><MetricTile label="Consistency" value="84%" detail="Last 7 days"/></div>
        <Card className="feature-card"><span className="eyebrow">NEXT UP</span><h3>Make room for the important work.</h3><p>One clear action. No unnecessary layers between intention and progress.</p><Button onClick={() => { hapticForConfirmation("showcase-action"); setSheet(true); }}>Open action</Button></Card>
        <RevealGroup><ListItem title="First component" description="A clean, aligned row" trailing="01"/><ListItem title="Second component" description="A reusable interaction" trailing="02"/><ListItem title="Third component" description="A quiet information hierarchy" trailing="03"/></RevealGroup>
      </>}
      {tab === "activity" && <><section className="section-heading"><span className="eyebrow">RECENT</span><h2>Activity</h2></section><RevealGroup><ListItem title="Session completed" description="Today · 42 minutes" trailing="Done"/><ListItem title="Weekly target" description="Progress updated" trailing="84%"/></RevealGroup></>}
      {tab === "settings" && <><section className="section-heading"><span className="eyebrow">PREFERENCES</span><h2>Settings</h2></section><Card><p>Theme selection is controlled by the single import in <code>src/main.jsx</code>.</p><p>Try `?theme=light` to inspect the browser mock environment; app surfaces remain dark by design.</p></Card></>}
    </ScreenTransition>
    <BottomSheet open={sheet} onClose={() => setSheet(false)} title="Action details"><p>This sheet demonstrates a bottom-edge entrance, safe-area padding, and drag-to-dismiss behavior.</p><Button onClick={() => setSheet(false)}>Done</Button></BottomSheet>
    <footer className="showcase__footer">MOBILE UI CORE <span>FOUNDATION / 01</span></footer>
  </main>;
}
