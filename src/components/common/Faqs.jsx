import React,{useState,useEffect} from 'react';
import {h} from '../../utils/h.js';

export const Faqs=({list})=>list.length?list.map(([q,a])=>h`<details key=${q}><summary>${q}</summary><p>${a}</p></details>`):h`<div class="card">No questions match your search. Try a shorter keyword.</div>`;
