import React,{useState,useEffect} from 'react';

export const f=n=>(n<0?'-':'')+'$'+Math.abs(n).toFixed(2),p=n=>'$'+(+n.toFixed(4));
