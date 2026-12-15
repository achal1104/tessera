import React,{useState,useEffect} from 'react';
import {h} from '../utils/h.js';
import {FAQ} from '../data/plan.js';
import {Link} from '../components/common/Link.jsx';
import {Sec} from '../components/layout/Sec.jsx';
import {Faqs} from '../components/common/Faqs.jsx';
import {Head} from '../components/layout/PageHead.jsx';

export const FAQP=()=>{const[q,sq]=useState('');return h`<div><${Head} t="Frequently asked questions" s="Search the plan rules."/><${Sec}><div class="faq2"><div class="stk sticky"><div class="card"><label class="fl">Search<input value=${q} placeholder="Try “withdrawal”" onChange=${e=>sq(e.target.value)} onInput=${e=>sq(e.target.value)}/></label></div><div class="card"><h3>Still have a question?</h3><p>Send it through the <${Link} to="contact">contact form<//>.</p></div></div><div><${Faqs} list=${FAQ.filter(x=>(x[0]+x[1]).toLowerCase().includes(q.toLowerCase()))}/></div></div></${Sec}></div>`};
