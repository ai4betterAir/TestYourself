// Local study prompts only. No question, answer, personal data or network access.
export function tutorHints(subject,year){
 const early=['K','1','2'].includes(String(year));
 const prompts={
 Maths:early?['Read the question slowly. What numbers or shapes can you see?','Try using counters, fingers or a small drawing. Then check which choice matches.']:['Identify what the question asks you to find and the information it gives.','Choose a strategy: draw a diagram, write a number sentence or estimate. Check whether your result makes sense.'],
 English:early?['Read the words slowly. Look at the letters and sounds.','Read the sentence again and try each choice. Which one fits?']:['Read the question and identify the word, sentence or idea it asks about.','Use clues in the passage or the relevant language rule. Compare each choice with that evidence.'],
 Science:early?['Think about what you have seen or learned about this topic.','Look at each choice. Which one matches what happens in the real world?']:['Identify the science idea being tested and any observations given.','Compare each choice with what you know about the process or evidence. Eliminate choices that do not fit.']
 };
 return prompts[subject]||['Read the question carefully. What do you need to find?','Try one step at a time and check your reasoning.'];
}
