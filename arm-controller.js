// A deliberately small, fixed controller. The graph and the physical sketch read these same activations.
export const homes = [[-1.68,.32,.92],[1.72,.32,.92]];
export const trays = [[.22,.32,2.32],[-.78,.32,2.04]];
const standby = [.92,1.52,.84];
const inputWeights = [[1,.04],[.36,.36],[.04,1]];
const outputWeights = [[.84,.16,.04],[.03,.16,.84]];
const gate = .6;
export const phases = [
  ["Reach","接近",.82],["Descend","下降",.62],["Grasp","夹紧",.46],
  ["Lift","抬起",.78],["Transfer","搬运",1.28],["Lower","落下",.67],
  ["Release","松开",.47],["Retract","收回",.70]
];
export function infer(input, muted) {
  const hidden=inputWeights.map(weights=>weights[input]);
  const dominant=hidden.indexOf(Math.max(...hidden));
  if(muted)hidden[dominant]=0;
  const scores=outputWeights.map(weights=>weights.reduce((sum,w,i)=>sum+w*hidden[i],0));
  const winner=scores.indexOf(Math.max(...scores));
  return {input,hidden,scores,dominant,muted,output:scores[winner]>=gate?winner:null};
}
const blend=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const elevated=(p,height)=>[p[0],height,p[2]];
const smooth=t=>t*t*(3-2*t);

export class PickPlace {
  constructor(input=0) { this.start(input); }
  start(input) {
    this.target=input;
    this.objects=homes.map(p=>[...p]);this.turns=[0,0];
    this.tip=[...standby];this.twist=0;this.gap=.87;
    this.reverse=false;this.cycles=0;this.begin();
  }
  begin() {
    this.phase=0;this.elapsed=0;this.held=false;
    this.startTip=[...this.tip];this.startTwist=this.twist;
    this.source=[...this.objects[this.target]];
    this.destination=[...(this.reverse?homes:trays)[this.target]];
    this.sourceTwist=this.turns[this.target];this.destTwist=this.reverse?0:.52;
  }
  sample() {
    const u=smooth(Math.min(1,this.elapsed/phases[this.phase][2]));
    const above=elevated(this.source,1.45), over=elevated(this.destination,1.45);
    const steps=[
      [this.startTip,above,.87,.87,this.startTwist,this.sourceTwist],
      [above,this.source,.87,.87,this.sourceTwist,this.sourceTwist],
      [this.source,this.source,.87,.52,this.sourceTwist,this.sourceTwist],
      [this.source,above,.52,.52,this.sourceTwist,this.sourceTwist],
      [above,over,.52,.52,this.sourceTwist,this.destTwist],
      [over,this.destination,.52,.52,this.destTwist,this.destTwist],
      [this.destination,this.destination,.52,.87,this.destTwist,this.destTwist],
      [this.destination,over,.87,.87,this.destTwist,this.destTwist]
    ];
    const [from,to,j0,j1,r0,r1]=steps[this.phase];
    this.tip=blend(from,to,u);this.gap=j0+(j1-j0)*u;this.twist=r0+(r1-r0)*u;
    if(this.phase===4) {
      this.tip[1]+=.48*Math.sin(Math.PI*u);
      this.tip[2]+=.16*Math.sin(Math.PI*u);
    }
    this.held=this.phase>=3 && this.phase<=5;
    if(this.held) { this.objects[this.target]=[...this.tip];this.turns[this.target]=this.twist; }
    if(this.phase===6) {this.objects[this.target]=[...this.destination];this.turns[this.target]=this.destTwist;}
  }
  advance(seconds, decision) {
    if(decision.output===null) return;
    if(decision.output!==this.target)this.start(decision.output);
    while(seconds>1e-8) {
      const duration=phases[this.phase][2];
      const dt=Math.min(seconds,duration-this.elapsed);
      this.elapsed+=dt;seconds-=dt;this.sample();
      if(this.elapsed>=duration-1e-8) {
        if(this.phase===phases.length-1) {
          this.reverse=!this.reverse;this.cycles++;this.begin();
        } else {this.phase++;this.elapsed=0;}
        this.sample();
      }
    }
  }
  step(decision) { this.advance(phases[this.phase][2]-this.elapsed,decision); }
}
