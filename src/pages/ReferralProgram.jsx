import React,{useState,useEffect} from 'react';
import {f} from '../utils/format.js';
import {h} from '../utils/h.js';
import {Num} from '../components/common/Num.jsx';
import {Sec} from '../components/layout/Sec.jsx';
import {Head} from '../components/layout/PageHead.jsx';

export const Referral=()=>{const[n,setN]=useState(12);const A=n>=10?n*5:n*2.5,B=n>=10?10*2.5+(n-10)*5:n*2.5;
return h`<div><${Head} t="Referral program" s="Earn a commission when someone buys an account through your Referral ID."/>
<${Sec}><div class="duel"><div class="d1"><span class="tag">Normal</span><div class="fbig2">10%</div><p>$25 × 10% = <b>$2.50</b> per qualifying account.</p></div><div class="d2"><span class="tag wait">Conditional</span><div class="fbig2">20%</div><p>$25 × 20% = <b>$5.00</b> when 10 qualifying new accounts come through your Referral ID within the same day.</p></div></div>
<div class="note">Confirmation required: does 20% apply to all qualifying referrals that day, or only those after the tenth? Both readings are shown below.</div>
<div class="g g3">${['Buyer pays $25','Referral ID is matched','Commission credited to your wallet'].map((x,i)=>h`<div class="card step" key=${x}><b>${i+1}</b><div>${x}</div></div>`)}</div></${Sec}>
<${Sec} alt=${1} t="Commission tables"><div class="mainaside eq"><div class="tw"><table><thead><tr><th>Particulars</th><th>Amount</th></tr></thead><tbody>${[['Account purchase','$25.00'],['Normal spot commission (10%)','$2.50'],['Special spot commission (20%)','$5.00']].map(([a,b])=>h`<tr key=${a}><td>${a}</td><td><b>${b}</b></td></tr>`)}</tbody></table></div><div class="tw"><table><thead><tr><th>Accounts in one day</th><th>Reading A: 20% on all</th><th>Reading B: 20% after the tenth</th></tr></thead><tbody>${[3,9,10,12].map(n=>h`<tr key=${n}><td>${n}</td><td>${f(n>=10?n*5:n*2.5)}</td><td>${f(n>=10?25+(n-10)*5:n*2.5)}</td></tr>`)}</tbody></table></div></div></${Sec}>
<${Sec} t="Same-day calculator"><div class="card"><div class="calc"><div><h3>Illustrative inputs</h3><${Num} l="Qualifying accounts in one day" v=${n} set=${setN}/></div><div class="g g2"><div class="res"><div class="sm">Reading A: 20% on all accounts when 10 or more</div><div class="big">${f(A)}</div></div><div class="res"><div class="sm">Reading B: 20% only after the tenth</div><div class="big">${f(B)}</div></div></div></div></div></${Sec}></div>`};
