import React,{useState,useEffect} from 'react';
import {toast} from '../utils/toast.js';
import {h} from '../utils/h.js';
import {Link} from '../components/common/Link.jsx';
import {Sec} from '../components/layout/Sec.jsx';
import {Head} from '../components/layout/PageHead.jsx';

export const Contact=()=>{const[v,sV]=useState({name:'',email:'',subject:'',message:''}),[er,sE]=useState({}),[ok,sO]=useState(false);
const go=()=>{const x={};if(!v.name.trim())x.name='Enter your name.';if(!/^\S+@\S+\.\S+$/.test(v.email))x.email='Enter a valid email address.';if(!v.subject.trim())x.subject='Enter a subject.';if(v.message.trim().length<10)x.message='Write at least 10 characters.';sE(x);if(!Object.keys(x).length){sO(true);toast('Message validated (demo, not sent).')}};
const F=(k,l,t)=>h`<label class="fl">${l}${t?h`<textarea rows="5" value=${v[k]} onChange=${e=>sV({...v,[k]:e.target.value})}/>`:h`<input value=${v[k]} onChange=${e=>sV({...v,[k]:e.target.value})}/>`}${er[k]&&h`<span class="err">${er[k]}</span>`}</label>`;
return h`<div><${Head} t="Contact us" s="Send a question about the plan."/><${Sec}><div class="mainaside"><div class="card">${ok?h`<h3>Thanks, ${v.name}.</h3><p>The form passed validation. It is a demo, so nothing was sent.</p><button class="btn" onClick=${()=>{sO(false);sV({name:'',email:'',subject:'',message:''})}}>Write another</button>`:h`<div class="g">${F('name','Name')}${F('email','Email')}${F('subject','Subject')}${F('message','Message',1)}<div><button class="btn p" onClick=${go}>Send message</button></div></div>`}</div><div class="card"><h3>Before you write</h3><p>Many answers are in the <${Link} to="faq">FAQs<//> or the <${Link} to="about-plan">plan terms<//>.</p><h3>Support information</h3><p>Support email: [to be provided]</p><p>Phone: [to be provided]</p><p>Address: [to be provided]</p></div></div></${Sec}></div>`};
