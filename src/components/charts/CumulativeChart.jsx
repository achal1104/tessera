import React,{useState,useEffect} from 'react';
import {h} from '../../utils/h.js';

export const Chart=({day})=>{const pts=[...Array(33)].map((_,i)=>[40+i*(540/32),210-(.75*(i+1)/24.75)*190]);
return h`<svg viewBox="0 0 600 240" style=${{width:'100%'}} role="img" aria-label="Cumulative scheduled credit over 33 days"><line x1="40" y1="210" x2="590" y2="210" stroke="var(--bd)"/><line x1="40" y1="20" x2="40" y2="210" stroke="var(--bd)"/><polygon points=${'40,210 '+pts.map(q=>q.join(',')).join(' ')+' 580,210'} fill="var(--hl)" opacity=".7"/><polyline points=${pts.map(q=>q.join(',')).join(' ')} fill="none" stroke="var(--ac)" stroke-width="3"/><circle cx=${pts[day-1][0]} cy=${pts[day-1][1]} r="6" fill="var(--ol)"/><text x="6" y="26" font-size="11" fill="var(--tx2)">$24.75</text><text x="14" y="214" font-size="11" fill="var(--tx2)">$0</text><text x="40" y="230" font-size="11" fill="var(--tx2)">Day 1</text><text x="548" y="230" font-size="11" fill="var(--tx2)">Day 33</text></svg>`};
