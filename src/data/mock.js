import React,{useState,useEffect} from 'react';

export const TX=[...[...Array(12)].map((_,i)=>[`2026-12-${String(i+1).padStart(2,'0')}`,'Daily credit',.75,'Completed']),['2026-12-03','Referral commission',2.5,'Completed'],['2026-12-07','Referral commission',2.5,'Completed'],['2026-12-09','Level credit',.075,'Completed'],['2026-12-12','Level credit',.0375,'Completed'],['2026-12-11','Withdrawal',-12.5,'Pending']].sort((x,y)=>y[0].localeCompare(x[0]));
