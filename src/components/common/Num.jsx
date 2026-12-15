import React,{useState,useEffect} from 'react';
import {h} from '../../utils/h.js';

export const Num=({l,v,set,min=0,max,step=1})=>h`<label class="fl">${l}<input type="number" min=${min} max=${max} step=${step} value=${v} onChange=${e=>set(Math.max(min,+e.target.value||0))}/></label>`;
