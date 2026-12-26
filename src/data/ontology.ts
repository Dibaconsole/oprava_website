import { C } from '../lib/colors';

export type EntityType = 'org' | 'unit' | 'obj' | 'init' | 'role' | 'sig' | 'risk' | 'exp' | 'int';
export type Entity = { id: string; t: EntityType; n: string; x: number; y: number; d: string; m: Record<string, string> };

/** [label, colour] */
export const TYPES: Record<EntityType, [string, string]> = {org:['Organization',C.ivory],unit:['Business unit',C.mut],obj:['Strategic objective',C.gold],init:['Initiative',C.blue],role:['Leadership role',C.violet],sig:['Signal',C.slate],risk:['Risk',C.red],exp:['Financial exposure',C.amber],int:['Intervention',C.green]};

export const ON: Entity[] = [
 {id:'co',t:'org',n:'Company C',x:450,y:60,d:'Synthetic mid-market services company under a margin improvement program.',m:{Employees:'1,200 (synthetic)',Units:'3'}},
 {id:'o1',t:'obj',n:'Margin +300bps',x:300,y:150,d:'Board-approved objective for the next 24 months.',m:{Owner:'CEO',Horizon:'24 months'}},
 {id:'o2',t:'obj',n:'Customer retention',x:620,y:150,d:'Hold gross retention above plan through the transition.',m:{Owner:'CCO'}},
 {id:'i1',t:'init',n:'Pricing reset',x:170,y:250,d:'Reprice the long tail of contracts.',m:{Status:'Behind plan',Value:'$4.2M run-rate'}},
 {id:'i2',t:'init',n:'ERP consolidation',x:390,y:250,d:'Move three finance systems to one.',m:{Status:'4 of 9 milestones late',Value:'$3.1M run-rate'}},
 {id:'i3',t:'init',n:'Service redesign',x:640,y:250,d:'New tiered service model.',m:{Status:'On track'}},
 {id:'r1',t:'role',n:'CEO',x:90,y:150,d:'Final approver on pricing exceptions.',m:{Span:'9 direct reports'}},
 {id:'r2',t:'role',n:'COO (interim)',x:500,y:350,d:'Interim since Q2; covering two roles.',m:{Tenure:'5 months'}},
 {id:'u1',t:'unit',n:'Commercial',x:120,y:360,d:'Sales and account management.',m:{}},
 {id:'u2',t:'unit',n:'Operations',x:330,y:370,d:'Delivery and service operations.',m:{}},
 {id:'u3',t:'unit',n:'Finance',x:760,y:340,d:'Finance and systems.',m:{}},
 {id:'s1',t:'sig',n:'Approval latency 9d',x:70,y:470,d:'Median pricing approval time, up from 3 days.',m:{Source:'Workflow records',Basis:'Observed'}},
 {id:'s2',t:'sig',n:'Ownership split',x:270,y:480,d:'Three executives listed as ERP owner.',m:{Source:'Initiative tracker',Basis:'Observed'}},
 {id:'s3',t:'sig',n:'Interim roles 2 of 6',x:480,y:470,d:'Operations leadership roles held on an interim basis.',m:{Source:'HRIS',Basis:'Observed'}},
 {id:'k1',t:'risk',n:'Decision bottleneck',x:150,y:540-30,d:'Pricing decisions concentrate on the CEO.',m:{Severity:'Elevated',Basis:'Inferred'}},
 {id:'k2',t:'risk',n:'Unclear accountability',x:380,y:510,d:'No single owner for ERP consolidation.',m:{Severity:'Elevated',Basis:'Inferred'}},
 {id:'e1',t:'exp',n:'$0.6–1.0M EBITDA',x:690,y:440,d:'12-month exposure from pricing delay. Medium confidence.',m:{Basis:'Assumed range'}},
 {id:'e2',t:'exp',n:'$0.5–0.9M EBITDA',x:820,y:470,d:'12-month exposure from ERP slippage. Low to medium confidence.',m:{Basis:'Assumed range'}},
 {id:'v1',t:'int',n:'Delegate approvals',x:640,y:530,d:'Delegate pricing approvals below a threshold. Owner: CEO. Day 30.',m:{Indicator:'Median approval time'}},
 {id:'v2',t:'int',n:'Name ERP owner',x:820,y:550-20,d:'One accountable owner for ERP consolidation. Owner: CEO and COO. Day 30.',m:{Indicator:'Milestones on time'}}];

export const OE: [string, string][] = [['co','o1'],['co','o2'],['o1','i1'],['o1','i2'],['o2','i3'],['r1','i1'],['r2','i2'],['r2','u2'],['i1','u1'],['i2','u2'],['i2','u3'],['i3','u2'],['u1','s1'],['u2','s2'],['u2','s3'],['s1','k1'],['r1','k1'],['s2','k2'],['s3','k2'],['k1','e1'],['k2','e2'],['e1','v1'],['e2','v2'],['k1','i1'],['k2','i2']];

/** Path followed by "Trace risk propagation", with one caption per step */
export const TRACE: string[] = ['s1','k1','i1','o1','e1','v1'];
export const TRACE_STEPS: string[] = ['Signal observed: median pricing approval has risen to 9 days.','Inferred risk: decisions are bottlenecked at the CEO.','The bottleneck delays the pricing reset initiative.','The initiative carries the margin objective.','Assumed exposure: $0.6–1.0M EBITDA over 12 months, medium confidence.','Intervention: delegate approvals below a threshold, owned by the CEO, by day 30.'];
