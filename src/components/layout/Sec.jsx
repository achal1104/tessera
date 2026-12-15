import React,{useState,useEffect} from 'react';
import {h} from '../../utils/h.js';

export const Sec=({t,alt,children})=>h`<section class=${'sec '+(alt?'alt':'')}><div class="w">${t&&h`<h2>${t}</h2>`}${children}</div></section>`;
