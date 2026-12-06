import {infer, phases, PickPlace} from "./arm-controller.js";
import {makeArmScene} from "./robot-scene.js";

const lab=document.querySelector(".control-lab");
const live=document.getElementById("live-demo");
const replay=document.getElementById("recorded-demo");
const video=document.getElementById("demo-video");
const model=new PickPlace();
const arm=makeArmScene(document.getElementById("arm-viewport"));
const svg=document.getElementById("circuit");
const buttons=[...lab.querySelectorAll("[data-target]")];
const mute=document.getElementById("mute"), step=document.getElementById("step");
const phaseText=document.getElementById("phase-label");
const phaseTicks=[...lab.querySelectorAll(".phase-track span")];
const hiddenName=["H1","H2","H3"];
let input=0, muted=false, decision=infer(0,false), previousPhase="";
let lastTime=0, frame=0, signalTime=.25, visible=true;

function svgPart(type,attributes,parent=svg) {
  const e=document.createElementNS("http://www.w3.org/2000/svg",type);
  for(const [k,v] of Object.entries(attributes))e.setAttribute(k,v);
  parent.append(e);return e;
}
const layers=[[[23,46],[23,123]],[[116,23],[116,85],[116,147]],[[207,46],[207,123]]];
const edges=[];
for(let column=0;column<2;column++) {
  for(const [i,[ax,ay]] of layers[column].entries()) {
    for(const [j,[bx,by]] of layers[column+1].entries()) {
      const d='M '+(ax+14)+' '+ay+' C '+(ax+42)+' '+ay+', '+(bx-42)+' '+by+', '+(bx-14)+' '+by;
      edges.push({column,i,j,path:svgPart("path",{d,class:"edge"})});
    }
  }
}
const outputWires=layers[2].map(([x,y])=>svgPart("path",{d:'M '+(x+15)+' '+y+' H 231',class:"edge"}));
const nodes=[];
for(const [column,points] of layers.entries()) {
  for(const [id,[x,y]] of points.entries()) {
    const node=svgPart("g",{transform:'translate('+x+' '+y+')',class:"node"});
    svgPart("circle",{r:14.5,class:"node-shell"},node);
    if(column===1) {
      svgPart("text",{x:0,y:4.2,"text-anchor":"middle",class:"node-id"},node).textContent=hiddenName[id];
    } else if(id===0) {
      svgPart("path",{d:"m0-7 7 4v7l-7 4-7-4v-7zm0 8v7m-7-11 7 4 7-4",class:"node-icon"},node);
    } else {
      svgPart("ellipse",{cx:0,cy:-4,rx:6.5,ry:3,class:"node-icon"},node);
      svgPart("path",{d:"M-6.5-4v8a6.5 3 0 0 0 13 0v-8",class:"node-icon"},node);
    }
    nodes.push({column,id,node});
  }
}
const beads=[0,1,2].map(()=>svgPart("circle",{r:3.6,class:"pulse-bead"}));
let brightEdges=[];
function updateGraph() {
  brightEdges=[];
  for(const edge of edges) {
    const incoming=edge.column===0 && edge.i===input && edge.j===decision.dominant;
    const outgoing=edge.column===1 && edge.i===decision.dominant && edge.j===input;
    const hot=(incoming||outgoing)&&!muted;
    edge.path.setAttribute("class",hot?"edge hot":(incoming||outgoing)?"edge cut":"edge");
    if(hot)brightEdges.push(edge.path);
  }
  // Paint the active pair above crossing inactive wires, then put the actual nodes in front.
  for(const path of brightEdges)svg.append(path);
  outputWires.forEach((path,i)=>path.setAttribute("class",i===decision.output?"edge hot":"edge"));
  for(const item of nodes) {
    const active=item.column===1?item.id===decision.dominant:item.id===input;
    const blocked=muted && active && item.column>0;
    item.node.setAttribute("class","node"+(blocked?" blocked":active?" firing":""));
    svg.append(item.node);
  }
  for(const bead of beads)svg.append(bead);
}
function setLabels() {
  const zh=document.documentElement.lang==="zh-CN";
  const names=zh?["方块","圆柱"]:["Cube","Cylinder"];
  const unit=hiddenName[decision.dominant];
  document.getElementById("path-label").textContent=names[input]+" → "+unit+" → "+(muted?(zh?"保持":"Hold"):(zh?"抓取":"Pick"));
  document.getElementById("arm-target").textContent=names[input];
  document.getElementById("score-label").textContent=(zh?"输出 ":"Output ")+decision.scores[input].toFixed(2)+(zh?"  /  阈值 0.60":"  /  gate 0.60");
  mute.textContent=muted?(zh?"恢复 "+unit:"Restore "+unit):(zh?"关闭 "+unit:"Mute "+unit);
  mute.setAttribute("aria-pressed",String(muted));
  for(const b of buttons)b.setAttribute("aria-pressed",String(Number(b.dataset.target)===input));
  const enabled=document.documentElement.dataset.motion==="on";
  step.hidden=enabled;step.disabled=muted;
  lab.dataset.muted=String(muted);
  const phase=decision.output===null?(zh?"保持姿态":"Holding position"):phases[model.phase][zh?1:0];
  if(phase!==previousPhase){
    phaseText.textContent=phase;previousPhase=phase;
  }
  const group=model.phase<=3?0:model.phase===4?1:2;
  for(const [i,tick] of phaseTicks.entries())tick.classList.toggle("current",i===group);
}
function draw() {
  beads.forEach((bead,i)=>{
    bead.style.display=muted?"none":"";
    if(muted)return;
    const t=(signalTime+i/3)%1*2;
    const path=brightEdges[Math.floor(t)];
    if(!path)return;
    const point=path.getPointAtLength((t%1)*path.getTotalLength());
    bead.setAttribute("cx",point.x);bead.setAttribute("cy",point.y);
  });
  arm.render(model);
}
function running() {return !live.hidden && visible && !document.hidden && document.documentElement.dataset.motion==="on" && decision.output!==null;}
function animate(now) {
  frame=0;if(!running())return;
  if(!lastTime||now-lastTime>=32) {
    const dt=lastTime?Math.min((now-lastTime)/1000,.10):0;
    lastTime=now;signalTime+=dt*.85;
    const phase=model.phase;model.advance(dt,decision);
    if(model.phase!==phase)setLabels();
    draw();
  }
  frame=requestAnimationFrame(animate);
}
function sync() {
  cancelAnimationFrame(frame);lastTime=0;
  if(live.hidden)return;
  setLabels();draw();
  if(running())frame=requestAnimationFrame(animate);
}
for(const b of buttons)b.addEventListener("click",()=>{
  const next=Number(b.dataset.target);
  if(next===input)return;
  input=next;muted=false;decision=infer(input,muted);model.start(decision.output);signalTime=.25;updateGraph();sync();
});
mute.addEventListener("click",()=>{muted=!muted;decision=infer(input,muted);updateGraph();sync();});
step.addEventListener("click",()=>{model.step(decision);signalTime+=.16;setLabels();draw();});
document.addEventListener("portfolio:motion",sync);
document.addEventListener("visibilitychange",sync);
if("ResizeObserver" in window) {
  new ResizeObserver(()=>{if(!live.hidden)draw();}).observe(document.getElementById("arm-viewport"));
} else window.addEventListener("resize",sync);
if("IntersectionObserver" in window) {
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();}).observe(lab);
}

function useRecording() {
  cancelAnimationFrame(frame);
  live.hidden=true;
  delete lab.dataset.ready;
  replay.open=true;
}
replay.addEventListener("toggle",()=>{
  if(lab.dataset.ready!=="true")return;
  live.hidden=replay.open;
  lab.classList.toggle("watching",replay.open);
  if(!replay.open)video.pause();
  sync();
});
const canvas=document.querySelector("#arm-viewport canvas");
canvas?.addEventListener("webglcontextlost",useRecording,{once:true});
// Keep the native player and its poster visible until the live scene has drawn a first frame.
try {
  updateGraph();live.hidden=false;sync();
  lab.dataset.ready="true";replay.open=false;
} catch {
  useRecording();
}
