import React,{useState,useEffect} from 'react';
import {toastBus} from './utils/toast.js';
import {h} from './utils/h.js';
import {R} from './data/plan.js';
import {Link} from './components/common/Link.jsx';
import {Auth} from './components/navigation/AuthModal.jsx';
import {Home} from './pages/Home.jsx';
import {About} from './pages/AboutPlan.jsx';
import {Referral} from './pages/ReferralProgram.jsx';
import {Daily} from './pages/DailyIncome.jsx';
import {Level} from './pages/LevelIncome.jsx';
import {Earn} from './pages/Earnings.jsx';
import {Wallet} from './pages/Wallet.jsx';
import {Withdraw} from './pages/Withdrawals.jsx';
import {Closure} from './pages/AccountClosure.jsx';
import {FAQP} from './pages/FAQ.jsx';
import {Contact} from './pages/Contact.jsx';

const P={home:Home,'about-plan':About,'referral-program':Referral,'daily-income':Daily,'level-income':Level,earnings:Earn,wallet:Wallet,withdrawals:Withdraw,'account-closure':Closure,faq:FAQP,contact:Contact};

export const App=()=>{const g=()=>location.hash.slice(1)||'home';const[r,sR]=useState(g),[m,sM]=useState(false),[t,sT]=useState(''),[au,sA]=useState(null);
useEffect(()=>{const c=()=>{sR(g());sM(false);scrollTo(0,0)};addEventListener('hashchange',c);toastBus.fn=x=>{sT(x);setTimeout(()=>sT(''),2800)};return()=>removeEventListener('hashchange',c)},[]);
useEffect(()=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);setTimeout(()=>{e.target.style.transitionDelay=''},900)}}),{threshold:.08});const id=setTimeout(()=>document.querySelectorAll('main .card,main .step,main details,main .tw,main .chip,main .days div,main .row,main .tli,main .ci,main .duel,main .cta,main .feat,main .col2>div').forEach((el,i)=>{if(el.closest('.band'))return;el.classList.add('rv');el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)}),30);return()=>{clearTimeout(id);io.disconnect()}},[r]);
const Pg=P[r]||Home;
const NAV=R.filter(x=>!['account-closure','contact'].includes(x[0]));
const Y=new Date().getFullYear();
return h`<div data-p=${r}><div class="ban">Proposed plan terms and scheduled amounts. Not guaranteed returns. Demo data only.</div><header><div class="w nb"><${Link} to="home" c="logo"><i/>Tessera<//><div class="nbr"><a href="#home" class="btn p" onClick=${e=>{e.preventDefault();sM(false);sA('login')}}>Login / Register</a><button class=${'burger'+(m?' on':'')} aria-label="Toggle menu" aria-expanded=${m} onClick=${()=>sM(!m)}><span class="bl"><i/><i/><i/></span></button></div><nav class=${m?'open':''}><div class="nh">Navigate</div><div class="ng">${NAV.map(([k,l])=>h`<${Link} key=${k} to=${k} c=${r===k?'on':''}>${l}<//>`)}</div><a href="#home" class="btn p navlogin" onClick=${e=>{e.preventDefault();sM(false);sA('login')}}>Login / Register</a></nav></div>${m&&h`<div class="navbd" onClick=${()=>sM(false)}/>`}</header>
<main class="pg" key=${r}><${Pg}/></main>
<footer><div class="w"><div class="fg"><div class="fbrand"><div class="logo"><i/>Tessera</div><p class="sm">Frontend demonstration of the $25 Account Plan. Explore commissions, daily credits, level income and wallet tracking.</p><${Link} to="about-plan" c="btn p">Read the plan<//></div><div><h4>Plan</h4>${[['about-plan','About Plan'],['referral-program','Referral Program'],['daily-income','Daily Income'],['level-income','Level Income']].map(([k,l])=>h`<${Link} key=${k} to=${k}>${l}<//>`)}</div><div><h4>Account</h4>${[['earnings','Earnings'],['wallet','Wallet'],['withdrawals','Withdrawals'],['account-closure','Account Closure']].map(([k,l])=>h`<${Link} key=${k} to=${k}>${l}<//>`)}</div><div><h4>Help</h4>${[['faq','FAQs'],['contact','Contact us']].map(([k,l])=>h`<${Link} key=${k} to=${k}>${l}<//>`)}<div class="fchips"><span>$25 account</span><span>$0.75 / day</span><span>10 levels</span></div></div></div><div class="fbar"><span>© ${Y} Tessera. Demo project, contact details are placeholders.</span><span>Proposed plan terms. Not guaranteed returns.</span></div></div></footer>${au&&h`<${Auth} mode=${au} setMode=${sA}/>`}${t&&h`<div id="t" role="status">${t}</div>`}</div>`};

export default App;
