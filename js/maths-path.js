// Each row is one published lesson. Keep lesson numbers stable for bookmarks.
// Each column after the title is one model with two related practice tasks.
(() => {
  const plans={};
  function add(year,i,op,title,sequence){
    const methods=sequence.split(' ');
    if(methods.length!==10)throw Error(year+' '+title+' needs ten models');
    (plans[year]??=[]).push({i,op,topic:[title,'10 examples and 20 practice questions.'],methods,
      href:'early-topic.html?year='+year+'&subject=maths&lesson='+i+(op?'&op='+op:'')+'&layout=compact'});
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
  add(5,0,'','Whole numbers','vBuild vValue vCompare vBuild vJump vRound vRound vValue vLow vJump');
  add(5,1,'add','Addition','vAddPart vAddNear vAddCol vAddEstimate vAddCol vAddNear vAddCol vAddPair vAddMissing vAddLimit');
  add(5,1,'subtract','Subtraction','vSubPart vSubNear vGap vSubCol vSubCol vSubNear vSubCol vSubCol vSubMissing vSubStart');
  add(5,1,'multiply','Multiplication','vProduct vProduct vDouble vBlocks vBlocks vEstimate vBlocks vNear vBlocks vNear');
  add(5,1,'divide','Division','divide divide splitDivide splitDivide splitDivide splitDivide remain remain pack offer');
  add(5,0,'factors','Factors and multiples','vDivisible vPrime vSquare vPairs vPrime vHcf vLcm vHcf vLcm vTiling');
  add(5,2,'','Fractions','vCompareFrac vImproper vPlus vMinus vPlus vTankPart vTankLitres vMixed vOf vTankWater');
  add(5,2,'decimals','Decimal operations','vReadDec vReadDec vDecCompare vToDec vDecAdd vDecSub vScaleUp vScaleDown vMoneyDec vShareDec');
  add(5,3,'','Percentages','vPercent vHalfPercent vQuarter vFifteen vPercentOf vDiscount vChange vCompareSale vReverse vTwice');
  add(5,3,'ratio','Ratio and rates','vRatio vRatio vShare vShare vRate vRate vPrice vSpeed vSpeedMin vRateGap');
  add(5,7,'algebra','Patterns and algebra','vPattern vPattern vOrder vBracket vRule vRule vSolve vSolve vBalance vIndex');
  add(5,4,'','Measurement','vMetric vTime vTravel vPerimeter vTriangle vComposite vVolume vHeight vCapacity vRise');
  add(5,5,'','Geometry','vMove vReflect vReadAngle vReadAngle vTriangleType vTriangleType vMissing vExterior vNet vSurface');
  add(5,6,'','Data and chance','vGraph vRiseGraph vRange vMode vMean vSpread vMissingMean vPredict vObserve vNoReplace');
  add(5,7,'','Problem solving','vTwoStep vOrchard vBooks vBudget vReading vLost vFence vJourney vTransfer vBest');
  add(6,0,'','Whole numbers and decimals','place compare place compare round round place compare place round');
  add(6,2,'add','Addition','add addNear splitAdd splitAdd addNear splitAdd splitAdd splitAdd addNear splitAdd');
  add(6,2,'subtract','Subtraction','subtract subNear exchange splitSub exchange splitSub splitSub exchange subNear splitSub');
  add(6,2,'multiply','Multiplication','times times times mult mult mult mult mult mult mult');
  add(6,2,'divide','Division','divide divide splitDivide splitDivide splitDivide splitDivide remain remain pack offer');
  add(6,0,'factors','Factors and multiples','factor factor multiple factor multiple factor multiple factor multiple multiple');
  add(6,1,'','Fractions','equivalent fracSum common common mixed mixed fracTimes fracTimes fracDivide fracDivide');
  add(6,1,'decimals','Decimal operations','decimal decAdd decSub decAdd decSub decTimes decTimes decDivide decTimes decDivide');
  add(6,1,'percent','Percentages','percent percent percent discount discount change change reverse reverse reverse');
  add(6,1,'ratio','Ratio and rates','ratio ratio ratio rate rate rate speed speed ways ways');
  add(6,3,'','Patterns and algebra','pattern pattern order order rule rule unknown unknown unknown rule');
  add(6,0,'integers','Integers and coordinates','integer integer integer integer integer signed signed signed signed signed');
  add(6,4,'','Measurement','units perimeter area triArea triArea volume volume capacity capacity capacity');
  add(6,5,'','Geometry','grid signed angle triangle triangle triArea triArea circle circle circle');
  add(6,6,'','Data and chance','graph range range mean mean chance chance expected expected average');
  add(6,7,'','Problem solving','story cost scale scale rate speed pack ways ways reverse');
  // Keep the original model and audio indices stable. New sets share their
  // parent lesson's artwork, and have their own bookmarks and assessments.
  window.year2Extra=[
    [0,'digits','Number lines, words and pairs','Read, order and spot odd and even numbers.'],
    [1,'mental','Mental maths','Use facts to 20 and change hundreds, tens or ones.'],
    [2,'tables','Table detectives','Find missing factors and connect multiplication with division.'],
    [3,'compare','Order fractions','Compare equal shares of the same whole.'],
    [3,'combine','Add and subtract fractions','Use matching parts up to twelfths.'],
    [4,'units','Choosing and comparing units','Measure with cups, blocks, metres, grams, kilograms and litres.'],
    [5,'minutes','Minutes and calendars','Read each minute and count days between events.'],
    [5,'prices','Dollars and cents','Write prices, compare costs and plan a purchase.'],
    [6,'solids','Shapes and repeating patterns','Sort solid shapes and follow two changing features.'],
    [6,'routes','Maps and turns','Follow paths and turn through parts of a circle.'],
    [7,'surveys','Surveys and charts','Collect results and show the same data in different ways.'],
    [7,'puzzles','Challenge problems','Use clues, draw bars and work backwards.']
  ].map(([i,op,title,description])=>({i,op,topic:[title,description],
    href:'early-topic.html?year=2&subject=maths&lesson='+i+'&op='+op+'&layout=compact'}));
  window.year4Extra=[
    [0,'notation','Number words and patterns','Round to 10, 100 or 1,000 and follow sequences.','≈ 48,000'],
    [1,'strategies','Efficient calculations','Multiply four digits by one, scale by tens and check estimates.','2,405 × 7'],
    [0,'rules','Equations and algorithms','Find missing numbers and run a rule with a decision.','? + 18 = 52'],
    [2,'unlike','Fractions with different denominators','Rename parts, add, subtract and count beyond one.','½ + ⅓'],
    [2,'places','Thousandths and rounding','Link fractions to decimals and round to a given place.','0.375'],
    [2,'decimalops','Decimal multiplication and division','Scale up, calculate and put the decimal point back.','4.68 ÷ 3'],
    [3,'scales','Scales and elapsed time','Read partial units, temperature, capacity and elapsed time.','24 °C'],
    [4,'construct','Angles and construction','Name angles, use a protractor and draw rectangles.','∠ABC'],
    [4,'symmetry','Grid maps and symmetry','Follow a grid route, reflect a shape and find its turn.','B3 → D5'],
    [4,'nets','Solids and nets','Identify faces, fold nets and sketch solid objects.','▱ ◇ △'],
    [6,'displays','Tables, line graphs and pie charts','Investigate data and choose a display.','▂ ▅ ▃ ▇'],
    [6,'trials','Chance experiments','Compare likely outcomes and investigate repeated trials.','3 in 8'],
    [7,'challenge4','Multi-step challenges','Solve puzzles with missing information, comparisons and constraints.','? × 4 + 7']
  ].map(([i,op,title,description,symbol])=>({i,op,topic:[title,description],symbol,
    href:'early-topic.html?year=4&subject=maths&lesson='+i+'&op='+op+'&layout=compact'}));
  window.extraMaths=year=>year==='4'?window.year4Extra:year==='2'?window.year2Extra:[];
  window.mathsPath=year=>plans[year]||[];
})();
