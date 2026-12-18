// Append work so saved drafts and lesson progress retain the original indices.
(() => {
  if(typeof DATA==='undefined')return;
  DATA.reading[2].push(...window.English2Stories);
  const task=(t,title,prompt,plan,check,goal='Try 4 to 6 sentences.')=>{
    DATA.writing[2].push({t,title,prompt,plan:plan.split('|'),check:check.split('|'),goal});
  };
  task('A note','Thank you for helping','Write a note to someone who helped you. Explain what they did and why it mattered.','Name the person|Describe the help|Say how you felt','A greeting|A clear thank you|A reason|Your name at the end','Try 3 to 5 sentences.');
  task('Animal tale','The tiny visitor','A tiny animal arrives in your classroom. Tell how it got there and how it gets home.','Name the animal|Give it a problem|Help it get home','A place|A problem|An ending|Capital letters');
  task('Poem','Sounds in the rain','Write a short poem about the rain. Repeat a sound and include a pair of words that rhyme.','Listen for sounds|Choose two rhyming words|Picture the last drop','A title|A repeated sound|A rhyme|Read it aloud','Try 4 to 6 lines.');
  task('An invitation','Our class picnic','Invite a friend to an imaginary class picnic. Tell your friend where to go and what to bring.','Choose a day and time|Choose a place|List two things to bring','A friendly opening|A day and time|A place|A clear request','Try 3 to 5 sentences.');
  task('My opinion','Which game shall we play?','Pick one game for the class. Give two reasons why it would be fun to play together.','Name your choice|Give one reason|Give another reason','A clear choice|Two different reasons|Use because|An ending');
  task('Steps','Teach a new game','Invent a game using a ball and two baskets. Teach a friend how to play it.','What you need|What to do first|How the game ends','A title|Steps in order|Action words|How to win','Write 4 short steps.');
  task('A new ending','The missing key','A fox finds a key beside a tree. What does it open? Write two different endings and choose one to read aloud.','Describe the key|Imagine a door|Try two endings','A character|A setting|Two different ideas|End marks','Try 2 or 3 sentences per ending.');
  task('A fact file','Meet a favourite animal','Write a short fact file about an animal. Draw it on paper and label two parts.','Name the animal|Tell where it lives|Tell what it eats','A heading|Facts you checked|Two labels|Neat handwriting','Try 3 facts and a labelled drawing.');
  task('A review','A book for my friend','Tell a friend about a book you like. Describe your favourite part without giving away the ending.','Name the book|Describe a character|Say why you liked it','A book title|A character|A reason|A full stop or other end mark');
  task('Show and tell','A special object','Write a short talk about a special object. Practise it with a partner and answer one question.','Name the object|Add two details|Explain why it matters','Clear order|Describing words|A clear voice|Listen to a question','Write 4 sentences. Say them aloud.');
  const units=window.English2Bank;
  for(const i of [0,1,3,5,7,8,9,10]){
    const u=units[i];
    DATA.grammar[2].push({t:u.title+' in sentences',learn:u.description,
      qs:u.practice.map(q=>[q.text+' — '+q.ask,q.options.slice(),0,q.why])});
  }
  const bonus=[
    ['Rain falling on the ground','rainfall','ranfall','rainfull','raynfall'],
    ['You can ride a bike with two of these','wheels','whels','wheals','weels'],
    ['Travelling in a boat','boating','boting','boeting','bowting'],
    ['The side of a hill that goes down','slope','slop','slopp','sloap'],
    ['The opposite of front','back','bak','bac','bake']
  ];
  units[2].groups.forEach((group,i)=>{
    const [text,...options]=bonus[i];
    const exercises=[...group.slice(2,6),{text,ask:'Which spelling fits?',options,answer:options[0],why:group[0].rule}];
    DATA.spelling[2].push({t:group[0].name+' clues',learn:group[0].rule,words:exercises.map(q=>q.answer),exercises});
  });
})();
