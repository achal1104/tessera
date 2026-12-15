import React,{useState,useEffect} from 'react';
import {h} from '../../utils/h.js';

export const Stat=({l,v,s})=>h`<div class="card"><div class="sm">${l}</div><div class="big">${v}</div>${s&&h`<div class="sm">${s}</div>`}</div>`;
