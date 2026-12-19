# Reusable topic page designs

The public previews are [archived in Git history](https://github.com/ai4betterAir/TestYourself/tree/74e47ee07bac7365ea01919a3bf13e296f7afdf1). To view them locally, use a separate checkout of that revision. Keep design/year1.js in the live site because early-topic.html loads it.

In the archive, review `topic-designs.html`, then open `topic-design.html?design=number` or another ID.
These are additive design previews. They do not replace practice, assessment, or question-bank routes.

| ID | Template | Suitable topics |
|---|---|---|
| number | Number studio | Counting, place value, addition, subtraction |
| fractions | Fraction lab | Fractions, decimals, percentages, ratio |
| geometry | Shape explorer | Shapes, angles, measurement, spatial reasoning |
| problems | Problem-solving desk | Word problems, money, algebra, multistep tasks |
| reading | Reading room | English reading, comprehension, inference |
| writing | Writing workshop | English writing, planning, revision, grammar |
| vocabulary | Word builder | Separate vocabulary, word meanings, roots, spelling |
| science | Discovery lab | Science concepts and fair investigations |
| world | World explorer | Geography, history, culture, general knowledge |
| oc | OC reasoning studio | OC reading, mathematical reasoning, thinking skills |
| selective | Selective strategy desk | Selective reasoning, reading, writing |
| naplan | NAPLAN practice desk | Year 3/5 domain practice and test familiarisation |

`topics.js` holds the 12 sample configurations: copy, artwork, accent, steps and example question.
`render.js` supplies common UI components and topic-specific model panels.
`topics.css` supplies shared responsive styles and content-driven layout variants.

For later integration, map each existing topic to a template ID, then supply its year-specific content and real question-bank adapter. Preserve the existing authentication, saved results, question selection, timers and scoring controllers. The preview includes one sample question per design, with feedback and reset; it does not save scores or run a full test. Changing the design selector replaces the current sample activity. Samples are illustrative, not a curriculum coverage claim.

## Year 1 collection

Open `topic-designs.html?year=1` for all 39 Year 1 topic designs. Each opens `topic-design.html?year=1&design=<id>`.

`year1.js` contains a topic-specific mini lesson, model/passage, four-answer sample question and explanation for every Year 1 entry in `js/subject-hub.js`: 9 Maths, 6 English, 6 Reading, 6 Vocabulary, 6 Science and 6 General Knowledge. Reading is grouped under English; the top-level English Reading card is a gateway to its six reading topics. The sample content is Year 1 introductory material, not a complete exercise bank. Existing lessons, saved progress and assessment controllers remain unchanged.
