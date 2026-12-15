import React,{useState,useEffect} from 'react';
import {h} from '../../utils/h.js';

export const Terms=()=>h`<ol>${['Every account costs $25.','Each account receives a unique Referral ID.','Normal direct referral commission is 10%.','The special 20% commission applies when 10 qualifying accounts are generated in one day.','Scheduled daily income is $0.75 for 33 days.','Level income is distributed across 10 levels.','Minimum withdrawal threshold is $12.50.','An account closes at its $50 cumulative payout limit.','The platform maintains wallet statements showing all credits, debits and closures.'].map(x=>h`<li key=${x}>${x}</li>`)}</ol>`;
