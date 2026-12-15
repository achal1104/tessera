import React,{useState,useEffect} from 'react';
import {p} from '../utils/format.js';
import {h} from '../utils/h.js';
import {LV} from '../data/plan.js';
import {Num} from '../components/common/Num.jsx';
import {Sec} from '../components/layout/Sec.jsx';
import {Head} from '../components/layout/PageHead.jsx';

export const Level=()=>{const[o,setO]=useState(0),[k,setK]=useState(10);return h`<div><${Head} t="Level income" s="Calculated on the $0.75 daily credit of each qualifying downline account."/>
<${Sec}><div class="mainaside"><div><div class="tw"><table><thead><tr><th>Level</th><th>Commission</th><th>Per day</th><th>Share</th></tr></thead><tbody>${LV.map(l=>h`<${React.Fragment} key=${l.n}><tr class="x" onClick=${()=>setO(o===l.n?0:l.n)}><td>Level ${l.n}</td><td>${l.pc}%</td><td>${p(l.v)}</td><td style=${{width:'30%'}}><div class="meter"><i style=${{width:l.pc*10+'%'}}/></div></td></tr>${o===l.n&&h`<tr><td colspan="4">Level ${l.n} receives ${l.pc}% of $0.75 = ${p(l.v)} per day for each qualifying downline account at this level. Over 33 days that is ${p(l.v*33)} per account (illustrative).</td></tr>`}<//>`)}</tbody></table></div><p class="sm" style=${{marginTop:10}}>Select a row to expand it.</p></div>
<div class="stk"><div class="feat" style=${{borderRadius:'26px 26px 70px 26px'}}><div class="sm">One account feeds 10 levels</div><div class="fbig" style=${{fontSize:'clamp(2.6rem,5vw,3.6rem)'}}>${p(LV.reduce((a,l)=>a+l.v,0))}</div><p>per day across all 10 levels, shared between 10 different upline members.</p></div><div class="card"><h3>Example</h3><p>User A buys a $25 account. A’s direct sponsor (Level 1) receives $0.075 daily, Level 2 receives $0.0375, Level 3 receives $0.0225, and so on up to Level 10.</p></div></div></div></${Sec}>
<${Sec} alt=${1} t="Daily value per level"><div class="g g5">${LV.map(l=>h`<div class="chip" key=${l.n}><b>Level ${l.n}</b>${p(l.v)} per day</div>`)}</div></${Sec}>
<${Sec} t="Level income for your downline (illustrative)"><div class="card"><div style=${{maxWidth:360,marginBottom:20}}><${Num} l="Qualifying downline accounts at each level" v=${k} set=${setK}/></div><div class="g g5">${LV.map(l=>h`<div class="chip" key=${l.n}><b>${p(l.v*k)}</b>Level ${l.n} per day</div>`)}</div></div><div class="note" style=${{marginTop:24,marginBottom:0}}>Level income is credited daily for each qualifying downline account, subject to eligibility rules that are still to be confirmed.</div></${Sec}></div>`};
