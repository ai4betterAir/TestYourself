// Each row is one published lesson. Keep lesson numbers stable for bookmarks.
// Each column after the title is one model with two related practice tasks.
(() => {
  const plans={};
  function add(year,i,op,title,sequence){
    const methods=sequence.split(' ');
    if(methods.length!==10)throw Error(year+' '+title+' needs ten models');
    (plans[year]??=[]).push({i,op,topic:[title,'10 examples and 20 practice questions.'],methods,
      href:'early-topic.html?year='+year+'&subject=maths&lesson='+i+(op?'&op='+op:'')});
  }
  function operations(y,i,sequences){
    ['add','subtract','multiply','divide'].forEach((op,k)=>{
      if(sequences[k])add(y,(y===2||y===3)&&k>=2?2:i,op,['Addition','Subtraction','Multiplication','Division'][k],sequences[k]);
    });
  }
  add('K',0,'','Counting to 20','kCount kCount kCount kCount kMove kMove kCount kTen kTen kTen');
  add('K',1,'','Order and compare','kNext kBefore kCompare kFewer kCompare kNext kBefore kBack kDifference kDifference');
  add('K',2,'add','Addition','kJoin kJoin kJoin kJoin kJoin kJoin kJoin kJoin kHidden kHidden');
  add('K',2,'subtract','Subtraction','kTake kTake kTake kTake kTake kTake kTake kTake kGone kGone');
  add('K',2,'share','Groups and sharing','kRows kRows kRows kShare kShare kShare kShare kShare kShare kLeft');
  add('K',3,'','Shapes and position','kSides kSides kSides kSides kSolid kSolid kSolid kPosition kRoute kRoute');
  add('K',4,'','Sorting and patterns','kSort kSort kPattern kPattern kPattern kPattern kPattern kTriple kTriple kTriple');
  add('K',5,'','Measurement and data','kMeasure kMeasure kLonger kLonger kMass kMass kDay kVote kVote kLead');
  add(1,0,'','Numbers to 120','yBuild yBuild yBreak yBreak yBigger yBuild yBigger yAfter yAfter yOrder');
  add(1,1,'','Addition','yOn yOn yBond yDouble yNear yMake yMake yTens yMake yPlus');
  add(1,2,'','Subtraction','yTake yTake yGap yCompare yBack yInverse yLess yBack yMinus yDistance');
  add(1,8,'multiply','Equal groups','yRows yRows yRows ySkip yRows ySkip yRows ySkip yPackets yMissingGroups');
  add(1,8,'divide','Sharing','yShare yHalf yShare yHalf yShare yHalf yShare yHalf yMissingGroups yRemainder');
  add(1,3,'','Shapes and patterns','ySides ySides ySides yFold yFold yPattern yPattern yRoute yRoute yRoute');
  add(1,4,'','Measurement','yLength yLength yLonger yLonger yRuler yMass yMassGap yCups yCups yCupsBoth');
  add(1,5,'','Money','yCoins yCoins yCoins yCoins yCoins yBuy yChange yChange yPriceGap yShop');
  add(1,6,'','Time','yClock yClock yClock yClock yClock yClock yLater yLater yLater yDuration');
  add(1,7,'','Data and graphs','yVotes yVotes yVoteTotal yVoteGap yVoteGap yBar yBarTotal yBarGap yVoteLost yVoteMore');
  add(1,8,'','Problem solving','yCollect yGive yFind yMore yStart yLost yPackets yShare yTwo yUndo');
  add(2,0,'','Numbers to 1,000','zBuild zBuild zBuild zValue zGreater zRename zStep zStep zRename zStep');
  operations(2,1,[
    'zAddParts zNextTen zNear zRoundAdd zAddParts zAddTrade zAddTrade zCarry zAddTrade zMissingAdd',
    'zSubParts zBridge zCountUp zRoundSub zSubParts zBorrow zLibrary zHundred zBorrow zZero',
    'zArray zArray zArray zArray zFour zRotate zSplitTimes zSplitTimes zMissingRows zExtraRow',
    'zShare zPack zShare zPack zShare zPack zInverse zInverse zLeft zBoxes'
  ]);
  add(2,3,'','Fractions','zFraction zFraction zFraction zFraction zRest zSame zSame zPiece zPiece zWhole');
  add(2,4,'','Measurement','zRuler zRuler zMetres zRibbon zMass zHeavy zPour zPour zEstimate zBottle');
  add(2,5,'','Time and money','zClock zClock zClock zLater zWait zCoins zTarget zChange zBasket zDeal');
  add(2,6,'','Geometry','zPolygon zPolygon zJoin zMirror zMirror zTurn zTurn zTurn zTurn zJoin');
  add(2,7,'','Data','zRead zRead zTotal zGap zHowMany zReadBar zGapBar zTotalBar zHidden zMove');
  add(2,7,'patterns','Number patterns','zSequence zSequence zSequence zSequence zSequence zGrowing zGrowing zAlternate zTile zTile');
  add(2,7,'stories','Problem solving','zGain zLoss zStart zStartLoss zTwice zSpread zMore zTwo zBalance zUndo');
  add(3,0,'','Place value','tCompose tCompose tValue tRename tCompare tOrder tRound tRound tRound tBoundary');
  add(3,1,'add','Addition','tAddSplit tBridge tAdjust tAddSplit tAddColumn tAddColumn tAddColumn tAddColumn tAddColumn tMissing');
  add(3,1,'subtract','Subtraction','tSubtract tUp tAdjustSub tSubtract tSubColumn tSubColumn tZero tSubColumn tZero tStart');
  add(3,2,'multiply','Multiplication','tRows tRows tRows tFive tFive tNine tProduct tProduct tProduct tProduct');
  add(3,2,'divide','Division','tDivide tDivide tShare tShare tShare tShare tLeft tFull tCarry tPencils');
  add(3,3,'','Fractions','tLine tLine tLine tCompareFrac tCompareFrac tEquivalent tFracSum tFracDiff tOf tRebuild');
  add(3,4,'','Measurement','tLength tMass tLengthGap tMassGap tArea tPerimeter tArea tSide tFence tCut');
  add(3,6,'','Geometry','tAngle tAngle tAngle tTurn tTurn tTurn tGrid tRoute tRoute tBackRoute');
  add(3,5,'','Time and money','tClock tClock tElapsed tFinish tElapsed tBegin tEstimate tSpend tCopies tBudget');
  add(3,7,'','Data and chance','tBar tBar tBarGap tBarSum tBarMissing tChance tLeast tTrial tTrialGap tTrialRest');
  add(3,7,'stories','Problem solving','tLost tBefore tBoth tFewer tSell tTeam tUndo tPair tBuyPacks tSurplus');
  add(4,0,'','Whole numbers','rBuild rBuild rValue rRename rCompare rRound rRound rNext rLeast rBound');
  add(4,1,'add','Addition','rAddPart rAddPart rAddNear rAddRound rAddCol rAddCol rAddCol rAddThree rAddMissing rAddLimit');
  add(4,1,'subtract','Subtraction','rSubPart rSubPart rSubNear rSubGap rSubCol rSubCol rSubCol rSubCol rSubMissing rSubStart');
  add(4,1,'multiply','Multiplication','rTimes rTimes rSplit rSplit rSplit rSeat rSeat rSeat rProduct rProduct');
  add(4,1,'divide','Division','rDivide rEstimate rDivide rDivide rLong rRem rBus rAdjust rLeft rLong');
  add(4,0,'factors','Factors and multiples','rFactor rMultiple rFactor rEven rRule rPairs rCommon rMeet rBundles rCycle');
  add(4,2,'','Fractions','rLine rEqual rLine rWhole rMix rFracAdd rFracSub rGreater rOf rRecover');
  add(4,2,'decimals','Decimals','rDecimal rDecimal rDecimal rDecCompare rDecPlace rDecRound rDecAdd rDecAdd rDecSub rDecGap');
  add(4,3,'','Measurement','rMetres rKilos rPerim rArea rSide rWidth rCut rEdge rTiles rFence');
  add(4,4,'','Geometry','rShift rMirror rTurn rTurn rAngle rStraight rStraight rTriangle rEqualAngle rAround');
  add(4,5,'','Time and money','rClock rClock24 rElapsed rEnd rStart rSpend rChange rBill rBudget rLedger');
  add(4,6,'','Data and chance','rGraph rGraph rGap rGraphTotal rScale rMissing rChance rReplace rKeep rSwap');
  add(4,7,'','Problem solving','rDiff rPair rPacks rOrchard rReverse rUnknown rFractionLeft rRatio rTrip rSeats');
  for(const y of [5,6]){
    const last=y===6;
    add(y,0,'',last?'Whole numbers and decimals':'Whole numbers',
      'place compare place compare round round place compare place round');
    operations(y,last?2:1,[
      'add addNear splitAdd splitAdd addNear splitAdd splitAdd splitAdd addNear splitAdd',
      'subtract subNear exchange splitSub exchange splitSub splitSub exchange subNear splitSub',
      'times times times mult mult mult mult mult mult mult',
      'divide divide splitDivide splitDivide splitDivide splitDivide remain remain pack offer'
    ]);
    add(y,0,'factors','Factors and multiples','factor factor multiple factor multiple factor multiple factor multiple multiple');
    add(y,last?1:2,'','Fractions','equivalent fracSum common common mixed mixed fracTimes fracTimes '+(last?'fracDivide fracDivide':'common fracTimes'));
    add(y,last?1:2,'decimals','Decimal operations','decimal decAdd decSub decAdd decSub decTimes decTimes decDivide decTimes decDivide');
    add(y,last?1:3,last?'percent':'','Percentages','percent percent percent discount discount change change reverse reverse reverse');
    add(y,last?1:3,'ratio','Ratio and rates','ratio ratio ratio rate rate rate speed speed ways ways');
    add(y,last?3:7,last?'':'algebra','Patterns and algebra','pattern pattern order order rule rule unknown unknown unknown rule');
    if(last)add(y,0,'integers','Integers and coordinates','integer integer integer integer integer signed signed signed signed signed');
    add(y,4,'','Measurement',
      'units perimeter area triArea triArea volume volume capacity capacity capacity');
    add(y,5,'','Geometry',
      y===5?'turn grid grid angle triangle triangle triArea triArea triangle triangle':
      'grid signed angle triangle triangle triArea triArea circle circle circle');
    add(y,6,'','Data and chance',
      'graph range range mean mean chance chance expected expected average');
    add(y,7,'','Problem solving',
      'story cost scale scale rate speed pack ways ways '+(last?'reverse':'discount'));
  }
  window.mathsPath=year=>plans[year]||[];
})();
