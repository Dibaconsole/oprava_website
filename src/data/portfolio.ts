export type RiskLevel = 'Low' | 'Moderate' | 'Elevated';
export type Company = {
  /** name */ n: string; /** sector */ s: string; /** health */ h: number; /** execution risk */ r: RiskLevel;
  /** exposure range, $M */ lo: number; hi: number; /** coverage % */ cov: number; /** data age, days */ fr: number;
  /** score per dimension */ d: number[]; /** drivers */ dr: string[];
};
export type SortKey = 'n' | 'h' | 'r' | 'x' | 'cov' | 'fr';

export const PF: Company[] = [
 {n:'Company A',s:'Industrial services',h:81,r:'Low',lo:0,hi:.2,cov:92,fr:6,d:[84,80,78,86,79],dr:['Stable leadership team','Initiatives on plan']},
 {n:'Company B',s:'Specialty distribution',h:67,r:'Moderate',lo:.3,hi:.6,cov:78,fr:12,d:[70,61,72,66,64],dr:['Two plan initiatives without one owner','Sales leadership turnover in Q3']},
 {n:'Company C',s:'Business services',h:58,r:'Elevated',lo:1.1,hi:1.9,cov:85,fr:4,d:[49,52,63,74,58],dr:['Pricing decisions escalate to the CEO','ERP program ownership split three ways','Two interim operations roles']},
 {n:'Company D',s:'Healthcare services',h:63,r:'Moderate',lo:.4,hi:.8,cov:64,fr:21,d:[66,60,58,69,55],dr:['Change fatigue after site integration','Data coverage limited for one site']},
 {n:'Company E',s:'Software',h:74,r:'Low',lo:.1,hi:.3,cov:88,fr:3,d:[76,77,70,72,75],dr:['Engineering attrition below plan','Roadmap aligned to value creation plan']},
 {n:'Company F',s:'Manufacturing',h:52,r:'Elevated',lo:.9,hi:1.6,cov:71,fr:9,d:[55,46,50,48,60],dr:['Plant manager vacancies in two sites','Capex decisions delayed 6 weeks']},
 {n:'Company G',s:'Consumer brands',h:69,r:'Moderate',lo:.2,hi:.5,cov:52,fr:30,d:[72,65,71,68,62],dr:['Low data coverage: read with caution','Marketing reorganization under way']},
 {n:'Company H',s:'Logistics',h:77,r:'Low',lo:.1,hi:.4,cov:90,fr:5,d:[79,74,78,80,73],dr:['Network expansion on schedule']}];

export const COLS: [SortKey, string][] = [['n','Company'],['h','Health'],['r','Execution risk'],['x','Exposure, 12 mo.'],['cov','Coverage'],['fr','Data age']];

export const DIMS: string[] = ['Leadership Effectiveness','Strategy Execution','Culture Alignment','Workforce Stability','Change Readiness'];
