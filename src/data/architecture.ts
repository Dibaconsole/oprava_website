export type NodeRole = 'obj' | 'role' | 'unit' | 'sig' | 'init';

export const STAGES: { t: string; d: string; k: [string, string][] }[] = [
 {t:'Signals',d:'Oprava starts from information the organization already holds, across people, strategy, operations and finance.',k:[['Inputs','HRIS, initiative records, operating systems, finance, leadership assessments'],['Outputs','A normalized, time-stamped signal set with coverage and freshness']]},
 {t:'Ontology',d:'Signals are placed in a connected model of how the organization works: who owns what, which objectives depend on which teams.',k:[['Processing','Entity resolution, relationship and dependency mapping'],['Outputs','A navigable model, traceable from signal to objective']]},
 {t:'Intelligence',d:'The model is assessed across five dimensions to find where execution is constrained and friction is building.',k:[['Dimensions','Leadership Effectiveness, Strategy Execution, Culture Alignment, Workforce Stability, Change Readiness'],['Outputs','Organizational health and prioritized risks, with evidence']]},
 {t:'Financial impact',d:'Risks are connected to the objectives and financial lines they may affect, and expressed as ranges with confidence.',k:[['Processing','Exposure estimation, scenario and sensitivity analysis'],['Outputs','EBITDA-at-risk ranges with time horizons']]},
 {t:'Action',d:'Findings become decisions with owners, and interventions are monitored where supported.',k:[['Processing','Prioritization by value at stake, ownership assignment'],['Outputs','Executive memo and intervention plan with indicators']]}];

/** Graph nodes: [x, y, role] */
export const SN: [number, number, NodeRole][] = [[300,120,'obj'],[170,200,'role'],[430,200,'role'],[110,320,'unit'],[240,320,'unit'],[360,320,'unit'],[490,320,'unit'],[80,450,'sig'],[160,470,'sig'],[230,440,'sig'],[300,480,'sig'],[370,440,'sig'],[440,470,'sig'],[520,450,'sig'],[300,220,'init']];

/** Graph edges, by node index */
export const SE: [number, number][] = [[0,14],[14,1],[14,2],[1,3],[1,4],[2,5],[2,6],[3,7],[3,8],[4,9],[4,10],[5,10],[5,11],[6,12],[6,13],[0,1],[0,2]];

/** Risk level per node: 0 low, 1 watch, 2 critical */
export const RISK: number[] = [0,2,1,0,2,1,0,0,2,2,1,1,0,0,2];
