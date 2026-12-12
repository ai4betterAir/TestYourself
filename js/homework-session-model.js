// Homework submission helpers: no network, no persistent cross-account answer storage.
export function draftKey(userId,workId){return 'acorn-homework-session:'+userId+':'+workId;}
export function restoreAnswers(questions,draft){
 return questions.map((q,i)=>Array.isArray(draft)&&draft.length===questions.length&&Number.isInteger(draft[i])&&draft[i]>=0&&draft[i]<q.choices.length?draft[i]:null);
}
export function completeAnswers(questions,answers){
 return Array.isArray(answers)&&answers.length===questions.length&&restoreAnswers(questions,answers).every(Number.isInteger);
}
export function savedResult(work){
 return !!work?.submitted_at&&Number.isFinite(Date.parse(work.submitted_at))&&Array.isArray(work.questions)&&work.questions.length>0&&Number.isInteger(work.score)&&work.score>=0&&work.score<=work.questions.length;
}
export function validReview(work,result){
 return savedResult(work)&&result?.score===work.score&&result?.total===work.questions.length&&Array.isArray(result.questions)&&result.questions.length===result.total&&result.questions.every((q,i)=>q.number===i+1&&Array.isArray(q.choices)&&Number.isInteger(q.correct_index)&&q.correct_index>=0&&q.correct_index<q.choices.length&&Number.isInteger(q.chosen_index)&&q.chosen_index>=0&&q.chosen_index<q.choices.length&&q.is_correct===(q.chosen_index===q.correct_index))&&result.questions.filter(q=>q.is_correct).length===result.score;
}
