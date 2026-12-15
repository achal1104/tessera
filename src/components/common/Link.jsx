import React,{useState,useEffect} from 'react';
import {h} from '../../utils/h.js';

export const Link=({to,c,children})=>h`<a href=${'#'+to} class=${c}>${children}</a>`;
