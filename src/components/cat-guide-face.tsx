"use client";
import { useState } from "react";

export default function CatGuideFace(){
 const [look,setLook]=useState<"left"|"right"|"up"|"center">("center");
 const [mood,setMood]=useState<"curious"|"happy"|"surprised">("curious");
 const [purr,setPurr]=useState(false);
 function track(e:React.PointerEvent<HTMLSpanElement>){
  const r=e.currentTarget.getBoundingClientRect();
  const x=(e.clientX-r.left)/r.width;
  const y=(e.clientY-r.top)/r.height;
  setLook(x<.35?"left":x>.65?"right":y<.25?"up":"center");
 }
 function react(){
  setMood((m)=>m==="curious"?"happy":m==="happy"?"surprised":"curious");
  setPurr(true);
  window.setTimeout(()=>setPurr(false),850);
 }
 return <button type="button" className={`cat-face cat-look-${look} cat-mood-${mood}${purr?" cat-purr":""}`}
  aria-label={`Cat guide, ${mood} expression. Activate to change expression.`}
  onPointerMove={track} onPointerLeave={()=>setLook("center")} onClick={react}>
  <i>⌃　⌃</i><b>•　•</b><small>⌣</small><span className="cat-tail"/>
 </button>;
}
