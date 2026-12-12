import {progressAnalytics} from './learning-analytics.js';
export function summarizeReport(records,days,now){
 const result=progressAnalytics(records,days,now);
 return {rows:result.rows,scored:result.scoredRows,marks:result.marks,max:result.max,accuracy:result.accuracy,learners:new Set(result.rows.map(r=>r.student_id)).size};
}
