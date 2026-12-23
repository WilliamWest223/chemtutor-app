/* Chapter 15 — Solutions of Acids and Bases */
CT.chapter({
id: 15, course: 2,
title: "Solutions of Acids and Bases",
blurb: "Every acid-base problem is an equilibrium problem. Once you can tell strong from weak and set up an ICE table, this whole chapter is one method applied over and over.",
sections: [

/* ---------------- 15.1 ---------------- */
{
id:"15.1", title:"Brønsted-Lowry Acids and Bases",
objectives:["Spot the proton donor and the proton acceptor","Pair each acid with its conjugate base","Distinguish Brønsted-Lowry from Arrhenius and Lewis definitions","Recognize amphoteric species"],
blocks:[
  { t:"table", cap:"Three definitions, increasing in generality", head:["Definition","Acid","Base","Limitation"], rows:[
    ["**Arrhenius**","produces [[H^+]] in water","produces [[OH^-]] in water","only works in water"],
    ["**Brønsted-Lowry**","**proton donor**","**proton acceptor**","the one this course uses"],
    ["**Lewis**","electron-pair **acceptor**","electron-pair **donor**","most general; covers [[BF3]] and metal ions"]
  ]},
  { t:"idea", title:"Why Brønsted-Lowry is the useful one", x:"Arrhenius cannot explain why [[NH3]] is a base — it contains no OH⁻. Brønsted-Lowry handles it easily: ammonia **accepts a proton** from water to become [[NH4^+]]. Broadening from *produces OH⁻* to *accepts H⁺* covers far more chemistry with no extra complexity." },
  { t:"fig", v:"conjugatePairs", cap:"A proton transfer always creates two conjugate pairs. Members of a pair differ by exactly one H⁺." },
  { t:"defs", items:[
    ["Conjugate base","What remains after an acid donates its proton. Always has one fewer H and one more negative charge."],
    ["Conjugate acid","What forms after a base accepts a proton. Always has one more H and one more positive charge."],
    ["Conjugate pair","Two species differing by exactly one H⁺."]
  ]},
  { t:"steps", title:"Identifying conjugate pairs", items:[
    { do:"Find the species that **lost** an H⁺ going left to right — that reactant is the acid.", why:"Its product form is the conjugate base." },
    { do:"Find the species that **gained** an H⁺ — that reactant is the base.", why:"Its product form is the conjugate acid." },
    { do:"Pair them across the arrow, never on the same side.", why:"A conjugate pair always straddles the reaction arrow." }
  ]},
  { t:"ex", label:"Identifying all four species", q:"Label the acid, base, conjugate acid, and conjugate base in:  [[NH3]] + [[H2O]] ⇌ [[NH4^+]] + [[OH^-]]",
    steps:[
      { do:"Track the hydrogens. NH₃ became NH₄⁺, so it gained a proton.", why:"Gaining H⁺ makes it the BASE." },
      { do:"H₂O became OH⁻, so it lost a proton.", why:"Losing H⁺ makes it the ACID." },
      { do:"Pair them across the arrow.", math:"NH_3/NH_4^+  and  H_2O/OH^-" },
      { do:"Assign the product labels.", math:"NH_4^+ = conjugate acid,  OH^- = conjugate base" }
    ], ans:"NH_3 base, H_2O acid, NH_4^+ conj. acid, OH^- conj. base" },
  { t:"warn", title:"Amphoteric species", x:"**Water is amphoteric** — it acts as an acid with bases and as a base with acids. So are [[HCO3^-]], [[HSO4^-]], and [[H2PO4^-]]. Whether one behaves as an acid or a base depends entirely on what it meets. Never assume; look at what the other reactant is doing." },
  { t:"eq", eq:"2H_2O \\rightleftharpoons H_3O^+ + OH^-",
    cap:"**Autoionization of water** — water acting as both acid and base with itself." },
  { t:"idea", title:"The strength relationship", x:"**The stronger the acid, the weaker its conjugate base.** [[HCl]] is a very strong acid, so [[Cl^-]] is an extremely weak base — it has essentially no tendency to take a proton back. Conversely, the weak acid [[HCN]] has a reasonably strong conjugate base in [[CN^-]]. You will make this quantitative in section 15.6." }
],
cards:[
  { front:"Brønsted-Lowry definitions", back:"**Acid** = proton (H⁺) donor. **Base** = proton acceptor." },
  { front:"Arrhenius vs Brønsted-Lowry vs Lewis", back:"**Arrhenius**: produces H⁺ / OH⁻ in water. **Brønsted-Lowry**: donates / accepts H⁺. **Lewis**: accepts / donates an electron pair (most general)." },
  { front:"What is a conjugate base?", back:"What remains after an acid donates its proton — one fewer H, one more negative charge." },
  { front:"What is a conjugate acid?", back:"What forms after a base accepts a proton — one more H, one more positive charge." },
  { front:"How do you spot a conjugate pair?", back:"Two species differing by exactly one H⁺, always on opposite sides of the arrow." },
  { front:"What does **amphoteric** mean? Give examples.", back:"Can act as either an acid or a base depending on the partner. H₂O, HCO₃⁻, HSO₄⁻, H₂PO₄⁻." },
  { front:"Relationship between acid strength and conjugate base strength", back:"Inverse. A stronger acid has a weaker conjugate base. HCl is strong, so Cl⁻ is a negligible base." },
  { front:"Autoionization of water", back:"2H₂O ⇌ H₃O⁺ + OH⁻. Water acting as both acid and base with itself." }
],
quiz:[
  { q:"In [[HF]] + [[H2O]] ⇌ [[F^-]] + [[H3O^+]], the conjugate base of HF is", choices:["H₂O","F⁻","H₃O⁺","HF"], a:1, why:"HF donates a proton to become F⁻. What remains after donation is the conjugate base." },
  { q:"A Brønsted-Lowry base is defined as a", choices:["proton donor","proton acceptor","electron-pair acceptor","substance producing OH⁻"], a:1, why:"Accepting H⁺ is the Brønsted-Lowry definition. Producing OH⁻ is the narrower Arrhenius definition." },
  { q:"Which species is **amphoteric**?", choices:["Cl⁻","HCO₃⁻","Na⁺","CH₄"], a:1, why:"Bicarbonate can donate its proton to become CO₃²⁻ or accept one to become H₂CO₃." },
  { q:"The conjugate acid of [[NH3]] is", choices:["NH₂⁻","NH₄⁺","N₂","NH₃OH"], a:1, why:"Accepting a proton adds one H and one positive charge: NH₄⁺." },
  { q:"If [[HCN]] is a weak acid, its conjugate base [[CN^-]] is", choices:[
    "an extremely weak base",
    "a reasonably strong base",
    "neutral",
    "a strong acid"
  ], a:1, why:"Weak acid means a relatively strong conjugate base — the inverse relationship. Cyanide readily takes protons back." },
  { q:"Which definition of acids and bases is the most general?", choices:["Arrhenius","Brønsted-Lowry","Lewis","they are equally general"], a:2, why:"The Lewis definition covers everything the others do, plus species like BF₃ and metal ions that involve no proton transfer at all." },
  {"q": "In [[NH3]] + [[H2O]] ⇌ [[NH4^+]] + [[OH^-]], water acts as the", "choices": ["Brønsted-Lowry acid", "Brønsted-Lowry base", "conjugate acid", "spectator"], "a": 0, "why": "Water loses H⁺ to become OH⁻, so it is the acid; NH₃ is the base."},
  {"q": "The conjugate base of [[H2PO4^-]] is", "choices": ["H₃PO₄", "PO₄³⁻", "HPO₄²⁻", "H₃O⁺"], "a": 2, "why": "Remove one H⁺: H₂PO₄⁻ → HPO₄²⁻."},
  {"q": "Which pair is a conjugate acid-base pair?", "choices": ["HNO₃ / NO₂⁻", "H₂SO₄ / SO₄²⁻", "NH₄⁺ / NH₂⁻", "HNO₂ / NO₂⁻"], "a": 3, "why": "Members of a pair differ by exactly one H⁺. HNO₂/NO₂⁻ qualifies; the others differ by two H⁺ or mismatch the species."},
  {"q": "A stronger acid has a conjugate base that is", "choices": ["stronger", "weaker", "the same strength", "always neutral"], "a": 1, "why": "Strength is inverse across a conjugate pair."},
  {"q": "Which species can act as **both** a Brønsted-Lowry acid and base?", "choices": ["H₂PO₄⁻", "NO₃⁻", "NH₄⁺", "Cl⁻"], "a": 0, "why": "H₂PO₄⁻ can donate H⁺ (to HPO₄²⁻) or accept one (to H₃PO₄); the others can only do one or neither."}
],
problems:[
  { q:"What is the **conjugate base** of [[H2SO4]]? Give the formula.",
    answer:["HSO4-","hso4-","HSO4^-"], kind:"text",
    hint:"Remove one H⁺ — the charge becomes one more negative.",
    solution:"Removing one proton from H₂SO₄ gives HSO₄⁻, the hydrogen sulfate (bisulfate) ion." },
  { q:"What is the **conjugate acid** of [[HCO3^-]]? Give the formula.",
    answer:["H2CO3","h2co3"], kind:"text",
    hint:"Add one H⁺ — the charge becomes one more positive.",
    solution:"Adding a proton to HCO₃⁻ gives H₂CO₃, carbonic acid. Note that HCO₃⁻ is amphoteric — its conjugate base is CO₃²⁻." },
  {"q": "What is the **conjugate base** of [[H2PO4^-]]? Give the formula.", "answer": ["HPO4^2-", "HPO42-", "hpo4^2-", "hpo42-", "HPO4 2-"], "kind": "text", "hint": "Remove one H⁺; charge goes one more negative.", "solution": [{"do": "Remove one proton from H₂PO₄⁻.", "math": "H_2PO_4^- \\rightarrow HPO_4^{2-} + H^+"}]},
  {"q": "What is the **conjugate acid** of [[CH3COO^-]]? Give the formula.", "answer": ["CH3COOH", "ch3cooh", "HC2H3O2", "hc2h3o2"], "kind": "text", "hint": "Add one H⁺; charge goes one more positive.", "solution": [{"do": "Add a proton to acetate.", "math": "CH_3COO^- + H^+ \\rightarrow CH_3COOH"}]},
  {"q": "What is the **conjugate acid** of methylamine, [[CH3NH2]]? Give the formula.", "answer": ["CH3NH3+", "CH3NH3^+", "ch3nh3+", "ch3nh3^+"], "kind": "text", "hint": "Amine nitrogen accepts H⁺.", "solution": [{"do": "The N lone pair accepts a proton: one more H, +1 charge.", "math": "CH_3NH_2 + H^+ \\rightarrow CH_3NH_3^+"}]},
  {"q": "What is the **conjugate base** of [[H3PO4]]? Give the formula.", "answer": ["H2PO4-", "H2PO4^-", "h2po4-", "h2po4^-"], "kind": "text", "hint": "Remove one H⁺.", "solution": [{"do": "Lose one proton.", "math": "H_3PO_4 \\rightarrow H_2PO_4^- + H^+"}]},
  {"q": "In  [[HS^-]] + [[H2O]] ⇌ [[S^2-]] + [[H3O^+]], which **reactant** is the Brønsted-Lowry acid? Give the formula.", "answer": ["HS-", "HS^-", "hs-", "hs^-"], "kind": "text", "hint": "The acid is the reactant that loses H⁺.", "solution": [{"do": "HS⁻ becomes S²⁻, losing H⁺, so HS⁻ is the acid.", "math": "HS^- \\rightarrow S^{2-} + H^+"}, {"do": "H₂O gains H⁺ to become H₃O⁺, so it is the base."}]},
  {"q": "What is the **conjugate base** of the hydronium ion, [[H3O^+]]? Give the formula.", "answer": ["H2O", "h2o"], "kind": "text", "hint": "Remove one H⁺.", "solution": [{"do": "H₃O⁺ loses a proton to give water.", "math": "H_3O^+ \\rightarrow H_2O + H^+"}]}
]
},

/* ---------------- 15.2 ---------------- */
{
id:"15.2", title:"pH and pOH",
objectives:["Define pH and pOH","Calculate pH from [H3O+] and vice versa","Use Kw","Classify solutions as acidic, basic, or neutral"],
blocks:[
  { t:"eq", hero:true, eq:"K_w = [H_3O^+][OH^-] = 1.0 \\times 10^{-14}   at  25 degC",
    cap:"The **ion product of water**. This holds in every aqueous solution, acidic or basic." },
  { t:"idea", title:"Why Kw is so useful", x:"Because the product is fixed, **[H₃O⁺] and [OH⁻] are inversely locked**. Raise one and the other must fall. In pure water they are equal at 1.0 × 10⁻⁷ M each. If you know either concentration, you immediately know the other." },
  { t:"eq", hero:true, eq:"pH = -\\log[H_3O^+]    pOH = -\\log[OH^-]    pH + pOH = 14.00",
    cap:"The p-function means take the negative base-10 logarithm." },
  { t:"eq", eq:"[H_3O^+] = 10^{-pH}    [OH^-] = 10^{-pOH}", cap:"Working backward from pH." },
  { t:"fig", v:"phScale", cap:"The pH scale. Each unit is a factor of 10 in hydronium concentration." },
  { t:"table", cap:"Classifying a solution at 25 °C", center:true,
    head:["","[H₃O⁺]","pH"], rows:[
    ["**Acidic**","> 1.0 × 10⁻⁷","**< 7**"],
    ["**Neutral**","= 1.0 × 10⁻⁷","**= 7**"],
    ["**Basic**","< 1.0 × 10⁻⁷","**> 7**"]
  ]},
  { t:"warn", title:"pH 7 is only neutral at 25 °C", x:"Kw increases with temperature, so neutral pH shifts. At 60 °C, Kw is about 9.6 × 10⁻¹⁴ and neutral water has pH 6.51 — still neutral, because [H₃O⁺] still equals [OH⁻], just not at 7.00. Exam questions occasionally test this." },
  { t:"ex", label:"pH calculations both directions", q:"(a) Find the pH of 0.0025 M [[HCl]]. (b) A solution has pH 9.40 — find [H₃O⁺] and [OH⁻].",
    steps:[
      { do:"(a) HCl is a strong acid, so it ionizes completely.", math:"[H_3O^+] = 0.0025 M" },
      { do:"Take the negative log.", math:"pH = -\\log(0.0025) = 2.60" },
      { do:"(b) Work backward from pH.", math:"[H_3O^+] = 10^{-9.40} = 3.98\\times10^{-10} M" },
      { do:"Find pOH.", math:"pOH = 14.00 - 9.40 = 4.60" },
      { do:"Convert.", math:"[OH^-] = 10^{-4.60} = 2.51\\times10^{-5} M" },
      { do:"Check with Kw.", math:"(3.98\\times10^{-10})(2.51\\times10^{-5}) = 1.0\\times10^{-14}  \\checkmark" }
    ], ans:"(a) pH = 2.60  (b) [H_3O^+] = 4.0\\times10^{-10} M, [OH^-] = 2.5\\times10^{-5} M" },
  { t:"tip", title:"Significant figures in pH", x:"Only the digits **after the decimal point** in a pH count as significant. A concentration of 0.0025 M has 2 sig figs, so its pH is written **2.60** — two digits after the decimal. The 2 before the decimal only conveys the power of ten. This rule is graded and easy to lose points on." },
  { t:"p", x:"Because pH is logarithmic, **each unit is a factor of 10**. A solution at pH 3 has 100 times the hydronium concentration of one at pH 5, and 10 000 times that of pH 7. This is why small pH shifts in blood or soil are biologically significant." }
],
cards:[
  { front:"What is Kw and its value at 25 °C?", back:"Kw = [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴. It holds in every aqueous solution." },
  { front:"pH and pOH definitions", back:"pH = −log[H₃O⁺], pOH = −log[OH⁻], and pH + pOH = 14.00 at 25 °C." },
  { front:"How do you get concentration from pH?", back:"[H₃O⁺] = 10^(−pH)." },
  { front:"pH ranges for acidic, neutral, and basic at 25 °C", back:"Acidic pH < 7 · Neutral pH = 7 · Basic pH > 7." },
  { front:"Is pH 7 always neutral?", back:"Only at 25 °C. Kw rises with temperature, so neutral pH drops — at 60 °C neutral water is pH 6.51." },
  { front:"Sig fig rule for pH", back:"Only digits AFTER the decimal count. 0.0025 M (2 sig figs) gives pH = 2.60." },
  { front:"How much does one pH unit represent?", back:"A factor of 10 in [H₃O⁺]. pH 3 is 100× more acidic than pH 5." },
  { front:"[H₃O⁺] and [OH⁻] in pure water at 25 °C", back:"Both equal 1.0 × 10⁻⁷ M." }
],
quiz:[
  { q:"A solution has [H₃O⁺] = 1.0 × 10⁻³ M. Its pH is", choices:["3.00","−3.00","11.00","1.0"], a:0, why:"pH = −log(1.0 × 10⁻³) = 3.00." },
  { q:"A solution with pH 11.0 has [OH⁻] equal to", choices:["1.0 × 10⁻¹¹ M","1.0 × 10⁻³ M","1.0 × 10⁻¹⁴ M","11 M"], a:1, why:"pOH = 14.0 − 11.0 = 3.0, so [OH⁻] = 10⁻³ M." },
  { q:"How many times more acidic is a pH 2 solution than a pH 5 solution?", choices:["3×","30×","1000×","100×"], a:2, why:"Three pH units means 10³ = 1000 times the hydronium concentration." },
  { q:"In a **basic** solution at 25 °C", choices:[
    "[H₃O⁺] > [OH⁻]",
    "[H₃O⁺] < [OH⁻]",
    "[H₃O⁺] = [OH⁻]",
    "[OH⁻] = 0"
  ], a:1, why:"Basic means excess hydroxide. Neither concentration is ever zero, because Kw must be satisfied." },
  { q:"The pH of 0.010 M [[HNO3]] is", choices:["1.00","2.00","0.010","12.00"], a:1, why:"Nitric acid is strong, so [H₃O⁺] = 0.010 M and pH = −log(0.010) = 2.00." },
  { q:"If pOH = 4.20, then pH equals", choices:["4.20","9.80","14.00","−4.20"], a:1, why:"pH = 14.00 − 4.20 = 9.80, a basic solution." },
  {"q": "A solution has pH 9.30. It is", "choices": ["acidic", "basic", "neutral", "cannot tell without Kw"], "a": 1, "why": "pH > 7 at 25 °C means basic."},
  {"q": "A solution has [OH⁻] = 1.0 × 10⁻¹⁰ M. Its pH is", "choices": ["10.00", "−10.00", "4.00", "7.00"], "a": 2, "why": "pOH = 10.00, so pH = 14.00 − 10.00 = 4.00."},
  {"q": "Which solution is the most acidic?", "choices": ["[H₃O⁺] = 1 × 10⁻⁸ M", "[OH⁻] = 1 × 10⁻⁴ M", "pOH = 3.0", "[H₃O⁺] = 1 × 10⁻⁴ M"], "a": 3, "why": "Highest [H₃O⁺] (pH 4) wins; the others are pH 8, 10, and 11."},
  {"q": "If [H₃O⁺] doubles, pH", "choices": ["decreases by 0.30", "increases by 0.30", "doubles", "decreases by 2"], "a": 0, "why": "−log 2 = −0.30; more acid, lower pH."},
  {"q": "A solution with pOH = 9.0 has [H₃O⁺] equal to", "choices": ["1 × 10⁻⁹ M", "1 × 10⁻⁵ M", "1 × 10⁻¹⁴ M", "9 M"], "a": 1, "why": "pH = 14 − 9 = 5, so [H₃O⁺] = 10⁻⁵ M."}
],
problems:[
  { q:"What is the **pH** of a solution with [H₃O⁺] = 4.5 × 10⁻⁵ M?",
    answer:4.35, tol:0.01,
    hint:"pH = −log[H₃O⁺]. Two sig figs in the concentration means two digits after the decimal.",
    solution:"pH = −log(4.5 × 10⁻⁵) = 4.35." },
  { q:"What is **[OH⁻]** (M) in a solution with pH 3.50?",
    answer:3.16e-11, unit:"M", tol:0.04,
    hint:"Find pOH first, then convert.",
    solution:[
      { do:"Find pOH.", math:"pOH = 14.00 - 3.50 = 10.50" },
      { do:"Convert to concentration.", math:"[OH^-] = 10^{-10.50} = 3.16\\times10^{-11} M" }
    ] },
  { q:"What is the **pH** of 0.0050 M [[Ba(OH)2]]? (strong base, gives 2 OH⁻ per formula unit)",
    answer:12.0, tol:0.02,
    hint:"Ba(OH)₂ releases two hydroxides, so [OH⁻] = 2 × 0.0050.",
    solution:[
      { do:"Find the hydroxide concentration.", math:"[OH^-] = 2(0.0050) = 0.010 M" },
      { do:"Compute pOH.", math:"pOH = -\\log(0.010) = 2.00" },
      { do:"Convert to pH.", math:"pH = 14.00 - 2.00 = 12.00" }
    ] },
  {"q": "What is the **pH** of a solution with [OH⁻] = 3.2 × 10⁻⁴ M?", "answer": 10.51, "tol": 0.02, "hint": "Find pOH, then pH = 14.00 − pOH.", "solution": [{"do": "pOH from [OH⁻].", "math": "pOH = -\\log(3.2\\times10^{-4}) = 3.49"}, {"do": "Convert.", "math": "pH = 14.00 - 3.49 = 10.51"}]},
  {"q": "What is [H₃O⁺] (M) in a solution of pH 8.25?", "answer": 5.62e-09, "unit": "M", "tol": 0.04, "hint": "[H₃O⁺] = 10^(−pH).", "solution": [{"do": "Invert the log.", "math": "[H_3O^+] = 10^{-8.25} = 5.62\\times10^{-9} M"}]},
  {"q": "What is the **pOH** of a solution with [H₃O⁺] = 2.0 × 10⁻³ M?", "answer": 11.3, "tol": 0.02, "hint": "Find pH first.", "solution": [{"do": "pH.", "math": "pH = -\\log(2.0\\times10^{-3}) = 2.70"}, {"do": "pOH.", "math": "pOH = 14.00 - 2.70 = 11.30"}]},
  {"q": "What is [OH⁻] (M) when pOH = 5.60?", "answer": 2.51e-06, "unit": "M", "tol": 0.04, "hint": "[OH⁻] = 10^(−pOH).", "solution": [{"do": "Invert the log.", "math": "[OH^-] = 10^{-5.60} = 2.51\\times10^{-6} M"}]},
  {"q": "A solution has [OH⁻] = 4.0 × 10⁻⁹ M. Is it acidic, basic, or neutral? Answer with one word.", "answer": ["acidic", "Acidic"], "kind": "text", "hint": "Compare [H₃O⁺] to 1.0 × 10⁻⁷ M.", "solution": [{"do": "Use Kw.", "math": "[H_3O^+] = 1.0\\times10^{-14}/4.0\\times10^{-9} = 2.5\\times10^{-6} M"}, {"do": "pH = 5.60 < 7, so the solution is acidic."}]},
  {"q": "What is the **[OH⁻]** (M) in a solution of pH 3.20?", "answer": 1.58e-11, "unit": "M", "tol": 0.04, "hint": "pOH first.", "solution": [{"do": "pOH.", "math": "pOH = 14.00 - 3.20 = 10.80"}, {"do": "Convert.", "math": "[OH^-] = 10^{-10.80} = 1.58\\times10^{-11} M"}]}
]
},

/* ---------------- 15.3 ---------------- */
{
id:"15.3", title:"Strong Acids and Bases",
objectives:["Identify the strong acids and bases","Calculate pH of strong acid and base solutions","Handle very dilute solutions"],
blocks:[
  { t:"idea", title:"Strong means complete", x:"A **strong** acid or base ionizes **100%** in water. There is no equilibrium to solve — the reaction goes to completion, so you use a single arrow and the ion concentration equals the initial concentration. This makes strong acid pH problems one-step." },
  { t:"table", cap:"Six strong acids to memorize", head:["Formula","Name"], rows:[
    ["[[HCl]]","hydrochloric acid"],["[[HBr]]","hydrobromic acid"],["[[HI]]","hydroiodic acid"],
    ["[[HNO3]]","nitric acid"],["[[HClO4]]","perchloric acid"],["[[H2SO4]]","sulfuric acid (first proton only)"]
  ]},
  { t:"table", cap:"The strong bases (metal hydroxides)", head:["Group","Formulas"], rows:[
    ["Group 1A hydroxides","[[LiOH]], [[NaOH]], [[KOH]], [[RbOH]], [[CsOH]]"],
    ["Heavy group 2A hydroxides","[[Sr(OH)2]], [[Ba(OH)2]] — each releases **two** OH⁻"]
  ]},
  { t:"p", x:"Some textbooks also count HClO₃ as strong and Ca(OH)₂ as a strong base. This app uses the short lists above. Check which list your own course uses. The leftover ions — Li⁺ Na⁺ K⁺ Rb⁺ Cs⁺ Sr²⁺ Ba²⁺ and Cl⁻ Br⁻ I⁻ NO₃⁻ ClO₄⁻ — are **spectator ions** that do nothing to pH." },
  { t:"warn", title:"Anything not on those lists is weak", x:"[[HF]] is **not** a strong acid despite fluorine's electronegativity. [[CH3COOH]], [[H2CO3]], [[H3PO4]], and [[HCN]] are all weak. [[NH3]] is a weak base. Memorize the short strong lists — everything else is weak by default." },
  { t:"steps", title:"Strong acid pH — three steps", items:[
    { do:"Confirm it is on the strong list.", why:"Otherwise you need an ICE table from section 15.5." },
    { do:"Set [H₃O⁺] equal to the acid concentration, multiplied by the number of protons released.", math:"0.010 M HCl gives [H_3O^+] = 0.010 M" },
    { do:"Take the negative log.", math:"pH = -\\log[H_3O^+]" }
  ]},
  { t:"warn", x:"Watch **polyprotic and polybasic** species. [[Ba(OH)2]] releases **two** hydroxides, so a 0.010 M solution is 0.020 M in OH⁻. Sulfuric acid's first proton is strong (giving [H₃O⁺] equal to the acid concentration), but its second is weak (Ka = 1.2 × 10⁻²), so treating it as fully diprotic is only an approximation." },
  { t:"ex", label:"Strong base pH", q:"Calculate the pH of 0.025 M [[Ba(OH)2]].",
    steps:[
      { do:"Barium hydroxide is a strong base and releases two OH⁻.", math:"[OH^-] = 2(0.025) = 0.050 M" },
      { do:"Compute pOH.", math:"pOH = -\\log(0.050) = 1.30" },
      { do:"Convert to pH.", math:"pH = 14.00 - 1.30 = 12.70" }
    ], ans:"pH = 12.70" },
  { t:"h", x:"Very dilute strong acids" },
  { t:"warn", title:"A trap worth knowing", x:"For a strong acid below about **10⁻⁶ M**, the water's own autoionization contributes meaningfully. A 1.0 × 10⁻⁸ M HCl solution is **not** pH 8 — that would make an acid basic, which is impossible. The true pH is about 6.98, just barely acidic. If a problem gives you an absurdly dilute acid, it is testing exactly this." },
  { t:"p", x:"You will rarely need the full calculation, but you should recognize the situation. The rule of thumb: **an acid can never produce a pH above 7**, and a base can never produce one below 7, no matter how dilute." }
],
cards:[
  { front:"What does **strong** mean for an acid or base?", back:"It ionizes 100% in water. No equilibrium — the ion concentration equals the initial concentration." },
  { front:"Name the six strong acids", back:"HCl, HBr, HI, HNO₃, HClO₄, and H₂SO₄ (first proton only)." },
  { front:"Name the strong bases", back:"Group 1A hydroxides (LiOH, NaOH, KOH, RbOH, CsOH) plus Sr(OH)₂ and Ba(OH)₂." },
  { front:"Is HF a strong acid?", back:"No — HF is weak (Ka = 6.8 × 10⁻⁴), despite fluorine's electronegativity. Only the seven listed acids are strong." },
  { front:"How do you find pH of a strong acid?", back:"[H₃O⁺] equals the acid concentration times the protons released, then pH = −log[H₃O⁺]." },
  { front:"What is special about Ba(OH)₂ and Sr(OH)₂?", back:"They release TWO hydroxides per formula unit, so [OH⁻] = 2 × concentration." },
  { front:"Why isn't 1.0 × 10⁻⁸ M HCl at pH 8?", back:"Water's autoionization dominates at such low concentrations. The true pH is about 6.98 — an acid can never give pH above 7." }
],
quiz:[
  { q:"Which of these is a **weak** acid?", choices:["HCl","HNO₃","HF","HClO₄"], a:2, why:"HF is not on the list of six strong acids. Its Ka is 6.8 × 10⁻⁴, which is weak." },
  { q:"The pH of 0.0010 M [[HCl]] is", choices:["1.00","3.00","11.00","0.0010"], a:1, why:"Strong acid, so [H₃O⁺] = 0.0010 M and pH = −log(0.0010) = 3.00." },
  { q:"The [OH⁻] in 0.020 M [[Ba(OH)2]] is", choices:["0.010 M","0.020 M","0.040 M","0.0010 M"], a:2, why:"Ba(OH)₂ releases two hydroxides: 2 × 0.020 = 0.040 M." },
  { q:"Which is a strong base?", choices:["NH₃","CH₃NH₂","KOH","Mg(OH)₂"], a:2, why:"Group 1A hydroxides are strong. Ammonia and methylamine are weak bases; Mg(OH)₂ is not on the strong list." },
  { q:"A 1.0 × 10⁻⁹ M solution of [[HCl]] has a pH of approximately", choices:["9.00","7.00","5.00","−9.00"], a:1, why:"At this dilution the acid is negligible compared with water's own autoionization, so pH is essentially 7 — very slightly below." },
  { q:"For a strong acid, the equilibrium arrow used is", choices:["⇌ double arrow","→ single arrow","no arrow","↔ resonance arrow"], a:1, why:"Complete ionization means the reaction goes to completion, so a single forward arrow is correct." },
  {"q": "Which is **not** one of the six strong acids?", "choices": ["HI", "HClO₄", "HF", "HNO₃"], "a": 2, "why": "HF is weak; the six are HCl, HBr, HI, HNO₃, HClO₄, H₂SO₄."},
  {"q": "The pH of 0.050 M [[KOH]] is", "choices": ["12.70", "1.30", "13.30", "12.00"], "a": 0, "why": "[OH⁻] = 0.050, pOH = 1.30, pH = 12.70."},
  {"q": "The [OH⁻] in 0.015 M [[Sr(OH)2]] is", "choices": ["0.015 M", "0.030 M", "0.0075 M", "0.045 M"], "a": 1, "why": "Two OH⁻ per formula unit: 2 × 0.015 = 0.030 M."},
  {"q": "Which reaction correctly shows [[HI]] dissolving in water?", "choices": ["HI + H₂O ⇌ H₃O⁺ + I⁻", "HI + H₂O → H₂ + OI⁻", "HI + H₂O → HOI + H⁻", "HI + H₂O → H₃O⁺ + I⁻"], "a": 3, "why": "Strong acid: complete ionization, single arrow."},
  {"q": "To make a solution of pH 12.00 you need [[NaOH]] at", "choices": ["0.0010 M", "12 M", "0.010 M", "1.0 × 10⁻¹² M"], "a": 2, "why": "pOH = 2.00, so [OH⁻] = 0.010 M = [NaOH]."}
],
problems:[
  { q:"What is the **pH** of 0.045 M [[HNO3]]?",
    answer:1.35, tol:0.02,
    hint:"Nitric acid is strong, so [H₃O⁺] equals the concentration.",
    solution:"pH = −log(0.045) = 1.35." },
  { q:"What is the **pH** of 0.0080 M [[NaOH]]?",
    answer:11.90, tol:0.02,
    hint:"Find pOH first, then subtract from 14.",
    solution:[
      { do:"Strong base, one OH⁻ per formula unit.", math:"[OH^-] = 0.0080 M" },
      { do:"Compute pOH.", math:"pOH = -\\log(0.0080) = 2.10" },
      { do:"Convert.", math:"pH = 14.00 - 2.10 = 11.90" }
    ] },
  {"q": "What is the **pH** of 0.0125 M [[HBr]]?", "answer": 1.9, "tol": 0.02, "hint": "HBr is one of the six strong acids.", "solution": [{"do": "Complete ionization.", "math": "HBr + H_2O \\rightarrow H_3O^+ + Br^-"}, {"do": "[H₃O⁺] = 0.0125 M.", "math": "pH = -\\log(0.0125) = 1.90"}]},
  {"q": "What is the **pH** of 0.0030 M [[Sr(OH)2]]?", "answer": 11.78, "tol": 0.02, "hint": "Each formula unit releases two OH⁻.", "solution": [{"do": "Two OH⁻ per Sr(OH)₂.", "math": "[OH^-] = 2(0.0030) = 0.0060 M"}, {"do": "pOH.", "math": "pOH = -\\log(0.0060) = 2.22"}, {"do": "pH.", "math": "pH = 14.00 - 2.22 = 11.78"}]},
  {"q": "What concentration (M) of [[HCl]] gives a solution with pH 2.40?", "answer": 0.00398, "unit": "M", "tol": 0.04, "hint": "Strong acid: [HCl] = [H₃O⁺] = 10^(−pH).", "solution": [{"do": "Invert pH.", "math": "[HCl] = [H_3O^+] = 10^{-2.40} = 3.98\\times10^{-3} M"}]},
  {"q": "What concentration (M) of [[Ba(OH)2]] gives a solution with pH 12.30?", "answer": 0.00998, "unit": "M", "tol": 0.04, "hint": "Find [OH⁻], then divide by 2.", "solution": [{"do": "pOH.", "math": "pOH = 14.00 - 12.30 = 1.70"}, {"do": "[OH⁻].", "math": "[OH^-] = 10^{-1.70} = 0.0200 M"}, {"do": "Two OH⁻ per formula unit.", "math": "[Ba(OH)_2] = 0.0200/2 = 9.98\\times10^{-3} M"}]},
  {"q": "[[HClO4]] ionizes completely in water. Give the formula of the **anion** produced.", "answer": ["ClO4-", "ClO4^-", "clo4-", "clo4^-"], "kind": "text", "hint": "HClO₄ + H₂O → H₃O⁺ + ?", "solution": [{"do": "HClO₄ loses H⁺.", "math": "HClO_4 + H_2O \\rightarrow H_3O^+ + ClO_4^-"}]},
  {"q": "Treating the first ionization of [[H2SO4]] as complete (ignore the second), what is the pH of 0.020 M H₂SO₄?", "answer": 1.7, "tol": 0.02, "hint": "One H⁺ per H₂SO₄ in this approximation.", "solution": [{"do": "First ionization.", "math": "H_2SO_4 + H_2O \\rightarrow H_3O^+ + HSO_4^-"}, {"do": "[H₃O⁺] = 0.020 M.", "math": "pH = -\\log(0.020) = 1.70"}]}
]
},

/* ---------------- 15.4 ---------------- */
{
id:"15.4", title:"Qualitative Aspects of Weak Acids and Bases",
objectives:["Distinguish concentration from strength","Interpret Ka and Kb","Rank acids by strength","Relate percent ionization to concentration"],
blocks:[
  { t:"fig", v:"acidStrength", cap:"Strong acids ionize essentially completely; weak acids barely ionize at all. This is about the fraction, not the amount." },
  { t:"warn", title:"Strength is not concentration", x:"**Strong vs weak** describes what fraction ionizes. **Concentrated vs dilute** describes how much is dissolved. They are independent axes. A 6 M acetic acid solution is **concentrated but weak**. A 0.0001 M HCl solution is **dilute but strong**. This distinction appears on nearly every Chem 2 exam." },
  { t:"eq", hero:true, eq:"HA + H_2O \\rightleftharpoons H_3O^+ + A^-     K_a = \\frac{[H_3O^+][A^-]}{[HA]}",
    cap:"**Ka**, the acid ionization constant. Water is a pure liquid and is omitted." },
  { t:"eq", hero:true, eq:"B + H_2O \\rightleftharpoons BH^+ + OH^-     K_b = \\frac{[BH^+][OH^-]}{[B]}",
    cap:"**Kb**, the base ionization constant." },
  { t:"table", cap:"Reading Ka values", center:true, head:["Ka","pKa","Strength"], rows:[
    ["large (> 1)","negative","strong acid — ionizes completely"],
    ["10⁻² to 10⁻⁵","2 to 5","moderately weak"],
    ["10⁻⁵ to 10⁻¹⁰","5 to 10","weak"],
    ["< 10⁻¹⁰","> 10","very weak"]
  ]},
  { t:"eq", eq:"pK_a = -\\log K_a", cap:"**Lower pKa means a stronger acid** — the same inverted logic as pH." },
  { t:"tip", title:"Ranking acids quickly", x:"Given Ka values, **larger Ka = stronger acid**. Given pKa values, **smaller pKa = stronger acid**. The two rankings must agree; if yours do not, you inverted one of them." },
  { t:"h", x:"Percent ionization" },
  { t:"eq", hero:true, eq:"\\% ionization = \\frac{[H_3O^+]_{eq}}{[HA]_0} \\times 100",
    cap:"What fraction of the acid actually gave up its proton." },
  { t:"idea", title:"The counterintuitive dilution result", x:"**Percent ionization INCREASES as a weak acid is diluted** — even though the pH rises (less acidic). Diluting is a stress; by Le Châtelier the equilibrium shifts toward the side with more particles, which is the ionized side. So a larger *fraction* ionizes, but of a smaller *total*, so [H₃O⁺] still falls." },
  { t:"table", cap:"Acetic acid at different concentrations", center:true,
    head:["[HA]₀","[H₃O⁺]","% ionization","pH"], rows:[
    ["1.0 M","4.2 × 10⁻³","0.42%","2.38"],
    ["0.10 M","1.3 × 10⁻³","1.3%","2.87"],
    ["0.010 M","4.2 × 10⁻⁴","4.2%","3.38"]
  ]},
  { t:"p", x:"Read that table carefully: as concentration drops tenfold, percent ionization roughly triples while pH rises. Both statements are true simultaneously, and exam questions like to test whether you can hold both." }
],
cards:[
  { front:"Strength vs concentration — what is the difference?", back:"**Strength** = what fraction ionizes (strong vs weak). **Concentration** = how much is dissolved (concentrated vs dilute). Independent properties." },
  { front:"Ka expression for a weak acid", back:"Ka = [H₃O⁺][A⁻]/[HA]. Water is omitted as a pure liquid." },
  { front:"Kb expression for a weak base", back:"Kb = [BH⁺][OH⁻]/[B]." },
  { front:"Larger Ka means what? Larger pKa?", back:"Larger Ka = stronger acid. Larger pKa = WEAKER acid (since pKa = −log Ka)." },
  { front:"Percent ionization formula", back:"% ionization = ([H₃O⁺] at equilibrium / [HA] initial) × 100." },
  { front:"What happens to percent ionization on dilution?", back:"It INCREASES. Le Châtelier shifts toward more particles. But [H₃O⁺] still falls and pH rises." },
  { front:"Is a 6 M acetic acid solution strong or weak?", back:"Weak but concentrated. Strength is about the fraction ionized, not the amount dissolved." }
],
quiz:[
  { q:"A 6.0 M solution of acetic acid is best described as", choices:["strong and concentrated","weak and concentrated","strong and dilute","weak and dilute"], a:1, why:"Acetic acid ionizes only about 1%, so it is weak. 6.0 M is a high concentration." },
  { q:"Which acid is **strongest**?", choices:["Ka = 1.8 × 10⁻⁵","Ka = 6.8 × 10⁻⁴","Ka = 4.9 × 10⁻¹⁰","Ka = 1.3 × 10⁻²"], a:3, why:"Larger Ka means stronger. 1.3 × 10⁻² is the largest value here." },
  { q:"Which acid is strongest, given pKa values?", choices:["pKa = 2.1","pKa = 4.7","pKa = 9.2","pKa = 12.4"], a:0, why:"Lower pKa means stronger acid. pKa 2.1 corresponds to Ka ≈ 8 × 10⁻³." },
  { q:"Diluting a weak acid causes percent ionization to", choices:["decrease","increase","stay the same","become zero"], a:1, why:"Le Châtelier shifts toward the side with more particles when diluted, so a larger fraction ionizes — even though pH rises." },
  { q:"When a weak acid is diluted, the pH", choices:["decreases","increases","stays constant","doubles"], a:1, why:"[H₃O⁺] falls even though percent ionization rises, because the total amount of acid is smaller. Higher pH means less acidic." },
  { q:"Water is omitted from the Ka expression because", choices:[
    "it does not participate",
    "it is a pure liquid with essentially constant concentration",
    "it has no protons",
    "it cancels with the products"
  ], a:1, why:"Pure liquids are omitted from all equilibrium expressions — their concentration is a fixed constant." },
  {"q": "Which equation correctly represents the weak base [[NH3]] in water?", "choices": ["NH₃ + H₂O → NH₄⁺ + OH⁻", "NH₃ + H₂O ⇌ NH₂⁻ + H₃O⁺", "NH₃ + H₂O ⇌ NH₄⁺ + OH⁻", "NH₃ → N + 3H"], "a": 2, "why": "Weak means partial reaction (⇌); NH₃ accepts H⁺."},
  {"q": "Which acid is strongest?", "choices": ["pKa = 4.8", "pKa = 2.5", "pKa = 9.2", "pKa = 10.3"], "a": 1, "why": "Smaller pKa means larger Ka."},
  {"q": "Which species is a weak acid in water?", "choices": ["NH₄⁺", "Cl⁻", "Na⁺", "NO₃⁻"], "a": 0, "why": "NH₄⁺ is the conjugate acid of weak base NH₃; the others are spectators."},
  {"q": "A weak acid HA has a conjugate base A⁻ that is", "choices": ["a strong base", "a strong acid", "a spectator only if HA is weak", "a weak base"], "a": 3, "why": "Weak acid gives a conjugate base with measurable Kb (acts as a weak base)."},
  {"q": "In water, a weak acid is mostly present as", "choices": ["H₃O⁺ and A⁻", "undissociated HA", "A⁻ only", "OH⁻"], "a": 1, "why": "Ka is small, so equilibrium favors reactants."}
],
problems:[
  { q:"A 0.100 M weak acid solution has [H₃O⁺] = 1.34 × 10⁻³ M. What is its **percent ionization**?",
    answer:1.34, unit:"%", tol:0.03,
    hint:"Divide the equilibrium [H₃O⁺] by the initial acid concentration and multiply by 100.",
    solution:"(1.34 × 10⁻³ / 0.100) × 100 = 1.34%." },
  { q:"An acid has Ka = 2.5 × 10⁻⁵. What is its **pKa**?",
    answer:4.60, tol:0.02,
    hint:"pKa = −log Ka.",
    solution:"pKa = −log(2.5 × 10⁻⁵) = 4.60." },
  {"q": "When [[CH3COO^-]] acts as a weak base in water, it forms [[OH^-]] and one other species. Give its formula.", "answer": ["CH3COOH", "ch3cooh", "HC2H3O2", "hc2h3o2"], "kind": "text", "hint": "The base accepts H⁺ from H₂O.", "solution": [{"do": "Acetate takes a proton from water.", "math": "CH_3COO^- + H_2O \\rightleftharpoons CH_3COOH + OH^-"}]},
  {"q": "When [[NH4^+]] acts as a weak acid in water, it forms [[H3O^+]] and one other species. Give its formula.", "answer": ["NH3", "nh3"], "kind": "text", "hint": "The acid donates H⁺ to H₂O.", "solution": [{"do": "Ammonium donates a proton.", "math": "NH_4^+ + H_2O \\rightleftharpoons NH_3 + H_3O^+"}]},
  {"q": "Which is the stronger acid: [[HF]] (Ka = 6.8 × 10⁻⁴) or [[HNO2]] (Ka = 4.5 × 10⁻⁴)? Give the formula.", "answer": ["HF", "hf"], "kind": "text", "hint": "Larger Ka means stronger acid.", "solution": [{"do": "Compare Ka.", "math": "6.8\\times10^{-4} > 4.5\\times10^{-4}"}, {"do": "HF is stronger."}]},
  {"q": "What is the **pKa** of an acid with Ka = 3.5 × 10⁻⁸?", "answer": 7.46, "tol": 0.02, "hint": "pKa = −log Ka.", "solution": [{"do": "Take the log.", "math": "pKa = -\\log(3.5\\times10^{-8}) = 7.46"}]},
  {"q": "What is **Ka** of an acid with pKa = 4.20?", "answer": 6.31e-05, "tol": 0.04, "hint": "Ka = 10^(−pKa).", "solution": [{"do": "Invert.", "math": "K_a = 10^{-4.20} = 6.31\\times10^{-5}"}]},
  {"q": "Which is the stronger base: [[CN^-]] or [[F^-]]? (Ka of HCN = 4.9 × 10⁻¹⁰, Ka of HF = 6.8 × 10⁻⁴.) Give the formula.", "answer": ["CN-", "CN^-", "cn-", "cn^-"], "kind": "text", "hint": "Weaker conjugate acid means stronger conjugate base.", "solution": [{"do": "HCN is the far weaker acid, so CN⁻ is the stronger base.", "math": "K_a(HCN) \\ll K_a(HF)"}]}
]
},

/* ---------------- 15.5 ---------------- */
{
id:"15.5", title:"Equilibrium Calculations of Weak Acids and Bases",
objectives:["Calculate pH of a weak acid solution","Calculate pH of a weak base solution","Find Ka from pH data","Apply and check the small-x approximation"],
blocks:[
  { t:"p", x:"Weak acid pH problems are ICE table problems. The method from section 14.4 applies directly — only the names have changed. (Water is a liquid, so its column is left blank.)" },
  { t:"idea", title:"Two types of problem", x:"**Type 1** — you are given the pH (or an equilibrium concentration) and asked for **Ka or Kb**: the pH fills in x on the e row directly, then plug into Ka = x²/(C − x). **Type 2** — you are given **Ka or Kb** and asked for pH: solve x²/C = K for x (drop the −x), then convert x to pH. For a base, x is [OH⁻], so you get pOH first." },
  { t:"steps", title:"Weak acid pH — the standard method", items:[
    { do:"Write the ionization equation and the Ka expression.", math:"HA + H_2O \\rightleftharpoons H_3O^+ + A^-" },
    { do:"Set up an ICE table with x = [H₃O⁺] formed.", math:"E: [HA]_0 - x,  x,  x" },
    { do:"Substitute into Ka.", math:"K_a = \\frac{x^2}{[HA]_0 - x}" },
    { do:"Since Ka is small, approximate [HA]₀ − x ≈ [HA]₀.", math:"K_a \\approx \\frac{x^2}{[HA]_0}" },
    { do:"Solve for x, then take pH = −log x.", why:"x is the hydronium concentration." },
    { do:"**Check the 5% rule.**", math:"(x/[HA]_0)\\times100 \\leq 5\\%" }
  ]},
  { t:"eq", hero:true, eq:"x = [H_3O^+] \\approx \\sqrt{K_a \\times [HA]_0}",
    cap:"The shortcut that comes out of the approximation. Valid whenever the 5% rule holds." },
  { t:"ex", label:"Weak acid pH", q:"Calculate the pH of 0.100 M acetic acid (Ka = 1.8 × 10⁻⁵).",
    steps:[
      { do:"Set up the ICE expressions.", math:"E: 0.100-x,  x,  x" },
      { do:"Write Ka and apply the approximation.", math:"1.8\\times10^{-5} = \\frac{x^2}{0.100-x} \\approx \\frac{x^2}{0.100}" },
      { do:"Solve for x².", math:"x^2 = 1.8\\times10^{-6}" },
      { do:"Take the square root.", math:"x = 1.34\\times10^{-3} M = [H_3O^+]" },
      { do:"Check the 5% rule.", math:"(1.34\\times10^{-3}/0.100)\\times100 = 1.3\\%  \\checkmark" },
      { do:"Compute pH.", math:"pH = -\\log(1.34\\times10^{-3}) = 2.87" }
    ], ans:"pH = 2.87" },
  { t:"warn", title:"The most common weak acid error", x:"Do **not** treat a weak acid as if it were strong. For 0.100 M acetic acid the answer is **not** pH 1.00. Only about 1.3% ionizes, so [H₃O⁺] is 1.34 × 10⁻³ rather than 0.100 M — a hundredfold difference. Always check whether the acid is on the strong list before you skip the ICE table." },
  { t:"h", x:"Weak bases" },
  { t:"p", x:"The method is identical, but you solve for **[OH⁻]** and must convert through pOH at the end." },
  { t:"eq", eq:"x = [OH^-] \\approx \\sqrt{K_b \\times [B]_0}    then  pOH = -\\log x,  pH = 14 - pOH",
    cap:"The extra conversion step is where most base problems go wrong." },
  { t:"ex", label:"Weak base pH", q:"Calculate the pH of 0.150 M [[NH3]] (Kb = 1.8 × 10⁻⁵).",
    steps:[
      { do:"Write the base ionization.", math:"NH_3 + H_2O \\rightleftharpoons NH_4^+ + OH^-" },
      { do:"Apply the approximation.", math:"1.8\\times10^{-5} = \\frac{x^2}{0.150}" },
      { do:"Solve for x.", math:"x^2 = 2.70\\times10^{-6},  x = 1.64\\times10^{-3} M = [OH^-]" },
      { do:"Check the 5% rule.", math:"(1.64\\times10^{-3}/0.150)\\times100 = 1.1\\%  \\checkmark" },
      { do:"Compute pOH.", math:"pOH = -\\log(1.64\\times10^{-3}) = 2.79" },
      { do:"**Convert to pH** — do not stop at pOH.", math:"pH = 14.00 - 2.79 = 11.21" }
    ], ans:"pH = 11.21" },
  { t:"h", x:"Finding Ka from pH" },
  { t:"ex", label:"Working backward", q:"A 0.250 M solution of a weak acid has pH 3.15. Find Ka.",
    steps:[
      { do:"Convert pH to concentration.", math:"[H_3O^+] = 10^{-3.15} = 7.08\\times10^{-4} M = x" },
      { do:"That x is also [A⁻], since they form in a 1:1 ratio.", math:"[A^-] = 7.08\\times10^{-4}" },
      { do:"Find the remaining acid.", math:"[HA] = 0.250 - 7.08\\times10^{-4} \\approx 0.249" },
      { do:"Substitute into Ka.", math:"K_a = \\frac{(7.08\\times10^{-4})^2}{0.249}" },
      { do:"Compute.", math:"= 2.01\\times10^{-6}" }
    ], ans:"K_a = 2.0 \\times 10^{-6}" }
],
cards:[
  { front:"Shortcut formula for weak acid [H₃O⁺]", back:"x = √(Ka × [HA]₀), valid when the 5% rule holds." },
  { front:"Shortcut formula for weak base [OH⁻]", back:"x = √(Kb × [B]₀). Then pOH = −log x and pH = 14 − pOH." },
  { front:"Most common error in weak base problems", back:"Stopping at pOH. You must convert to pH with pH = 14 − pOH." },
  { front:"Most common error in weak acid problems", back:"Treating the weak acid as strong. 0.100 M acetic acid is pH 2.87, not 1.00." },
  { front:"How do you find Ka from pH and initial concentration?", back:"x = 10^(−pH) gives [H₃O⁺] = [A⁻]. Then Ka = x²/([HA]₀ − x)." },
  { front:"When must you use the quadratic instead of the approximation?", back:"When the 5% check fails — typically when Ka is large or the acid is very dilute." }
],
quiz:[
  { q:"The pH of 0.100 M acetic acid (Ka = 1.8 × 10⁻⁵) is closest to", choices:["1.00","2.87","4.74","7.00"], a:1, why:"x = √(1.8×10⁻⁵ × 0.100) = 1.34×10⁻³, giving pH = 2.87. Treating it as strong would wrongly give 1.00." },
  { q:"For a weak base problem, after finding x you must", choices:[
    "report pH = −log x directly",
    "find pOH from x, then convert to pH",
    "multiply x by 14",
    "take the square root again"
  ], a:1, why:"x is [OH⁻], so it gives pOH. Converting with pH = 14 − pOH is the required final step." },
  { q:"A 0.20 M weak acid has [H₃O⁺] = 2.0 × 10⁻³ M. Its Ka is approximately", choices:["2.0 × 10⁻³","2.0 × 10⁻⁵","4.0 × 10⁻⁶","1.0 × 10⁻²"], a:1, why:"Ka = x²/[HA]₀ = (2.0×10⁻³)²/0.20 = 4.0×10⁻⁶/0.20 = 2.0×10⁻⁵." },
  { q:"If the 5% rule fails, you should", choices:[
    "use the answer anyway",
    "solve the quadratic equation",
    "assume the acid is strong",
    "double your answer"
  ], a:1, why:"The approximation is invalid, so you must solve x²/([HA]₀ − x) = Ka exactly with the quadratic formula." },
  { q:"In the ICE table for a weak acid, x represents", choices:["the initial acid concentration","[H₃O⁺] at equilibrium","Ka","the pH"], a:1, why:"x is the amount of acid that ionized, which equals both [H₃O⁺] and [A⁻] at equilibrium." },
  {"q": "For 0.10 M HA with Ka = 1.0 × 10⁻⁶, [H₃O⁺] is approximately", "choices": ["1.0 × 10⁻⁶ M", "3.2 × 10⁻⁴ M", "1.0 × 10⁻⁷ M", "0.10 M"], "a": 1, "why": "x = √(KaC) = √(1.0×10⁻⁷) = 3.2 × 10⁻⁴ M."},
  {"q": "As a weak acid solution is diluted, its percent ionization", "choices": ["increases", "decreases", "stays the same", "drops to zero"], "a": 0, "why": "% ionized = √(Ka/C) × 100, which rises as C falls."},
  {"q": "The small-x approximation is valid when x/C is below", "choices": ["50%", "0.5%", "5%", "100%"], "a": 2, "why": "The standard rule: x must be under 5% of the initial concentration."},
  {"q": "In an iCe table for a weak base B + H₂O ⇌ BH⁺ + OH⁻, x equals", "choices": ["[H₃O⁺]", "[B] at equilibrium", "Kb", "[OH⁻]"], "a": 3, "why": "The product concentrations equal x (OH⁻ and BH⁺)."},
  {"q": "A weak base solution has pOH 3.0. Its pH is", "choices": ["3.0", "11.0", "7.0", "17.0"], "a": 1, "why": "pH = 14 − 3.0 = 11.0."}
],
problems:[
  { q:"Calculate the **pH** of 0.050 M [[HF]] (Ka = 6.8 × 10⁻⁴).",
    answer:2.24, tol:0.03,
    hint:"x = √(Ka × C). Then check the 5% rule.",
    solution:[
      { do:"Apply the approximation.", math:"x = \\sqrt{(6.8\\times10^{-4})(0.050)} = \\sqrt{3.40\\times10^{-5}}" },
      { do:"Compute x.", math:"x = 5.83\\times10^{-3} M" },
      { do:"Check the 5% rule.", math:"(5.83\\times10^{-3}/0.050)\\times100 = 11.7\\%" },
      { do:"This exceeds 5%, so strictly the quadratic is needed, giving x = 5.51 × 10⁻³.", math:"pH = -\\log(5.51\\times10^{-3}) = 2.26" },
      { do:"The approximate answer of 2.23 is close but the exact value is 2.26.", why:"A good illustration of why you always run the check." }
    ] },
  { q:"Calculate the **pH** of 0.200 M [[NH3]] (Kb = 1.8 × 10⁻⁵).",
    answer:11.28, tol:0.02,
    hint:"Find [OH⁻], then pOH, then pH.",
    solution:[
      { do:"Find [OH⁻].", math:"x = \\sqrt{(1.8\\times10^{-5})(0.200)} = 1.90\\times10^{-3} M" },
      { do:"Compute pOH.", math:"pOH = -\\log(1.90\\times10^{-3}) = 2.72" },
      { do:"Convert to pH.", math:"pH = 14.00 - 2.72 = 11.28" }
    ] },
  {"q": "A 0.100 M solution of a weak monoprotic acid HA has pH 2.85. Find **Ka** (use the small-x approximation).", "answer": 2e-05, "tol": 0.04, "hint": "x = [H₃O⁺] = 10^(−pH); Ka ≈ x²/C.", "solution": [{"do": "iCe table: HA ⇌ H₃O⁺ + A⁻, change +x.", "math": "[H_3O^+] = x = 10^{-2.85} = 1.41\\times10^{-3} M"}, {"do": "Small x: [HA] ≈ 0.100.", "math": "K_a = x^2/0.100 = 2.00\\times10^{-5}"}]},
  {"q": "What is the pH of 0.250 M [[HNO2]]? (Ka = 4.5 × 10⁻⁴)", "answer": 1.97, "tol": 0.02, "hint": "Ka = x²/C, solve for x.", "solution": [{"do": "iCe: HNO₂ ⇌ H₃O⁺ + NO₂⁻.", "math": "K_a = x^2/0.250"}, {"do": "Solve.", "math": "x = \\sqrt{(4.5\\times10^{-4})(0.250)} = 1.06\\times10^{-2} M"}, {"do": "pH.", "math": "pH = -\\log x = 1.97"}, {"do": "Check: x/C = 4.2% < 5%, approximation valid."}]},
  {"q": "A 0.15 M weak acid solution has pH 2.70. What **percent** of the acid is ionized?", "answer": 1.33, "unit": "%", "tol": 0.04, "hint": "% ionized = [H₃O⁺]/C × 100.", "solution": [{"do": "x from pH.", "math": "x = 10^{-2.70} = 2.00\\times10^{-3} M"}, {"do": "Percent.", "math": "\\% = (2.00\\times10^{-3}/0.15)(100) = 1.33\\%"}]},
  {"q": "A 0.200 M solution of a weak base B has pH 11.30. Find **Kb** (small-x).", "answer": 1.99e-05, "tol": 0.04, "hint": "Get pOH, then [OH⁻] = x; Kb ≈ x²/C.", "solution": [{"do": "pOH.", "math": "pOH = 14.00 - 11.30 = 2.70"}, {"do": "x = [OH⁻].", "math": "x = 10^{-2.70} = 2.00\\times10^{-3} M"}, {"do": "Kb.", "math": "K_b = x^2/0.200 = 1.99\\times10^{-5}"}]},
  {"q": "What is the pH of 0.30 M [[NH3]]? (Kb = 1.8 × 10⁻⁵)", "answer": 11.37, "tol": 0.02, "hint": "Weak base: solve for [OH⁻] = x.", "solution": [{"do": "iCe: NH₃ + H₂O ⇌ NH₄⁺ + OH⁻.", "math": "K_b = x^2/0.30"}, {"do": "Solve.", "math": "x = \\sqrt{(1.8\\times10^{-5})(0.30)} = 2.32\\times10^{-3} M"}, {"do": "pOH, then pH.", "math": "pOH = 2.63,  pH = 11.37"}]},
  {"q": "What **percent** of 0.050 M acetic acid is ionized? (Ka = 1.8 × 10⁻⁵)", "answer": 1.9, "unit": "%", "tol": 0.04, "hint": "x = √(KaC); % = x/C × 100.", "solution": [{"do": "iCe, small-x.", "math": "x = \\sqrt{(1.8\\times10^{-5})(0.050)} = 9.49\\times10^{-4} M"}, {"do": "Percent.", "math": "\\% = 9.49\\times10^{-4}/0.050 \\times 100 = 1.90\\%"}, {"do": "pH = 3.02."}]}
]
},

/* ---------------- 15.6 ---------------- */
{
id:"15.6", title:"Conjugate Strengths and Salt Solutions",
objectives:["Relate Ka and Kb of a conjugate pair","Predict whether a salt solution is acidic, basic, or neutral","Calculate the pH of a salt solution"],
blocks:[
  { t:"eq", hero:true, eq:"K_a \\times K_b = K_w = 1.0 \\times 10^{-14}",
    cap:"For a **conjugate pair only**. Equivalently: pKa + pKb = 14.00." },
  { t:"idea", title:"What this equation tells you", x:"The stronger an acid, the weaker its conjugate base — and this relationship is exactly quantitative. If acetic acid has Ka = 1.8 × 10⁻⁵, then acetate has Kb = 10⁻¹⁴/1.8 × 10⁻⁵ = 5.6 × 10⁻¹⁰. One table of Ka values gives you every Kb for free." },
  { t:"warn", x:"This relationship holds **only for a conjugate pair** — an acid and its own conjugate base. It does not relate the Ka of one acid to the Kb of some unrelated base." },
  { t:"h", x:"Will a salt solution be acidic, basic, or neutral?" },
  { t:"fig", v:"saltHydrolysis", cap:"Break the salt into its ions and ask which parent each came from. The ion from the WEAK parent is the one that reacts with water." },
  { t:"steps", title:"The method", items:[
    { do:"Split the salt into its cation and anion.", math:"NaCH_3COO -> Na^+ + CH_3COO^-" },
    { do:"For the **cation**: did it come from a strong base? If so it is a spectator. From a weak base (or is it a small highly charged metal ion)? Then it is a weak **acid**.", why:"Na⁺, K⁺, Ca²⁺ are spectators. NH₄⁺, Al³⁺, Fe³⁺ are acidic." },
    { do:"For the **anion**: did it come from a strong acid? Spectator. From a weak acid? Then it is a weak **base**.", why:"Cl⁻, NO₃⁻, ClO₄⁻ are spectators. CH₃COO⁻, F⁻, CN⁻ are basic." },
    { do:"Combine the two verdicts.", why:"If both are spectators, neutral. If one reacts, it decides. If both react, compare Ka and Kb." }
  ]},
  { t:"table", cap:"The four cases", center:true, head:["Cation from","Anion from","Example","Result"], rows:[
    ["strong base","strong acid","[[NaCl]]","**neutral**, pH 7"],
    ["strong base","weak acid","[[NaCH3COO]]","**basic**, pH > 7"],
    ["weak base","strong acid","[[NH4Cl]]","**acidic**, pH < 7"],
    ["weak base","weak acid","[[NH4CH3COO]]","compare Ka vs Kb — the larger wins"]
  ]},
  { t:"ex", label:"pH of a salt solution", q:"Calculate the pH of 0.100 M sodium acetate, [[NaCH3COO]]. (Ka of acetic acid = 1.8 × 10⁻⁵)",
    steps:[
      { do:"Split the salt.", math:"Na^+ (spectator) + CH_3COO^- (from a weak acid, so a weak base)" },
      { do:"Find Kb for acetate using the conjugate relationship.", math:"K_b = K_w/K_a = 1.0\\times10^{-14}/1.8\\times10^{-5}" },
      { do:"Compute Kb.", math:"K_b = 5.56\\times10^{-10}" },
      { do:"Treat it as a weak base problem.", math:"x = \\sqrt{(5.56\\times10^{-10})(0.100)} = 7.45\\times10^{-6} M = [OH^-]" },
      { do:"Compute pOH.", math:"pOH = -\\log(7.45\\times10^{-6}) = 5.13" },
      { do:"Convert to pH.", math:"pH = 14.00 - 5.13 = 8.87" },
      { do:"Basic, as predicted — acetate is the anion of a weak acid.", why:"Always sanity-check the answer against your qualitative prediction." }
    ], ans:"pH = 8.87 (basic)" },
  { t:"tip", title:"Small highly charged metal ions are acidic", x:"[[Al^3+]], [[Fe^3+]], and [[Cr^3+]] are acidic in water. They pull electron density from their hydration shell so strongly that a coordinated water molecule releases a proton. So a solution of [[AlCl3]] is genuinely acidic even though aluminium is a metal. Group 1A and 2A cations are large enough that this does not happen." }
],
cards:[
  { front:"Relationship between Ka and Kb of a conjugate pair", back:"Ka × Kb = Kw = 1.0 × 10⁻¹⁴. Equivalently pKa + pKb = 14.00." },
  { front:"Does Ka × Kb = Kw apply to any acid and base?", back:"No — only to a CONJUGATE pair (an acid and its own conjugate base)." },
  { front:"How do you predict whether a salt solution is acidic or basic?", back:"Split into ions. The ion from the WEAK parent reacts with water and determines the pH. Ions from strong parents are spectators." },
  { front:"NaCl, NaCH₃COO, NH₄Cl — acidic, basic, or neutral?", back:"NaCl neutral · NaCH₃COO basic (acetate is a weak base) · NH₄Cl acidic (ammonium is a weak acid)." },
  { front:"Which cations are spectators?", back:"Group 1A and heavy group 2A cations — Na⁺, K⁺, Ca²⁺, Ba²⁺. They come from strong bases." },
  { front:"Which anions are spectators?", back:"Anions of strong acids — Cl⁻, Br⁻, I⁻, NO₃⁻, ClO₄⁻." },
  { front:"Why is AlCl₃ solution acidic?", back:"Al³⁺ is small and highly charged, so it polarizes its hydration shell enough that a coordinated water releases a proton." },
  { front:"How do you find pH of a salt of a weak acid?", back:"Get Kb from Kw/Ka, then solve it as an ordinary weak base problem and convert pOH to pH." }
],
quiz:[
  { q:"An acid has Ka = 1.0 × 10⁻⁵. Its conjugate base has Kb equal to", choices:["1.0 × 10⁻⁵","1.0 × 10⁻⁹","1.0 × 10⁻¹⁴","1.0 × 10⁹"], a:1, why:"Kb = Kw/Ka = 1.0×10⁻¹⁴ / 1.0×10⁻⁵ = 1.0×10⁻⁹." },
  { q:"A solution of [[NH4Cl]] is", choices:["acidic","basic","neutral","cannot be determined"], a:0, why:"NH₄⁺ is the conjugate acid of the weak base ammonia, so it donates protons. Cl⁻ is a spectator from a strong acid." },
  { q:"A solution of [[KNO3]] is", choices:["acidic","basic","neutral","strongly basic"], a:2, why:"K⁺ comes from strong KOH and NO₃⁻ from strong HNO₃. Both are spectators, so the solution is neutral." },
  { q:"A solution of [[NaF]] is", choices:["acidic","basic","neutral","cannot be determined"], a:1, why:"F⁻ is the conjugate base of weak HF, so it accepts protons from water, generating OH⁻. Na⁺ is a spectator." },
  { q:"[[AlCl3]] dissolved in water gives an **acidic** solution because", choices:[
    "Cl⁻ is a strong base",
    "Al³⁺ is small and highly charged, causing its hydrated waters to release protons",
    "aluminium is a metal",
    "AlCl₃ is a strong acid"
  ], a:1, why:"High charge density polarizes the coordinated water molecules enough to make them proton donors." },
  { q:"For a conjugate pair, pKa + pKb equals", choices:["7.00","14.00","1.00","depends on the acid"], a:1, why:"Taking −log of Ka × Kb = 10⁻¹⁴ gives pKa + pKb = 14.00." },
  {"q": "An aqueous solution of [[NH4Cl]] is", "choices": ["acidic", "basic", "neutral", "cannot be determined"], "a": 0, "why": "NH₄⁺ is a weak acid; Cl⁻ is a spectator."},
  {"q": "An aqueous solution of [[NaCN]] is", "choices": ["basic", "acidic", "neutral", "amphoteric"], "a": 0, "why": "CN⁻ is the conjugate base of weak acid HCN."},
  {"q": "Which salt gives a **neutral** solution?", "choices": ["NaF", "NH₄NO₃", "KClO₄", "Na₂CO₃"], "a": 2, "why": "K⁺ and ClO₄⁻ come from strong base and strong acid."},
  {"q": "For a conjugate pair, Ka × Kb equals", "choices": ["1", "Ka", "1.0 × 10⁻⁷", "Kw"], "a": 3, "why": "Ka × Kb = Kw = 1.0 × 10⁻¹⁴ at 25 °C."},
  {"q": "The first conjugate base of the polyprotic acid H₃PO₄ is", "choices": ["HPO₄²⁻", "H₂PO₄⁻", "PO₄³⁻", "H₄PO₄⁺"], "a": 1, "why": "Lose one H⁺ from H₃PO₄ → H₂PO₄⁻; its Kb uses Ka1."}
],
problems:[
  { q:"Acetic acid has Ka = 1.8 × 10⁻⁵. What is **Kb** for the acetate ion?",
    answer:5.56e-10, tol:0.03,
    hint:"Kb = Kw / Ka.",
    solution:"Kb = 1.0 × 10⁻¹⁴ / 1.8 × 10⁻⁵ = 5.56 × 10⁻¹⁰." },
  { q:"[[NH3]] has Kb = 1.8 × 10⁻⁵. What is **Ka** for the ammonium ion [[NH4^+]]?",
    answer:5.56e-10, tol:0.03,
    hint:"Ka = Kw / Kb for a conjugate pair.",
    solution:"Ka = 1.0 × 10⁻¹⁴ / 1.8 × 10⁻⁵ = 5.56 × 10⁻¹⁰. This is why ammonium salts give mildly acidic solutions." },
  { q:"Calculate the **pH** of 0.100 M [[NH4Cl]]. (Ka of NH₄⁺ = 5.6 × 10⁻¹⁰)",
    answer:5.13, tol:0.03,
    hint:"NH₄⁺ is a weak acid. Use x = √(Ka × C).",
    solution:[
      { do:"Cl⁻ is a spectator; NH₄⁺ is a weak acid.", why:"Only the ammonium reacts." },
      { do:"Find [H₃O⁺].", math:"x = \\sqrt{(5.6\\times10^{-10})(0.100)} = 7.48\\times10^{-6} M" },
      { do:"Compute pH.", math:"pH = -\\log(7.48\\times10^{-6}) = 5.13" }
    ] },
  {"q": "What is **Ka** of [[NH4^+]]? (Kb of NH₃ = 1.8 × 10⁻⁵)", "answer": 5.56e-10, "tol": 0.03, "hint": "Ka × Kb = Kw for a conjugate pair.", "solution": [{"do": "Use Kw.", "math": "K_a = K_w/K_b = 1.0\\times10^{-14}/1.8\\times10^{-5} = 5.56\\times10^{-10}"}]},
  {"q": "What is **Kb** of [[HCO3^-]]  as the first conjugate base of H₂CO₃ (Ka1 = 4.3 × 10⁻⁷)?", "answer": 2.33e-08, "tol": 0.03, "hint": "Use Ka1 of the parent acid, H₂CO₃.", "solution": [{"do": "HCO₃⁻ is the conjugate base of H₂CO₃, so use Ka1.", "math": "K_b = K_w/K_{a1} = 2.33\\times10^{-8}"}]},
  {"q": "What is **Kb** of [[F^-]]? (Ka of HF = 6.8 × 10⁻⁴)", "answer": 1.47e-11, "tol": 0.03, "hint": "Kb = Kw/Ka of the conjugate acid.", "solution": [{"do": "Compute.", "math": "K_b = 1.0\\times10^{-14}/6.8\\times10^{-4} = 1.47\\times10^{-11}"}]},
  {"q": "What is the pH of 0.10 M [[NaCH3COO]]? (Ka of CH₃COOH = 1.8 × 10⁻⁵)", "answer": 8.87, "tol": 0.02, "hint": "Na⁺ is a spectator; acetate hydrolyzes as a base.", "solution": [{"do": "Dissociation.", "math": "NaCH_3COO \\rightarrow Na^+ + CH_3COO^-"}, {"do": "Hydrolysis.", "math": "CH_3COO^- + H_2O \\rightleftharpoons CH_3COOH + OH^-"}, {"do": "Kb.", "math": "K_b = K_w/K_a = 5.56\\times10^{-10}"}, {"do": "iCe, small-x.", "math": "x = [OH^-] = \\sqrt{K_b(0.10)} = 7.45\\times10^{-6} M"}, {"do": "pH.", "math": "pOH = 5.13,  pH = 8.87"}]},
  {"q": "What is the pH of 0.20 M [[NH4Cl]]? (Kb of NH₃ = 1.8 × 10⁻⁵)", "answer": 4.98, "tol": 0.02, "hint": "Cl⁻ is a spectator; NH₄⁺ is a weak acid.", "solution": [{"do": "Dissociation.", "math": "NH_4Cl \\rightarrow NH_4^+ + Cl^-"}, {"do": "Hydrolysis.", "math": "NH_4^+ + H_2O \\rightleftharpoons NH_3 + H_3O^+"}, {"do": "Ka.", "math": "K_a = K_w/K_b = 5.56\\times10^{-10}"}, {"do": "iCe, small-x.", "math": "x = \\sqrt{K_a(0.20)} = 1.05\\times10^{-5} M"}, {"do": "pH.", "math": "pH = 4.98"}]},
  {"q": "Is an aqueous solution of [[KNO2]] acidic, basic, or neutral? (HNO₂ is a weak acid.) One word.", "answer": ["basic", "Basic"], "kind": "text", "hint": "K⁺ is neutral; is NO₂⁻ the conjugate of a strong or weak acid?", "solution": [{"do": "K⁺ comes from strong base KOH: spectator."}, {"do": "NO₂⁻ is the conjugate base of weak acid HNO₂, so it hydrolyzes.", "math": "NO_2^- + H_2O \\rightleftharpoons HNO_2 + OH^-"}, {"do": "Produces OH⁻: basic."}]},
  {"q": "Is an aqueous solution of [[NaBr]] acidic, basic, or neutral? One word.", "answer": ["neutral", "Neutral"], "kind": "text", "hint": "Look at both ions' parent acid and base.", "solution": [{"do": "Na⁺ is from strong base NaOH; Br⁻ is from strong acid HBr."}, {"do": "Neither ion hydrolyzes: neutral."}]}
]
},

/* ---------------- 15.7 ---------------- */
{
id:"15.7", title:"Mixtures of Acids",
objectives:["Handle solutions containing more than one acid","Identify the dominant acid","Recognize when a weak acid contribution is negligible"],
blocks:[
  { t:"idea", title:"The dominant acid governs the pH", x:"When several acids are present, the **strongest** one usually determines [H₃O⁺] almost entirely. The weaker acids are further suppressed by the common ion effect — the hydronium already present pushes their equilibria backward, so they contribute even less than they would alone." },
  { t:"steps", title:"Solving a mixture", items:[
    { do:"Identify each acid and rank by strength.", why:"Any strong acid dominates immediately." },
    { do:"If a **strong** acid is present, calculate [H₃O⁺] from it alone.", why:"Its complete ionization swamps any weak acid contribution." },
    { do:"If all acids are **weak**, compare Ka × C for each.", why:"The larger product dominates." },
    { do:"Verify the neglected contribution is genuinely small.", why:"If two acids have comparable Ka × C, you cannot ignore either." }
  ]},
  { t:"ex", label:"Strong plus weak", q:"Find the pH of a solution 0.100 M in [[HCl]] and 0.100 M in [[CH3COOH]] (Ka = 1.8 × 10⁻⁵).",
    steps:[
      { do:"HCl is strong and ionizes completely.", math:"[H_3O^+] = 0.100 M from HCl" },
      { do:"Estimate acetic acid's contribution alone.", math:"\\sqrt{(1.8\\times10^{-5})(0.100)} = 1.3\\times10^{-3} M" },
      { do:"But with 0.100 M H₃O⁺ already present, the common ion effect suppresses it much further.", math:"x = K_a[HA]/[H_3O^+] = (1.8\\times10^{-5})(0.100)/0.100 = 1.8\\times10^{-5}" },
      { do:"That is 0.018% of the total — entirely negligible.", why:"Confirms the assumption." },
      { do:"Compute pH from the strong acid alone.", math:"pH = -\\log(0.100) = 1.00" }
    ], ans:"pH = 1.00, essentially all from the HCl" },
  { t:"warn", x:"Do **not** add the [H₃O⁺] from each acid as if they were independent. They share the same solution, so the hydronium from the strong acid suppresses the weak acid's ionization. Adding them separately overestimates the total." },
  { t:"h", x:"Two weak acids" },
  { t:"p", x:"When both acids are weak, compare **Ka × C** for each. If one product is 100 times larger, treat it as the sole source of hydronium. If they are comparable, both contribute and you would need a more careful treatment — but introductory problems are usually designed so one clearly dominates." },
  { t:"ex", label:"Two weak acids", q:"A solution is 0.10 M in [[HF]] (Ka = 6.8 × 10⁻⁴) and 0.10 M in [[HCN]] (Ka = 4.9 × 10⁻¹⁰). Which controls the pH?",
    steps:[
      { do:"Compute Ka × C for each.", math:"HF: (6.8\\times10^{-4})(0.10) = 6.8\\times10^{-5} \\\\ HCN: (4.9\\times10^{-10})(0.10) = 4.9\\times10^{-11}" },
      { do:"Compare.", math:"HF's product is about 10^6 times larger" },
      { do:"HF completely dominates; HCN is negligible.", math:"x = \\sqrt{6.8\\times10^{-5}} = 8.25\\times10^{-3} M" },
      { do:"Compute pH.", math:"pH = -\\log(8.25\\times10^{-3}) = 2.08" }
    ], ans:"HF dominates; pH = 2.08" },
  { t:"tip", x:"This is genuinely useful beyond exams. Natural waters contain many weak acids at once — carbonic, humic, silicic — and the same reasoning identifies which one is actually setting the pH." }
],
cards:[
  { front:"In a mixture of acids, which one determines the pH?", back:"The strongest one, and usually by a wide margin. Its hydronium suppresses the weaker acids further via the common ion effect." },
  { front:"How do you compare two weak acids in the same solution?", back:"Compare Ka × C for each. If one product is far larger (say 100×), treat it as the sole hydronium source." },
  { front:"Can you add the [H₃O⁺] contributions of two acids?", back:"No. They share one solution, and hydronium from the stronger acid suppresses the weaker one's ionization." },
  { front:"Strong acid plus weak acid — what is the pH?", back:"Essentially determined by the strong acid alone. The weak acid's contribution is suppressed to negligibility." }
],
quiz:[
  { q:"A solution is 0.10 M [[HCl]] and 0.10 M [[HF]]. The pH is determined primarily by", choices:["HF","HCl","both equally","neither"], a:1, why:"HCl is strong and ionizes completely, giving 0.10 M H₃O⁺. That hydronium also suppresses HF's ionization." },
  { q:"Why is the weak acid's contribution suppressed in such a mixture?", choices:[
    "It reacts with the strong acid",
    "The common ion effect — hydronium already present shifts its equilibrium left",
    "It precipitates",
    "It becomes a base"
  ], a:1, why:"H₃O⁺ is a product of the weak acid's ionization, so its presence pushes that equilibrium backward." },
  { q:"For two weak acids, the dominant one is identified by comparing", choices:["Ka alone","concentration alone","Ka × C","pKa − pH"], a:2, why:"Both strength and amount matter, and their product determines the hydronium each would generate." },
  { q:"Adding the [H₃O⁺] values calculated for each acid separately will", choices:[
    "give the exact answer",
    "overestimate the total",
    "underestimate the total",
    "give zero"
  ], a:1, why:"It ignores the mutual suppression from the common ion effect, so the sum comes out too high." },
  {"q": "In a mixture of a strong acid and a weak acid, the pH is set mainly by the", "choices": ["strong acid", "weak acid", "conjugate base", "Kw"], "a": 0, "why": "The strong acid supplies far more H₃O⁺, which also suppresses weak-acid ionization."},
  {"q": "Mixing 50 mL of 0.10 M HCl with 50 mL of 0.10 M HNO₃ gives pH", "choices": ["0.70", "1.00", "1.30", "2.00"], "a": 1, "why": "Equal volumes: [H₃O⁺] = 0.10 M, pH 1.00."},
  {"q": "Adding a strong acid to a weak acid solution makes the weak acid's percent ionization", "choices": ["decrease", "increase", "stay the same", "double"], "a": 0, "why": "Le Châtelier: extra H₃O⁺ shifts the ionization back left."},
  {"q": "For two strong acids mixed, you find [H₃O⁺] by", "choices": ["adding moles of H₃O⁺ and dividing by total volume", "averaging the pH values", "multiplying concentrations", "using Ka"], "a": 0, "why": "Complete ionization means moles of H₃O⁺ simply add."}
],
problems:[
  { q:"A solution is 0.050 M [[HNO3]] and 0.20 M [[CH3COOH]]. What is the **pH**?",
    answer:1.30, tol:0.02,
    hint:"HNO₃ is strong. Its contribution dominates entirely.",
    solution:[
      { do:"Nitric acid is strong and ionizes fully.", math:"[H_3O^+] = 0.050 M" },
      { do:"Acetic acid's contribution is suppressed to about 7 × 10⁻⁵ M — negligible.", why:"Less than 0.2% of the total." },
      { do:"Compute pH from the strong acid.", math:"pH = -\\log(0.050) = 1.30" }
    ] },
  {"q": "25.0 mL of 0.10 M [[HCl]] is mixed with 75.0 mL of 0.050 M [[HNO3]]. What is the pH?", "answer": 1.2, "tol": 0.02, "hint": "Add mmol of H₃O⁺ and divide by total volume.", "solution": [{"do": "mmol each.", "math": "2.50 + 3.75 = 6.25 mmol"}, {"do": "Total volume 100.0 mL.", "math": "[H_3O^+] = 6.25/100.0 = 0.0625 M"}, {"do": "pH.", "math": "pH = 1.20"}]},
  {"q": "50.0 mL of 0.040 M [[HCl]] is mixed with 50.0 mL of 0.060 M [[HI]]. What is the pH?", "answer": 1.3, "tol": 0.02, "hint": "Both are strong; add the mmol.", "solution": [{"do": "mmol.", "math": "2.00 + 3.00 = 5.00 mmol"}, {"do": "Volume 100.0 mL.", "math": "[H_3O^+] = 0.050 M"}, {"do": "pH.", "math": "pH = 1.30"}]},
  {"q": "A solution is 0.010 M [[HNO3]] and 0.020 M [[HBr]]. What is the pH?", "answer": 1.52, "tol": 0.02, "hint": "Both are strong acids; concentrations add.", "solution": [{"do": "Add.", "math": "[H_3O^+] = 0.010 + 0.020 = 0.030 M"}, {"do": "pH.", "math": "pH = 1.52"}]},
  {"q": "A solution is 0.050 M [[HCl]] and 0.10 M [[CH3COOH]] (Ka = 1.8 × 10⁻⁵). What is [CH₃COO⁻] (M)?", "answer": 3.6e-05, "unit": "M", "tol": 0.04, "hint": "HCl sets [H₃O⁺] ≈ 0.050; use the Ka expression.", "solution": [{"do": "The strong acid sets [H₃O⁺] ≈ 0.050 M; the weak acid adds almost nothing."}, {"do": "Ka expression.", "math": "K_a = [H_3O^+][A^-]/[HA]"}, {"do": "Solve for [A⁻].", "math": "[A^-] = (1.8\\times10^{-5})(0.10)/0.050 = 3.60\\times10^{-5} M"}]},
  {"q": "A mix is 0.050 M [[HCl]] and 0.10 M [[CH3COOH]] (Ka = 1.8 × 10⁻⁵). What is the pH?", "answer": 1.3, "tol": 0.02, "hint": "Does the weak acid change [H₃O⁺] noticeably?", "solution": [{"do": "Weak acid adds only 3.6\\times10^{-5} M, versus 0.050 M from HCl."}, {"do": "[H₃O⁺] ≈ 0.050 M.", "math": "pH = 1.30"}]}
]
},

/* ---------------- 15.8 ---------------- */
{
id:"15.8", title:"Molecular Structure and Acid Strength",
objectives:["Explain trends in binary acid strength","Explain trends in oxyacid strength","Relate structure to acidity"],
blocks:[
  { t:"idea", title:"What makes an acid strong", x:"Two things: how **easily the H–X bond breaks**, and how **stable the resulting conjugate base** is. A stable anion means the acid is happy to let the proton go. Nearly every structural trend below is really a statement about anion stability." },
  { t:"h", x:"Binary acids (H–X)" },
  { t:"table", cap:"Two competing trends", head:["Direction","Trend","Dominant factor"], rows:[
    ["**Across** a period (left → right)","acidity **increases**","**electronegativity** — a more electronegative X stabilizes the negative charge on X⁻"],
    ["**Down** a group (top → bottom)","acidity **increases**","**bond strength** — the H–X bond gets longer and weaker, so H⁺ leaves more easily"]
  ]},
  { t:"p", x:"Across period 2: [[CH4]] < [[NH3]] < [[H2O]] < [[HF]]. Down group 7A: [[HF]] < [[HCl]] < [[HBr]] < [[HI]]." },
  { t:"warn", title:"The result that surprises people", x:"[[HI]] is a **much stronger** acid than [[HF]], even though fluorine is far more electronegative. Going down a group, **bond strength wins over electronegativity**. The H–I bond is long and weak (299 kJ/mol) versus H–F's very strong 567 kJ/mol. HF is the only weak hydrohalic acid precisely because its bond is so hard to break." },
  { t:"h", x:"Oxyacids" },
  { t:"table", cap:"Two rules for oxyacids", head:["Rule","Effect","Example"], rows:[
    ["**More oxygens** on the central atom","**stronger** acid","[[HClO]] < [[HClO2]] < [[HClO3]] < [[HClO4]]"],
    ["**More electronegative** central atom (same # of O)","**stronger** acid","[[HIO3]] < [[HBrO3]] < [[HClO3]]"]
  ]},
  { t:"idea", title:"Why more oxygens means stronger", x:"Each additional oxygen is electronegative and pulls electron density away from the O–H bond, weakening it. More importantly, the extra oxygens **spread the negative charge** of the conjugate base over more atoms through resonance. [[ClO4^-]] delocalizes its charge over four oxygens and is extraordinarily stable — which is why perchloric acid is one of the strongest acids known." },
  { t:"p", x:"You can see this quantitatively in the pKa values: HClO 7.5, HClO₂ 2.0, HClO₃ −1, HClO₄ −10. Each added oxygen drops the pKa by roughly 4 to 5 units, meaning about 10⁴ to 10⁵ times stronger." },
  { t:"h", x:"Carboxylic acids" },
  { t:"p", x:"Organic acids follow the same logic. Adding electronegative atoms near the carboxyl group stabilizes the anion by pulling electron density away, making the acid stronger." },
  { t:"table", center:true, head:["Acid","pKa","Why"], rows:[
    ["[[CH3COOH]] acetic","4.76","reference"],
    ["[[CH2ClCOOH]] chloroacetic","2.86","one Cl pulls electron density"],
    ["[[CHCl2COOH]] dichloroacetic","1.29","two Cl pull harder"],
    ["[[CCl3COOH]] trichloroacetic","0.65","three Cl — nearly a strong acid"]
  ]},
  { t:"exam", x:"Expect a ranking question. Work through it systematically: (1) Same central atom, different oxygen count? More O wins. (2) Same oxygen count, different central atom? More electronegative wins. (3) Binary acids in the same group? Lower in the group wins. (4) Binary acids in the same period? More electronegative wins." }
],
cards:[
  { front:"What two factors determine acid strength?", back:"How easily the H–X bond breaks, and how stable the resulting conjugate base is." },
  { front:"Binary acid trend across a period", back:"Acidity INCREASES left to right, because a more electronegative X better stabilizes the negative charge on X⁻." },
  { front:"Binary acid trend down a group", back:"Acidity INCREASES going down, because the H–X bond gets longer and weaker. Bond strength beats electronegativity here." },
  { front:"Why is HI a stronger acid than HF?", back:"The H–I bond is long and weak (299 kJ/mol) versus H–F's very strong 567 kJ/mol. Going down a group, bond strength dominates." },
  { front:"Oxyacid rule 1: more oxygens", back:"More oxygens means a stronger acid. They pull electron density from the O–H bond and delocalize the anion's charge. HClO < HClO₂ < HClO₃ < HClO₄." },
  { front:"Oxyacid rule 2: central atom", back:"With the same number of oxygens, a more electronegative central atom gives a stronger acid. HIO₃ < HBrO₃ < HClO₃." },
  { front:"Why is HClO₄ so strong?", back:"Its conjugate base ClO₄⁻ delocalizes the negative charge over four oxygens by resonance, making it extremely stable." },
  { front:"Why is trichloroacetic acid stronger than acetic acid?", back:"Three electronegative chlorines pull electron density away, stabilizing the carboxylate anion. pKa drops from 4.76 to 0.65." }
],
quiz:[
  { q:"Which is the **strongest** acid?", choices:["HClO","HClO₂","HClO₃","HClO₄"], a:3, why:"More oxygens means stronger. Perchloric acid's conjugate base spreads its charge over four oxygens." },
  { q:"Which is the strongest acid?", choices:["HF","HCl","HBr","HI"], a:3, why:"Down a group, the weakening H–X bond dominates over electronegativity. HI has the weakest bond and is strongest." },
  { q:"[[H2O]] is a stronger acid than [[NH3]] because", choices:[
    "oxygen is larger",
    "oxygen is more electronegative, better stabilizing the resulting anion",
    "water has more hydrogens",
    "ammonia has a lone pair"
  ], a:1, why:"Across a period, higher electronegativity stabilizes the conjugate base, making the acid stronger." },
  { q:"Which is a stronger acid, [[HBrO3]] or [[HClO3]]?", choices:["HBrO₃","HClO₃","equal","cannot be determined"], a:1, why:"Same number of oxygens, so the more electronegative central atom wins. Chlorine beats bromine." },
  { q:"Trichloroacetic acid is much stronger than acetic acid because the chlorines", choices:[
    "add hydrogen atoms",
    "withdraw electron density, stabilizing the carboxylate anion",
    "make the molecule larger",
    "donate electrons"
  ], a:1, why:"Electron-withdrawing groups delocalize and stabilize the negative charge on the conjugate base." },
  { q:"HF is the only weak hydrohalic acid because", choices:[
    "fluorine is not electronegative",
    "the H–F bond is unusually strong",
    "HF does not dissolve in water",
    "F⁻ is unstable"
  ], a:1, why:"At 567 kJ/mol the H–F bond is far stronger than H–Cl, H–Br, or H–I, so the proton is much harder to remove." },
  {"q": "Which is the strongest acid?", "choices": ["HClO", "HClO₂", "HClO₄", "HClO₃"], "a": 2, "why": "Same central atom: more oxygens, stronger acid."},
  {"q": "Among binary hydrides of group 7A, the strongest acid is", "choices": ["HF", "HI", "HCl", "HBr"], "a": 1, "why": "Bond strength decreases down the group."},
  {"q": "Which is the stronger acid?", "choices": ["H₂SeO₃", "H₂SeO₂", "they are equal", "H₂SeO₄"], "a": 3, "why": "Additional terminal O raises acid strength."},
  {"q": "Across period 3, the acid strength of the hydrides increases because", "choices": ["electronegativity of the central atom increases", "bond length increases", "atomic mass increases", "the number of lone pairs decreases"], "a": 0, "why": "More electronegative atom polarizes the H–X bond, making H⁺ easier to release."},
  {"q": "Which is the stronger acid?", "choices": ["H₃PO₄", "H₂SO₄", "H₂SO₃", "H₂CO₃"], "a": 1, "why": "H₂SO₄ has the most terminal O and the most electronegative central atom here."}
],
problems:[
  { q:"Rank these by increasing acid strength and name the **strongest**: [[H2S]], [[H2O]], [[H2Se]].",
    answer:["H2Se","h2se"], kind:"text",
    hint:"These are all group 6A hydrides. Which trend applies going down a group?",
    solution:"All are group 6A binary hydrides, so the down-a-group trend applies: bond strength weakens going down, making the acid stronger. Order: H₂O < H₂S < H₂Se, so H₂Se is strongest." },
  { q:"Which is the stronger acid, [[HNO2]] or [[HNO3]]? Give the formula.",
    answer:["HNO3","hno3"], kind:"text",
    hint:"Same central atom, different oxygen count.",
    solution:"HNO₃ has three oxygens versus HNO₂'s two. More oxygens delocalize the anion's charge better, so nitric acid is far stronger — it is one of the six strong acids, while nitrous acid is weak." },
  {"q": "Which is the stronger acid: [[HCl]] or [[HBr]]? Give the formula.", "answer": ["HBr", "hbr"], "kind": "text", "hint": "Same group: bond strength falls going down.", "solution": [{"do": "H–Br is longer and weaker than H–Cl, so HBr is the stronger acid."}]},
  {"q": "Which is the stronger acid: [[H2O]] or [[H2S]]? Give the formula.", "answer": ["H2S", "h2s"], "kind": "text", "hint": "Binary hydrides, same group.", "solution": [{"do": "Going down group 6A, bonds weaken: H₂S is stronger."}]},
  {"q": "Which is the stronger acid: [[HClO]] or [[HClO3]]? Give the formula.", "answer": ["HClO3", "hclo3"], "kind": "text", "hint": "Same central atom: compare oxygens.", "solution": [{"do": "More O atoms pull electron density and stabilize the anion: HClO₃ is stronger."}]},
  {"q": "Which is the stronger acid: [[HOCl]] or [[HOBr]]? Give the formula.", "answer": ["HOCl", "hocl", "HClO", "hclo"], "kind": "text", "hint": "Same structure, different halogen electronegativity.", "solution": [{"do": "Cl is more electronegative than Br, so it stabilizes the anion better: HOCl is stronger."}]},
  {"q": "Which is the stronger acid: [[HF]] or [[HCl]]? Give the formula.", "answer": ["HCl", "hcl"], "kind": "text", "hint": "Is this a down-a-group or across-a-period question?", "solution": [{"do": "Same group: the H–Cl bond is longer and weaker than H–F, so HCl is stronger (despite F's electronegativity)."}]},
  {"q": "How many **non-hydroxyl** (terminal) oxygens does [[H3PO4]] have?", "answer": 1, "tol": 0.001, "hint": "Draw O=P(OH)₃.", "solution": [{"do": "H₃PO₄ = (HO)₃P=O: three OH groups plus one terminal O, so the count is 1."}]}
]
}

]});
