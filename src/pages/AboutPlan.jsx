import React,{useState,useEffect} from 'react';
import {h} from '../utils/h.js';
import {OPEN} from '../data/plan.js';
import {Sec} from '../components/layout/Sec.jsx';
import {Terms} from '../components/common/Terms.jsx';
import {Head} from '../components/layout/PageHead.jsx';

const ROWS=[['Account cost','$25.00'],['Direct referral commission (if applicable)','$2.50'],['Daily income for 33 days','$24.75'],['Additional level income','Depends on downline'],['Withdrawal threshold','$12.50'],['Account closure limit','$50.00']];
export const About=()=>h`<div><${Head} t="About the plan" s="A $25 account with its own Referral ID and wallet."/>
<${Sec}><div class="mainaside"><div><h2>How an account starts</h2><div class="g g2">${[['Pay $25','Every user purchases an account for $25.'],['Receive a Referral ID','After successful payment, a unique ID is generated.'],['Share it','Accounts purchased through your ID are linked to you.'],['Use your wallet','Each account has its own wallet for commissions and daily income.']].map(([a,b],i)=>h`<div class="card h" key=${a}><span class="ico">${i+1}</span><h3>${a}</h3><p class="sm">${b}</p></div>`)}</div></div><div class="card sticky"><h3>Complete terms</h3><${Terms}/></div></div></${Sec}>
<${Sec} alt=${1} t="Every account comes with"><div class="g g3">${[['Unique Referral ID','Generated after successful payment. Share it so new accounts are linked to you.'],['Individual wallet','Each account has its own wallet for commissions and daily income.'],['Transparent statements','The platform must show all credits, debits and account closures.']].map(([a,b],i)=>h`<div class="card h" key=${a}><span class="ico">0${i+1}</span><h3>${a}</h3><p class="sm">${b}</p></div>`)}</div></${Sec}>
<${Sec} t="Complete example: one $25 account"><div class="split"><div class="feat"><div class="sm">Account price</div><div class="fbig">$25</div><p>Closes automatically at a cumulative $50 in qualifying payouts, which is 2X the account price.</p></div><div class="tw"><table><thead><tr><th>Income source</th><th>Amount</th></tr></thead><tbody>${ROWS.map(([a,b])=>h`<tr key=${a}><td>${a}</td><td><b>${b}</b></td></tr>`)}</tbody></table></div></div></${Sec}>
<${Sec} t="Rules to confirm before this plan is final" alt=${1}><div class="note">These business rules are undefined in the plan. None have been assumed.</div><div class="cond">${OPEN.map((x,i)=>h`<div class="ci" key=${x}><b>${i+1}</b><span>${x}</span></div>`)}</div></${Sec}></div>`;
