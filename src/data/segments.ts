export type SegmentKey = 'pe' | 'company' | 'enterprise' | 'manager' | 'fof' | 'inst';
export type Segment = { key: SegmentKey; t: string; h: string; p: string; q: string[]; cta: string };
export type EdgeStyle = 'cap' | 'org' | 'mgr' | 'view';
export type NodeKind = 'dark' | 'gold' | 'muted';
export type Diagram = {
  h: number;
  cap: string;
  /** [x, y, text] */
  foot?: [number, number, string];
  /** [id, centre x, centre y, width, label, sub-label, kind] */
  n: [string, number, number, number, string, string, NodeKind][];
  /** [from, to, style, y of the horizontal run ('up' = straight up), x offset on the child] */
  e: [string, string, EdgeStyle, (number | 'up' | null)?, number?][];
  /** Free labels: [x, y, text] */
  t?: [number, number, string][];
};

export const SEG: Segment[] = [
 {key:'pe',t:'Private equity',h:'Execution risk across the portfolio, before it reaches EBITDA.',p:'Understand execution risk across portfolio companies, prioritize operating partner interventions and monitor value creation.',q:['Which companies need operating attention now?','Is the value creation plan on track beneath the numbers?','Where is EBITDA exposed, and how confident is the estimate?'],cta:'Discuss Portfolio Deployment'},
 {key:'company',t:'Portfolio companies',h:'Connect strategic objectives to the organization that delivers them.',p:'Connect objectives to organizational capabilities and operational performance, and share intelligence with authorized investment partners.',q:['Which objectives depend on constrained teams?','Where are workforce risks building?','What should the board see first?'],cta:'Discuss Enterprise Deployment'},
 {key:'enterprise',t:'Enterprises',h:'Organizational health and transformation readiness, no investor required.',p:'Understand organizational health, execution constraints and transformation readiness across business units.',q:['Is the organization ready for this transformation?','Where is execution constrained?','Which interventions matter most?'],cta:'Discuss Enterprise Deployment'},
 {key:'manager',t:'Fund managers',h:'The fund manager is an organization too.',p:'Understand the execution capability of the manager\u2019s own organization, from investment team capacity to governance, while overseeing investments where applicable.',q:['Does the team have capacity to execute the strategy?','Are portfolio oversight processes working?','Are we ready to grow?'],cta:'Discuss Institutional Deployment'},
 {key:'fof',t:'Fund-of-funds',h:'Permissioned visibility across managers and what they hold.',p:'Gain visibility across fund managers and underlying investments, with explicit data coverage and access rights.',q:['Which managers show execution strain?','Where do risks concentrate?','What does our data actually cover?'],cta:'Discuss Institutional Deployment'},
 {key:'inst',t:'Institutional investors',h:'Execution exposure across complex investment structures.',p:'Understand organizational and execution-related exposure across mandates, managers and underlying organizations.',q:['Where is execution risk concentrated in our exposure?','How capable are our managers as organizations?','What needs follow-up, with whom?'],cta:'Discuss Institutional Deployment'}];

export const DIAGRAMS: Record<SegmentKey, Diagram> = {
 pe: {h:420,cap:'Illustrative structure. The management company and General Partner may be separate legal entities.',foot:[360,400,'Portfolio companies'],
  n:[['lp',190,50,290,'Limited partners (LPs)','Pensions · Family offices · Fund-of-funds','dark'],['pe',530,50,290,'Private equity firm','GP / Investment manager','gold'],
     ['f1',210,205,220,'PE Fund I','Investment vehicle','dark'],['f2',530,205,220,'PE Fund II','Investment vehicle','dark'],
     ['a',90,345,108,'Co. A','','dark'],['b',210,345,108,'Co. B','','dark'],['c',330,345,108,'Co. C','','dark'],['d',470,345,108,'Co. D','','dark'],['e',590,345,108,'Co. E','','dark']],
  e:[['lp','f1','cap',128,-24],['lp','f2','cap',128,-24],['pe','f1','mgr',146,24],['pe','f2','mgr',146,24],['f1','a','cap'],['f1','b','cap'],['f1','c','cap'],['f2','d','cap'],['f2','e','cap']],
  t:[[200,112,'Commits capital'],[542,112,'Manages']]},
 fof: {h:500,cap:'Illustrative structure. A fund-of-funds commits capital to funds run by several different PE managers.',foot:[360,488,'Underlying portfolio companies'],
  n:[['ii',360,42,360,'Institutional investors','Pension funds · DFIs · Family offices','dark'],['ff',360,140,320,'Fund-of-funds','Capital allocation across funds','gold'],
     ['ma',175,238,130,'PE Manager A','','gold'],['mb',405,238,130,'PE Manager B','','gold'],['mc',635,238,130,'PE Manager C','','gold'],
     ['f1',130,332,200,'PE Fund 1','','dark'],['f2',360,332,200,'PE Fund 2','','dark'],['f3',590,332,200,'PE Fund 3','','dark'],
     ['c1',75,432,96,'Co. 1','','dark'],['c2',185,432,96,'Co. 2','','dark'],['c3',305,432,96,'Co. 3','','dark'],['c4',415,432,96,'Co. 4','','dark'],['c5',535,432,96,'Co. 5','','dark'],['c6',645,432,96,'Co. 6','','dark']],
  e:[['ii','ff','cap'],['ff','f1','cap',196,-50],['ff','f2','cap',196,-50],['ff','f3','cap',196,-50],['ma','f1','mgr',null,45],['mb','f2','mgr',null,45],['mc','f3','mgr',null,45],
     ['f1','c1','cap'],['f1','c2','cap'],['f2','c3','cap'],['f2','c4','cap'],['f3','c5','cap'],['f3','c6','cap']],
  t:[[372,96,'Commits capital']]},
 inst: {h:420,cap:'Three possible investment pathways. Actual structures depend on investment mandates and agreements.',
  n:[['ii',360,45,300,'Institutional investor','Capital allocator','gold'],
     ['p1',130,160,200,'Fund-of-funds','investment','dark'],['p2',360,160,200,'Direct fund','investment','dark'],['p3',590,160,200,'Direct /','co-investment','dark'],
     ['u1',130,270,200,'Underlying PE funds','','dark'],['u2',360,270,200,'PE fund','','dark'],
     ['k1',130,375,200,'Portfolio companies','','dark'],['k2',360,375,200,'Portfolio companies','','dark'],['k3',590,375,200,'Portfolio companies','','dark']],
  e:[['ii','p1','cap'],['ii','p2','cap'],['ii','p3','cap'],['p1','u1','cap'],['u1','k1','cap'],['p2','u2','cap'],['u2','k2','cap'],['p3','k3','cap']]},
 company: {h:340,cap:'The company owns its data and shares intelligence only with authorized investment partners.',
  n:[['inv',360,42,300,'PE sponsor and investors','Authorized view only','muted'],['co',360,150,300,'Portfolio company','CEO and leadership team','gold'],
     ['x1',105,275,145,'Commercial','','dark'],['x2',275,275,145,'Operations','','dark'],['x3',445,275,145,'Finance','','dark'],['x4',615,275,145,'People','','dark']],
  e:[['co','inv','view','up'],['co','x1','org'],['co','x2','org'],['co','x3','org'],['co','x4','org']],
  t:[[372,100,'Permissioned sharing']]},
 enterprise: {h:340,cap:'Illustrative structure. No investor relationship is required.',
  n:[['en',360,45,300,'Enterprise','Executive leadership','gold'],['n',190,155,230,'Business unit North','','dark'],['s',530,155,230,'Business unit South','','dark'],
     ['x1',105,275,145,'Operations','','dark'],['x2',275,275,145,'Sales','','dark'],['x3',445,275,145,'Product','','dark'],['x4',615,275,145,'Shared services','','dark']],
  e:[['en','n','org'],['en','s','org'],['n','x1','org'],['n','x2','org'],['s','x3','org'],['s','x4','org']]},
 manager: {h:370,cap:'Oprava assesses the manager’s own organization, and the funds it oversees where applicable.',
  n:[['fm',360,45,330,'Fund manager organization','The firm as an organization','gold'],
     ['t1',105,160,160,'Investment team','','dark'],['t2',275,160,160,'Operations & finance','','dark'],['t3',445,160,160,'Investor relations','','dark'],['t4',615,160,160,'Governance','','dark'],
     ['f1',190,305,200,'Fund I','Managed vehicle','dark'],['f2',530,305,200,'Fund II','Managed vehicle','dark']],
  e:[['fm','t1','org'],['fm','t2','org'],['fm','t3','org'],['fm','t4','org'],['t1','f1','mgr',238],['t1','f2','mgr',238]],
  t:[[118,224,'Manages']]}};

export const EST: Record<EdgeStyle, { s: string; d: string; l: string }> = {cap:{s:'var(--line)',d:'',l:'Capital commitment / investment'},org:{s:'var(--line)',d:'',l:'Organizational structure'},mgr:{s:'var(--accent-line)',d:'6 4',l:'Management relationship'},view:{s:'var(--mut)',d:'2 4',l:'Permissioned data sharing'}};
