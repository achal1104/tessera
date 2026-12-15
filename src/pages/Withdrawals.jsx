import React,{useState,useEffect} from 'react';
import {f} from '../utils/format.js';
import {toast} from '../utils/toast.js';
import {h} from '../utils/h.js';
import {Num} from '../components/common/Num.jsx';
import {Stat} from '../components/cards/Stat.jsx';
import {Sec} from '../components/layout/Sec.jsx';
import {Head} from '../components/layout/PageHead.jsx';

export const Withdraw=()=>{const[bal,sB]=useState(14.11),[amt,sA]=useState(12.5),[hist,sH]=useState([['2026-12-11',12.5,'Pending (demo)']]);
const e=amt<12.5?'Minimum withdrawal is $12.50.':amt>bal?'Amount exceeds the wallet balance.':'';
return h`<div><${Head} t="Withdrawals" s="Request a withdrawal once your wallet balance reaches $12.50."/><${Sec}><div class="note">Frontend demonstration only. Real withdrawals need a connected backend and payment integration. Fees are not defined yet and must be disclosed before any withdrawal.</div>
<div class="g g3"><${Stat} l="Request when" v="Balance ≥ $12.50"/><${Stat} l="Balance rule" v="Balance ≥ amount" s="Wallet must cover the request"/><${Stat} l="Eligibility" v=${bal>=12.5?'Eligible':'Below minimum'} s=${'Demo balance '+f(bal)}/></div>
<div class="mainaside eq" style=${{marginTop:24}}><div class="card"><h3>Eligibility illustration</h3><div class="meter"><i style=${{width:Math.min(100,bal/12.5*100)+'%'}}/></div><p class="sm" style=${{marginTop:8}}>${f(bal)} of the $12.50 minimum</p></div><div class="card"><h3>Withdrawal rules</h3><ul>${['Request a withdrawal when your wallet balance reaches at least $12.50.','Once the threshold is reached, you can request a withdrawal.','The wallet balance must cover the requested amount.','Applicable transaction fees, if any, are disclosed before withdrawal.'].map(x=>h`<li key=${x}>${x}</li>`)}</ul></div></div></${Sec}>
<${Sec} alt=${1} t="How a withdrawal works"><div class="g g4">${['Wallet reaches $12.50','Fees, if any, are shown','You submit a request','Status moves from pending to processed'].map((x,i)=>h`<div class="card step" key=${x}><b>${i+1}</b><div>${x}</div></div>`)}</div></${Sec}>
<${Sec} t="Try it (demo)"><div class="mainaside eq"><div class="card"><h3>Request a withdrawal</h3><${Num} l="Demo wallet balance ($)" v=${bal} step="0.01" set=${sB}/><div style=${{height:10}}/><${Num} l="Withdrawal amount ($)" v=${amt} step="0.01" set=${sA}/>${e&&h`<div class="err" style=${{marginTop:8}}>${e}</div>`}<div style=${{height:14}}/><button class="btn p" disabled=${!!e} onClick=${()=>{sH([['2026-12-15',amt,'Pending (demo)'],...hist]);sB(+(bal-amt).toFixed(2));toast('Demo request recorded. No money moved.')}}>Request withdrawal</button></div>
<div class="card"><h3>Withdrawal history</h3>${hist.map((x,i)=>h`<div key=${i} class="hist"><span>${x[0]}</span><b>${f(x[1])}</b><span class="tag wait">${x[2]}</span></div>`)}</div></div></${Sec}></div>`};
