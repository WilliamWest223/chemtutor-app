/* Chapter 16 — Reactions Between Acids and Bases */
CT.chapter({
id: 16, course: 2,
title: "Reactions Between Acids and Bases",
blurb: "Titrations and buffers. Every titration problem is really a stoichiometry problem followed by an equilibrium problem — figure out which region you are in and the rest follows.",
sections: [

/* ---------------- 16.1 ---------------- */
{
id:"16.1", title:"Titrations and Equivalence Point Volume",
objectives:["Say what a titration measures","Find how much titrant reaches the equivalence point","Distinguish equivalence point from endpoint"],
blocks:[
  { t:"fig", v:"titrationSetup", cap:"Known concentration in the burette, unknown in the flask. You add titrant until the reaction is exactly complete." },
  { t:"defs", items:[
    ["Titration","Determining an unknown concentration by reacting it with a solution of known concentration."],
    ["Titrant","The known solution, delivered from the burette."],
    ["Analyte","The unknown solution, in the flask."],
    ["Equivalence point","Where stoichiometrically equal amounts have reacted. A theoretical point defined by the balanced equation."],
    ["Endpoint","Where the indicator visibly changes color. What you actually observe."],
    ["Half-equivalence point","Halfway to equivalence, where exactly half the analyte has reacted. Enormously useful — see section 16.3."]
  ]},
  { t:"warn", x:"**Equivalence point and endpoint are not the same thing.** The equivalence point is defined by stoichiometry; the endpoint is defined by your eyes and your indicator. A well-chosen indicator makes them nearly coincide, and the small gap between them is called titration error." },
  { t:"eq", hero:true, eq:"mol H^+ = mol OH^-    at the equivalence point",
    cap:"Everything about equivalence volume follows from this one statement." },
  { t:"eq", eq:"M_a V_a n_a = M_b V_b n_b",
    vars:[["n","protons donated or accepted per formula unit"]],
    cap:"The n factors handle polyprotic acids and polybasic bases." },
  { t:"ex", label:"Finding equivalence volume", q:"What volume of 0.150 M [[NaOH]] is needed to reach the equivalence point with 25.0 mL of 0.100 M [[H2SO4]]?",
    steps:[
      { do:"Write the balanced equation.", math:"H_2SO_4 + 2NaOH -> Na_2SO_4 + 2H_2O" },
      { do:"Find moles of acid.", math:"(0.0250 L)(0.100 M) = 2.50\\times10^{-3} mol" },
      { do:"Apply the 1:2 mole ratio — sulfuric acid is diprotic.", math:"2.50\\times10^{-3} \\times 2 = 5.00\\times10^{-3} mol NaOH" },
      { do:"Convert to volume.", math:"V = 5.00\\times10^{-3}/0.150 = 0.0333 L" },
      { do:"Convert to mL.", math:"= 33.3 mL" }
    ], ans:"33.3 mL" },
  { t:"tip", title:"Always start from the balanced equation", x:"The mole ratio is the only place a titration problem can go badly wrong. A diprotic acid needs twice the base; [[Ba(OH)2]] supplies twice the hydroxide. Write the equation first, every time, even when it feels obvious." },
  { t:"p", x:"**Standardization** is a related idea worth knowing. Solutions like [[NaOH]] absorb CO₂ from air and change concentration over time, so their exact molarity is determined by titrating against a **primary standard** — a stable, pure, accurately weighable solid such as potassium hydrogen phthalate (KHP)." }
],
cards:[
  { front:"What is a titration?", back:"Determining an unknown concentration by reacting it with a solution of known concentration until the reaction is complete." },
  { front:"Titrant vs analyte", back:"**Titrant**: known concentration, in the burette. **Analyte**: unknown, in the flask." },
  { front:"Equivalence point vs endpoint", back:"**Equivalence**: stoichiometrically exact, theoretical. **Endpoint**: where the indicator changes color, what you observe. The gap is titration error." },
  { front:"Master equation for titration volume", back:"MₐVₐnₐ = M_b V_b n_b, where n is protons donated or accepted per formula unit." },
  { front:"What is the half-equivalence point?", back:"Halfway to equivalence, where exactly half the analyte has been converted. At this point pH = pKa for a weak acid." },
  { front:"What is a primary standard?", back:"A stable, pure, accurately weighable solid used to determine the exact concentration of a titrant. KHP is a common one for standardizing NaOH." },
  { front:"Why must NaOH solutions be standardized?", back:"They absorb CO₂ from the air, so their concentration drifts over time." }
],
quiz:[
  { q:"How many mL of 0.100 M [[NaOH]] are needed to neutralize 20.0 mL of 0.100 M [[HCl]]?", choices:["10.0 mL","20.0 mL","40.0 mL","200 mL"], a:1, why:"HCl and NaOH react 1:1 and the concentrations are equal, so equal volumes are required." },
  { q:"The **endpoint** of a titration is", choices:[
    "where moles of acid equal moles of base",
    "where the indicator changes color",
    "where pH equals 7",
    "when the burette empties"
  ], a:1, why:"The endpoint is the observed color change; the equivalence point is the stoichiometric one." },
  { q:"A titration requires twice as many moles of base as acid. The acid is", choices:["monoprotic","diprotic","a strong base","amphoteric"], a:1, why:"A 2:1 base-to-acid ratio means each acid molecule donates two protons." },
  { q:"How many mL of 0.200 M [[HCl]] neutralize 30.0 mL of 0.100 M [[Ba(OH)2]]?", choices:["15.0 mL","30.0 mL","60.0 mL","7.5 mL"], a:1, why:"Ba(OH)₂ supplies 2 OH⁻: moles OH⁻ = 2(0.0300)(0.100) = 0.00600. Volume = 0.00600/0.200 = 0.0300 L = 30.0 mL." },
  { q:"A **primary standard** is used to", choices:[
    "change the pH of a solution",
    "determine the exact concentration of a titrant",
    "act as an indicator",
    "buffer the solution"
  ], a:1, why:"Its purity and stability let you weigh it accurately and use it to standardize a solution of uncertain concentration." },
  { q:"What volume of 0.200 M [[NaOH]] neutralizes 25.0 mL of 0.100 M [[H2SO4]]?", choices:["12.5 mL","25.0 mL","50.0 mL","10.0 mL"], a:1, why:"H2SO4 + 2NaOH: 2.50 mmol acid needs 5.00 mmol base; 5.00/0.200 = 25.0 mL." },
  { q:"For a titration of [[Ba(OH)2]] with [[HCl]], the mole ratio mol HCl : mol Ba(OH)2 at equivalence is", choices:["1 : 1","1 : 2","2 : 1","3 : 1"], a:2, why:"Ba(OH)2 + 2HCl -> BaCl2 + 2H2O, so two HCl per Ba(OH)2." },
  { q:"You weigh 1.00 g of a solid monoprotic acid (M = 122 g/mol). Moles of NaOH needed to reach equivalence:", choices:["0.00820 mol","0.0164 mol","0.122 mol","1.22 mol"], a:0, why:"mol acid = 1.00/122 = 0.00820; 1:1 with NaOH." },
  { q:"Which statement is true at the equivalence point of any acid-base titration?", choices:["pH = 7","stoichiometrically equal amounts of acid and base have reacted","the indicator has just changed color","the solution is a buffer"], a:1, why:"Equivalence is stoichiometric; the pH there depends on the salt formed." },
  { q:"30.0 mL of 0.100 M [[HBr]] is titrated with 0.150 M [[KOH]]. Equivalence volume of KOH:", choices:["15.0 mL","20.0 mL","30.0 mL","45.0 mL"], a:1, why:"3.00 mmol / 0.150 M = 20.0 mL (1:1)." }
],
problems:[
  { q:"What volume (mL) of 0.250 M [[NaOH]] is needed to reach equivalence with 40.0 mL of 0.150 M [[HCl]]?",
    answer:24.0, unit:"mL", tol:0.02,
    hint:"1:1 ratio. Find moles of acid, then divide by base molarity.",
    solution:[
      { do:"Moles of acid.", math:"(0.0400)(0.150) = 6.00\\times10^{-3} mol" },
      { do:"1:1 ratio means the same moles of base.", math:"6.00\\times10^{-3} mol NaOH" },
      { do:"Convert to volume.", math:"V = 6.00\\times10^{-3}/0.250 = 0.0240 L = 24.0 mL" }
    ] },
  { q:"It takes 22.5 mL of 0.200 M [[NaOH]] to titrate 25.0 mL of an [[HCl]] solution. What is the acid's **molarity**?",
    answer:0.180, unit:"M", tol:0.02,
    hint:"Find moles of base delivered, apply the 1:1 ratio, divide by the acid volume.",
    solution:[
      { do:"Moles of base.", math:"(0.0225)(0.200) = 4.50\\times10^{-3} mol" },
      { do:"1:1 ratio gives the same moles of acid.", math:"4.50\\times10^{-3} mol HCl" },
      { do:"Divide by acid volume.", math:"M = 4.50\\times10^{-3}/0.0250 = 0.180 M" }
    ] },
  { q:"What volume (mL) of 0.300 M [[NaOH]] is needed to reach equivalence with 35.0 mL of 0.120 M [[H2SO4]]?",
    answer:28.0, unit:"mL", tol:0.02,
    hint:"H2SO4 is diprotic: mmol base = 2 x mmol acid.",
    solution:[
      { do:"Balanced equation.", math:"H_2SO_4 + 2NaOH -> Na_2SO_4 + 2H_2O" },
      { do:"mmol acid.", math:"(35.0)(0.120) = 4.20 mmol" },
      { do:"2:1 ratio.", math:"4.20 \\times 2 = 8.40 mmol NaOH" },
      { do:"Volume.", math:"V = 8.40/0.300 = 28.0 mL" }
    ] },
  { q:"A 0.500 g sample of KHP (monoprotic, M = 204.22 g/mol) is titrated with 0.100 M [[NaOH]]. What volume (mL) reaches equivalence?",
    answer:24.5, unit:"mL", tol:0.02,
    hint:"Grams -> mmol of acid, 1:1, divide by M of base.",
    solution:[
      { do:"mmol KHP.", math:"0.500 g / 204.22 g/mol = 2.448 mmol" },
      { do:"1:1 ratio.", math:"2.448 mmol NaOH" },
      { do:"Volume.", math:"V = 2.448/0.100 = 24.5 mL" }
    ] },
  { q:"What volume (mL) of 0.250 M [[HCl]] neutralizes 0.850 g of solid [[Ba(OH)2]] (M = 171.34 g/mol)?",
    answer:39.7, unit:"mL", tol:0.02,
    hint:"Ba(OH)2 gives 2 OH-, so mmol HCl = 2 x mmol Ba(OH)2.",
    solution:[
      { do:"Equation.", math:"Ba(OH)_2 + 2HCl -> BaCl_2 + 2H_2O" },
      { do:"mmol Ba(OH)2.", math:"0.850/171.34 = 4.961 mmol" },
      { do:"2:1 ratio.", math:"4.961 \\times 2 = 9.922 mmol HCl" },
      { do:"Volume.", math:"V = 9.922/0.250 = 39.7 mL" }
    ] },
  { q:"What volume (mL) of 0.200 M [[HCl]] is needed to reach equivalence with 25.0 mL of 0.0800 M [[Ba(OH)2]]?",
    answer:20.0, unit:"mL", tol:0.02,
    hint:"Count OH- : 2 per Ba(OH)2.",
    solution:[
      { do:"mmol Ba(OH)2.", math:"(25.0)(0.0800) = 2.00 mmol" },
      { do:"mmol OH-, hence mmol HCl.", math:"2.00 \\times 2 = 4.00 mmol" },
      { do:"Volume.", math:"V = 4.00/0.200 = 20.0 mL" }
    ] },
  { q:"What volume (mL) of 0.400 M [[KOH]] is needed for 20.0 mL of 0.250 M [[H2SO4]]?",
    answer:25.0, unit:"mL", tol:0.02,
    hint:"Diprotic acid: 2 mmol KOH per mmol H2SO4.",
    solution:[
      { do:"mmol acid.", math:"(20.0)(0.250) = 5.00 mmol" },
      { do:"mmol KOH.", math:"5.00 \\times 2 = 10.0 mmol" },
      { do:"Volume.", math:"V = 10.0/0.400 = 25.0 mL" }
    ] },
  { q:"It takes 18.4 mL of 0.0950 M [[HCl]] to titrate 25.0 mL of a [[Ba(OH)2]] solution. What is the **molarity** of the Ba(OH)2?",
    answer:0.035, unit:"M", tol:0.03,
    hint:"mmol HCl -> mmol Ba(OH)2 is 2:1 (divide by 2).",
    solution:[
      { do:"mmol HCl.", math:"(18.4)(0.0950) = 1.748 mmol" },
      { do:"1 Ba(OH)2 per 2 HCl.", math:"1.748/2 = 0.874 mmol Ba(OH)2" },
      { do:"Molarity.", math:"0.874/25.0 = 0.0350 M" }
    ] },
  { q:"A 0.620 g sample of oxalic acid, [[H2C2O4]] (diprotic, M = 90.03 g/mol), is titrated with 0.100 M [[NaOH]]. What volume (mL) reaches equivalence?",
    answer:138, unit:"mL", tol:0.02,
    hint:"Diprotic: 2 mmol NaOH per mmol acid.",
    solution:[
      { do:"mmol acid.", math:"0.620/90.03 = 6.887 mmol" },
      { do:"2:1 ratio.", math:"6.887 \\times 2 = 13.77 mmol NaOH" },
      { do:"Volume.", math:"V = 13.77/0.100 = 138 mL" }
    ] }
]
},

/* ---------------- 16.2 ---------------- */
{
id:"16.2", title:"Strong Acid – Strong Base Titrations",
objectives:["Calculate pH at any point in a strong-strong titration","Sketch the titration curve","Explain the shape of the curve"],
blocks:[
  { t:"fig", v:"titrationSS", cap:"A strong acid titrated with strong base. Note the near-vertical jump and the equivalence point at exactly pH 7." },
  { t:"steps", title:"The four regions of a strong-strong curve", items:[
    { do:"**Before any base is added.** pH from the strong acid alone.", math:"pH = -\\log[HA]_0" },
    { do:"**Before equivalence.** Excess acid remains — do the stoichiometry, then find pH from leftover H⁺.", math:"[H^+] = (mol H^+ - mol OH^-)/V_{total}" },
    { do:"**At equivalence.** Only water and a neutral salt remain.", math:"pH = 7.00 exactly" },
    { do:"**After equivalence.** Excess base — find pOH from leftover OH⁻, then convert.", math:"[OH^-] = (mol OH^- - mol H^+)/V_{total}" }
  ]},
  { t:"idea", title:"Keep the moles straight: the sRfC table (in mmol)", x:"Write the **S**tarting amounts, what **R**eacts, the **f**inal amounts, and then each **C**oncentration = mmol ÷ **total** mL. It works for any mixture where a strong acid or base reacts completely first. Work in **millimoles** — mL × M = mmol, so you never convert to litres." },
  { t:"table", center:true, cap:"Example: 40.0 mL of 0.20 M [[HCl]] mixed with 10.0 mL of 0.30 M [[KOH]]", head:["","[[H3O^+]]","[[OH^-]]","→ 2 [[H2O]]"], rows:[
    ["**S** (mmol)","40.0 × 0.20 = 8.0","10.0 × 0.30 = 3.0","—"],
    ["**R**","−3.0","−3.0","—"],
    ["**f**","5.0","0","—"],
    ["**C**","5.0 mmol / 50.0 mL = 0.10 M","0","—"]
  ]},
  { t:"p", x:"Excess H₃O⁺ is 0.10 M, so pH = −log(0.10) = **1.00**. The smaller amount always reacts completely (it is the limiting reactant), and the f row tells you what is left to set the pH." },
  { t:"warn", title:"Always use the TOTAL volume", x:"After you mix, the volume is the sum of both solutions. Adding 10.0 mL of base to 25.0 mL of acid gives 35.0 mL. Dividing leftover moles by the original 25.0 mL is the single most common arithmetic error in titration problems." },
  { t:"ex", label:"pH before equivalence", q:"25.0 mL of 0.100 M [[HCl]] is titrated with 0.100 M [[NaOH]]. Find the pH after adding 10.0 mL of base.",
    steps:[
      { do:"Compute initial moles of each.", math:"H^+: (0.0250)(0.100) = 2.50\\times10^{-3} \\\\ OH^-: (0.0100)(0.100) = 1.00\\times10^{-3}" },
      { do:"They react 1:1, so subtract.", math:"excess H^+ = 2.50\\times10^{-3} - 1.00\\times10^{-3} = 1.50\\times10^{-3} mol" },
      { do:"Find the total volume.", math:"25.0 + 10.0 = 35.0 mL = 0.0350 L" },
      { do:"Compute the new concentration.", math:"[H^+] = 1.50\\times10^{-3}/0.0350 = 0.0429 M" },
      { do:"Take the negative log.", math:"pH = -\\log(0.0429) = 1.37" }
    ], ans:"pH = 1.37" },
  { t:"ex", label:"pH after equivalence", q:"Same titration. Find the pH after adding 35.0 mL of base.",
    steps:[
      { do:"Moles of base added now exceed the acid.", math:"OH^-: (0.0350)(0.100) = 3.50\\times10^{-3} mol" },
      { do:"Subtract the acid it neutralized.", math:"excess OH^- = 3.50\\times10^{-3} - 2.50\\times10^{-3} = 1.00\\times10^{-3} mol" },
      { do:"Total volume.", math:"25.0 + 35.0 = 60.0 mL = 0.0600 L" },
      { do:"Concentration and pOH.", math:"[OH^-] = 0.01667 M,  pOH = 1.78" },
      { do:"Convert to pH.", math:"pH = 14.00 - 1.78 = 12.22" }
    ], ans:"pH = 12.22" },
  { t:"idea", title:"Why the curve jumps so sharply", x:"Near equivalence there is very little acid left, so each drop of base makes a **large fractional** change in what remains. The pH rockets from about 4 to about 10 over less than a milliliter. That steepness is what makes titration such a precise technique — the endpoint is unmistakable." },
  { t:"p", x:"For a **strong base titrated with strong acid**, the curve is simply the mirror image: it starts high, drops through pH 7 at equivalence, and levels off low." }
],
cards:[
  { front:"pH at the equivalence point of a strong-strong titration", back:"Exactly 7.00 at 25 °C. Only water and a neutral salt remain." },
  { front:"The four regions of a strong-strong titration curve", back:"1) Initial: pH from the acid alone. 2) Before equivalence: excess acid. 3) At equivalence: pH 7. 4) After: excess base." },
  { front:"Most common arithmetic error in titration problems", back:"Forgetting to use the TOTAL combined volume when computing concentrations after mixing." },
  { front:"What does sRfC stand for, and when do you use it?", back:"**S**tart, **R**eact, **f**inal (all in mmol), **C**oncentration = mmol ÷ total mL. Use it whenever a **strong** acid or base is mixed with anything — another strong species, a buffer, or a weak species." },
  { front:"mmol from a volume and molarity", back:"mmol = mL × M. (1.5 M = 1.5 mmol/mL, so 10.0 mL × 1.5 M = 15 mmol.)" },
  { front:"How do you find pH before equivalence in a strong-strong titration?", back:"Subtract moles of base from moles of acid, divide the excess by total volume, then take −log." },
  { front:"Why is the titration curve so steep near equivalence?", back:"Very little acid remains, so each drop of base causes a large fractional change — the pH jumps several units in under a milliliter." },
  { front:"Shape of a strong base titrated with strong acid", back:"The mirror image: starts high, drops through pH 7 at equivalence, levels off low." }
],
quiz:[
  { q:"At the equivalence point of an [[HCl]]/[[NaOH]] titration, the pH is", choices:["less than 7","exactly 7","greater than 7","depends on concentration"], a:1, why:"The product NaCl is a neutral salt — both ions are spectators — so only water determines the pH." },
  { q:"When calculating pH after mixing, the volume you should use is", choices:[
    "the original acid volume",
    "the titrant volume",
    "the total combined volume",
    "1.00 L always"
  ], a:2, why:"Both solutions are now one solution, so concentrations must use the combined volume." },
  { q:"25.0 mL of 0.100 M HCl is titrated with 0.100 M NaOH. After 25.0 mL of base, the pH is", choices:["1.00","7.00","12.00","13.00"], a:1, why:"Equal moles means exactly the equivalence point, giving pH 7.00 for a strong-strong titration." },
  { q:"The pH changes most rapidly", choices:[
    "at the start of the titration",
    "near the equivalence point",
    "well after equivalence",
    "at a constant rate throughout"
  ], a:1, why:"Very little acid remains, so each addition makes a large fractional change — the near-vertical portion of the curve." },
  { q:"Before the equivalence point in a strong-strong titration, the pH is determined by", choices:[
    "the salt formed",
    "the excess strong acid remaining",
    "water autoionization",
    "the buffer formed"
  ], a:1, why:"Leftover strong acid dominates. No buffer forms in a strong-strong titration, because the conjugate base of a strong acid is inert." },
  { q:"40.0 mL of 0.100 M HCl is mixed with 30.0 mL of 0.100 M NaOH. The mixture is", choices:["acidic, excess H+ = 1.0 mmol","basic, excess OH- = 1.0 mmol","neutral","a buffer"], a:0, why:"4.0 - 3.0 = 1.0 mmol H+ left; strong-strong never gives a buffer." },
  { q:"To find pH after mixing excess strong base with strong acid you compute", choices:["-log(mmol excess / total mL)","14 + log(mmol excess / total mL)","-log(mmol excess / original mL)","7 + log(mmol excess)"], a:1, why:"[OH-] = excess mmol / total mL; pH = 14 - pOH = 14 + log[OH-]." },
  { q:"10.0 mL of 0.100 M [[Ba(OH)2]] has how many mmol of OH-?", choices:["1.00","2.00","0.500","0.100"], a:1, why:"Each formula unit gives 2 OH-: 2(10.0)(0.100) = 2.00 mmol." },
  { q:"25.0 mL of 0.200 M HNO3 is mixed with 25.0 mL of 0.200 M KOH. The pH is", choices:["0.70","1.00","7.00","13.30"], a:2, why:"Equal mmol of H+ and OH-: exact neutralization, only a neutral salt remains." },
  { q:"For a titration of 0.1 M NaOH (flask) with 0.1 M HCl (burette), the pH before any acid is added is", choices:["1.00","7.00","13.00","14.00"], a:2, why:"[OH-] = 0.1 M, pOH 1, pH 13." }
],
problems:[
  { q:"50.0 mL of 0.200 M [[HCl]] is titrated with 0.200 M [[NaOH]]. What is the **pH** after adding 20.0 mL of base?",
    answer:1.07, tol:0.03,
    hint:"Find excess moles of H⁺, divide by the total volume of 70.0 mL.",
    solution:[
      { do:"Initial moles.", math:"H^+: 0.0100 mol,  OH^-: 0.00400 mol" },
      { do:"Excess acid.", math:"0.0100 - 0.00400 = 0.00600 mol" },
      { do:"Total volume.", math:"50.0 + 20.0 = 70.0 mL = 0.0700 L" },
      { do:"Concentration and pH.", math:"[H^+] = 0.0857 M,  pH = 1.07" }
    ] },
  { q:"In the same titration, what is the **pH** after adding 60.0 mL of base?",
    answer:12.26, tol:0.03,
    hint:"Now base is in excess. Find pOH first.",
    solution:[
      { do:"Moles of base.", math:"(0.0600)(0.200) = 0.0120 mol" },
      { do:"Excess base after neutralizing 0.0100 mol acid.", math:"0.0120 - 0.0100 = 0.00200 mol" },
      { do:"Total volume.", math:"50.0 + 60.0 = 110.0 mL = 0.110 L" },
      { do:"Concentration, pOH, pH.", math:"[OH^-] = 0.0182 M,  pOH = 1.74,  pH = 12.26" }
    ] },
  { q:"40.0 mL of 0.150 M [[HBr]] is mixed with 25.0 mL of 0.200 M [[KOH]]. What is the **pH**?",
    answer:1.81, tol:0.03,
    hint:"sRfC in mmol. Acid is in excess; divide by 65.0 mL.",
    solution:[
      { do:"S (mmol).", math:"H^+: 40.0(0.150) = 6.00 \\\\ OH^-: 25.0(0.200) = 5.00" },
      { do:"R and f.", math:"excess H^+ = 6.00 - 5.00 = 1.00 mmol" },
      { do:"C with total volume 65.0 mL.", math:"[H^+] = 1.00/65.0 = 0.0154 M" },
      { do:"pH.", math:"pH = -\\log(0.0154) = 1.81" }
    ] },
  { q:"30.0 mL of 0.100 M [[HCl]] is mixed with 45.0 mL of 0.100 M [[NaOH]]. What is the **pH**?",
    answer:12.3, tol:0.03,
    hint:"Base is in excess: pOH first, then pH = 14 - pOH.",
    solution:[
      { do:"S (mmol).", math:"H^+: 3.00 \\\\ OH^-: 4.50" },
      { do:"R and f.", math:"excess OH^- = 1.50 mmol" },
      { do:"C with total volume 75.0 mL.", math:"[OH^-] = 1.50/75.0 = 0.0200 M" },
      { do:"pOH and pH.", math:"pOH = 1.70,  pH = 14.00 - 1.70 = 12.30" }
    ] },
  { q:"25.0 mL of 0.200 M [[HCl]] is mixed with 30.0 mL of 0.0800 M [[Ba(OH)2]]. What is the **pH**?",
    answer:2.44, tol:0.03,
    hint:"Ba(OH)2 gives 2 OH-: mmol OH- = 2(30.0)(0.0800).",
    solution:[
      { do:"S (mmol).", math:"H^+: 25.0(0.200) = 5.00 \\\\ OH^-: 2(30.0)(0.0800) = 4.80" },
      { do:"R and f.", math:"excess H^+ = 5.00 - 4.80 = 0.20 mmol" },
      { do:"C with total volume 55.0 mL.", math:"[H^+] = 0.20/55.0 = 3.64\\times10^{-3} M" },
      { do:"pH.", math:"pH = -\\log(3.64\\times10^{-3}) = 2.44" }
    ] },
  { q:"20.0 mL of 0.150 M [[HNO3]] is mixed with 40.0 mL of 0.0600 M [[Ba(OH)2]]. What is the **pH**?",
    answer:12.48, tol:0.03,
    hint:"Base in excess. Remember the factor of 2.",
    solution:[
      { do:"S (mmol).", math:"H^+: 3.00 \\\\ OH^-: 2(40.0)(0.0600) = 4.80" },
      { do:"R and f.", math:"excess OH^- = 1.80 mmol" },
      { do:"C with total volume 60.0 mL.", math:"[OH^-] = 1.80/60.0 = 0.0300 M" },
      { do:"pOH and pH.", math:"pOH = 1.52,  pH = 12.48" }
    ] },
  { q:"What is the **pH** of 0.0250 M [[Ba(OH)2]] before any acid is added?",
    answer:12.7, tol:0.03,
    hint:"[OH-] = 2 x 0.0250.",
    solution:[
      { do:"Full dissociation, 2 OH- each.", math:"[OH^-] = 2(0.0250) = 0.0500 M" },
      { do:"pOH.", math:"pOH = -\\log(0.0500) = 1.30" },
      { do:"pH.", math:"pH = 14.00 - 1.30 = 12.70" }
    ] },
  { q:"50.0 mL of 0.200 M [[HCl]] is titrated with 0.100 M [[NaOH]]. What volume (mL) of NaOH has been added when the pH is 2.00?",
    answer:86.4, unit:"mL", tol:0.02,
    hint:"Set (10.0 - 0.100V)/(50.0 + V) = 0.0100 and solve for V (mL).",
    solution:[
      { do:"pH 2.00 means [H+] = 0.0100 M. mmol H+ initial.", math:"50.0(0.200) = 10.0 mmol" },
      { do:"Excess H+ after V mL of base.", math:"10.0 - 0.100V" },
      { do:"Equation with total volume.", math:"(10.0 - 0.100V)/(50.0 + V) = 0.0100" },
      { do:"Solve.", math:"10.0 - 0.100V = 0.500 + 0.0100V \\Rightarrow V = 9.50/0.110 = 86.4 mL" }
    ] },
  { q:"25.0 mL of 0.120 M [[HI]] is titrated with 0.150 M [[LiOH]]. What is the **pH** after adding 25.0 mL of base?",
    answer:12.18, tol:0.03,
    hint:"Equivalence is at 20.0 mL, so this is past it.",
    solution:[
      { do:"Equivalence volume.", math:"3.00 mmol / 0.150 = 20.0 mL, so 25.0 mL is past equivalence" },
      { do:"mmol.", math:"OH^-: 25.0(0.150) = 3.75;  H^+: 3.00;  excess OH^- = 0.75 mmol" },
      { do:"C with total volume 50.0 mL.", math:"[OH^-] = 0.75/50.0 = 0.0150 M" },
      { do:"pOH and pH.", math:"pOH = 1.82,  pH = 12.18" }
    ] }
]
},

/* ---------------- 16.3 ---------------- */
{
id:"16.3", title:"Buffers",
objectives:["Define a buffer and describe how it works","Use the Henderson-Hasselbalch equation","Calculate pH after adding acid or base to a buffer","Describe buffer capacity"],
blocks:[
  { t:"defs", items:[
    ["Buffer","A solution that resists pH change. It contains significant amounts of both a **weak acid and its conjugate base** (or a weak base and its conjugate acid)."]
  ]},
  { t:"fig", v:"bufferAction", cap:"The same amount of acid added to water versus to a buffer. The buffer absorbs it almost entirely." },
  { t:"steps", title:"How a buffer works", items:[
    { do:"**Add H⁺?** The conjugate base absorbs it.", math:"A^- + H^+ -> HA" },
    { do:"**Add OH⁻?** The weak acid absorbs it.", math:"HA + OH^- -> A^- + H_2O" },
    { do:"Either way, the added species is converted rather than accumulating.", why:"The ratio [A⁻]/[HA] shifts slightly, but pH barely moves." }
  ]},
  { t:"eq", hero:true, eq:"pH = pK_a + \\log\\frac{[A^-]}{[HA]}",
    cap:"The **Henderson-Hasselbalch equation**. Base over acid — getting this backward flips your answer around the pKa." },
  { t:"idea", title:"Three consequences worth internalizing", x:"**(1)** When [A⁻] = [HA], the log is zero and **pH = pKa**. **(2)** More base than acid gives pH above pKa. **(3)** Because it is a ratio, you can use **moles instead of concentrations** — the shared volume cancels. That last point saves real time." },
  { t:"warn", x:"Henderson-Hasselbalch is an approximation that assumes the amounts of HA and A⁻ do not change appreciably from their stated values. It works well when both are reasonably concentrated and the ratio stays between roughly 0.1 and 10. Outside that range, go back to a full ICE table." },
  { t:"ex", label:"Buffer pH", q:"A buffer contains 0.20 M [[CH3COOH]] and 0.30 M [[NaCH3COO]]. Ka = 1.8 × 10⁻⁵. Find the pH.",
    steps:[
      { do:"Find pKa.", math:"pK_a = -\\log(1.8\\times10^{-5}) = 4.74" },
      { do:"Identify the acid and its conjugate base.", math:"HA = CH_3COOH (0.20),  A^- = CH_3COO^- (0.30)" },
      { do:"Apply Henderson-Hasselbalch.", math:"pH = 4.74 + \\log(0.30/0.20)" },
      { do:"Evaluate the log.", math:"\\log(1.50) = 0.176" },
      { do:"Add.", math:"pH = 4.92" },
      { do:"Sanity check: more base than acid, so pH should exceed pKa.", why:"4.92 > 4.74 ✓" }
    ], ans:"pH = 4.92" },
  { t:"h", x:"Adding strong acid or base to a buffer" },
  { t:"steps", title:"The two-stage method", items:[
    { do:"**Stage 1 — stoichiometry.** The strong acid or base reacts completely with a buffer component. Work in **moles**.", why:"Added H⁺ converts A⁻ into HA. Added OH⁻ converts HA into A⁻." },
    { do:"Build the **sRfC table** (in class: Start, React, final — in mmol) for that reaction.", why:"This is a limiting-reactant calculation, not an equilibrium one. Total volume cancels in the HH ratio, so you can skip the C row here." },
    { do:"**Stage 2 — equilibrium.** Put the new mole amounts into Henderson-Hasselbalch.", why:"Since it is a ratio, you can skip converting to concentration." }
  ]},
  { t:"ex", label:"Buffer resisting added base", q:"A 1.00 L buffer contains 0.100 mol [[CH3COOH]] and 0.100 mol [[CH3COO^-]]. Add 0.020 mol [[NaOH]]. Find the new pH.",
    steps:[
      { do:"Initial pH: equal amounts means pH = pKa.", math:"pH = 4.74" },
      { do:"Stage 1 — OH⁻ converts HA into A⁻.", math:"HA: 0.100 - 0.020 = 0.080 mol \\\\ A^-: 0.100 + 0.020 = 0.120 mol" },
      { do:"Stage 2 — apply Henderson-Hasselbalch with moles.", math:"pH = 4.74 + \\log(0.120/0.080)" },
      { do:"Evaluate.", math:"= 4.74 + \\log(1.50) = 4.74 + 0.176" },
      { do:"Result.", math:"pH = 4.92" },
      { do:"Compare: adding this much NaOH to pure water would give pH 12.3.", why:"The buffer held the change to 0.18 pH units instead of 5.3." }
    ], ans:"pH = 4.92, a change of only 0.18 units" },
  { t:"h", x:"Buffer capacity and preparation" },
  { t:"defs", items:[
    ["Buffer capacity","How much strong acid or base a buffer can absorb before its pH changes significantly. Greater when the components are more concentrated and when their ratio is near 1:1."]
  ]},
  { t:"tip", title:"How to choose a buffer", x:"Pick a weak acid whose **pKa is close to your target pH** — ideally within one unit. A buffer works best in the range **pKa ± 1**, which corresponds to a component ratio between 1:10 and 10:1. To buffer at pH 5, acetic acid (pKa 4.74) is an excellent choice; to buffer at pH 9, ammonium (pKa 9.25) is far better." },
  { t:"warn", x:"A buffer **fails** once one component is used up. Adding more strong base than you have weak acid destroys the buffer entirely, and the pH then jumps as if no buffer were present. Buffer capacity is finite." }
],
cards:[
  { front:"What is a buffer?", back:"A solution containing significant amounts of both a weak acid and its conjugate base, which resists pH change." },
  { front:"How does a buffer neutralize added H⁺ and OH⁻?", back:"Added H⁺: A⁻ + H⁺ → HA. Added OH⁻: HA + OH⁻ → A⁻ + H₂O. Each is converted rather than accumulating." },
  { front:"The Henderson-Hasselbalch equation", back:"pH = pKa + log([A⁻]/[HA]). Base over acid." },
  { front:"When does pH equal pKa?", back:"When [A⁻] = [HA], because log(1) = 0. This is also the half-equivalence point of a titration." },
  { front:"Can you use moles instead of concentrations in Henderson-Hasselbalch?", back:"Yes — it is a ratio, so the shared volume cancels. This saves a conversion step." },
  { front:"The two-stage method for adding acid/base to a buffer", back:"1) Stoichiometry in moles — the strong species reacts completely with a buffer component. 2) Put the new amounts into Henderson-Hasselbalch." },
  { front:"What is buffer capacity?", back:"How much strong acid or base a buffer can absorb before pH changes appreciably. Greater with more concentrated components and a ratio near 1:1." },
  { front:"How do you choose a buffer for a target pH?", back:"Pick a weak acid with pKa within about 1 unit of the target. The effective range is pKa ± 1." },
  { front:"When does a buffer fail?", back:"When one component is exhausted. Adding more strong base than you have weak acid destroys the buffer, and pH then jumps freely." }
],
quiz:[
  { q:"A buffer must contain", choices:[
    "a strong acid and a strong base",
    "a weak acid and its conjugate base",
    "only a weak acid",
    "a salt and water"
  ], a:1, why:"Both members of a conjugate pair must be present in significant amounts so the buffer can absorb either added acid or added base." },
  { q:"In a buffer where [A⁻] = [HA], the pH equals", choices:["7.00","pKa","pKb","14 − pKa"], a:1, why:"The log term is log(1) = 0, so pH = pKa." },
  { q:"Which buffer is best for maintaining pH 9.0?", choices:[
    "acetic acid / acetate (pKa 4.74)",
    "ammonium / ammonia (pKa 9.25)",
    "HCl / NaCl",
    "formic acid / formate (pKa 3.75)"
  ], a:1, why:"Choose a pKa within about one unit of the target. 9.25 is nearly ideal for pH 9.0." },
  { q:"Adding a small amount of strong base to a buffer", choices:[
    "converts HA into A⁻",
    "converts A⁻ into HA",
    "destroys the buffer",
    "has no effect on the components"
  ], a:0, why:"OH⁻ reacts with the weak acid: HA + OH⁻ → A⁻ + H₂O. The acid decreases and the base increases." },
  { q:"A buffer with [A⁻]/[HA] = 10 has a pH of", choices:["pKa","pKa + 1","pKa − 1","pKa + 10"], a:1, why:"log(10) = 1, so pH = pKa + 1. This is the upper edge of the effective buffer range." },
  { q:"Buffer capacity is greatest when", choices:[
    "the components are dilute and the ratio is 100:1",
    "the components are concentrated and the ratio is near 1:1",
    "only the acid is present",
    "the pH is far from pKa"
  ], a:1, why:"Concentrated components give more material to absorb additions, and a 1:1 ratio means both directions have equal reserves." },
  { q:"Which pair makes a buffer?", choices:["HCl / NaCl","HCN / NaCN","HNO3 / NaNO3","NaOH / NaCl"], a:1, why:"HCN is a weak acid and CN- is its conjugate base. HCl and HNO3 are strong acids; their anions are inert." },
  { q:"Which pair makes a buffer?", choices:["NH3 / NH4Cl","HBr / KBr","KOH / KCl","HClO4 / NaClO4"], a:0, why:"Weak base NH3 with its conjugate acid NH4+." },
  { q:"Adding strong acid H3O+ to a buffer of HA/A- has the net ionic equation", choices:["HA + H3O+ -> H2A+","A- + H3O+ -> HA + H2O","HA + OH- -> A- + H2O","A- + H2O -> HA + OH-"], a:1, why:"The conjugate base A- is the buffer component that consumes added acid." },
  { q:"A buffer of HF (pKa 3.17) and F- has [F-]/[HF] = 0.10. The pH is", choices:["2.17","3.17","4.17","2.00"], a:0, why:"pH = 3.17 + log(0.10) = 3.17 - 1.00 = 2.17." },
  { q:"Mixing 50 mmol of a weak acid HA with 30 mmol of NaOH gives", choices:["a buffer with 20 mmol HA and 30 mmol A-","only A-","excess OH-","a buffer with 50 mmol HA"], a:0, why:"OH- reacts with HA: 20 mmol HA left, 30 mmol A- formed. Both present: buffer." }
],
problems:[
  { q:"A buffer contains 0.40 M [[HCOOH]] and 0.20 M [[HCOO^-]]. Ka = 1.8 × 10⁻⁴. What is the **pH**?",
    answer:3.44, tol:0.03,
    hint:"Find pKa, then apply Henderson-Hasselbalch with base over acid.",
    solution:[
      { do:"Compute pKa.", math:"pK_a = -\\log(1.8\\times10^{-4}) = 3.74" },
      { do:"Apply the equation.", math:"pH = 3.74 + \\log(0.20/0.40)" },
      { do:"Evaluate the log.", math:"\\log(0.50) = -0.30" },
      { do:"Add.", math:"pH = 3.44" },
      { do:"More acid than base, so pH below pKa.", why:"Consistent." }
    ] },
  { q:"A 1.00 L buffer has 0.250 mol [[NH3]] and 0.250 mol [[NH4^+]]. (pKa of NH₄⁺ = 9.25) After adding 0.050 mol [[HCl]], what is the **pH**?",
    answer:9.08, tol:0.03,
    hint:"H⁺ converts NH₃ into NH₄⁺. Do the mole stoichiometry, then Henderson-Hasselbalch.",
    solution:[
      { do:"Stage 1 — H⁺ reacts with the base.", math:"NH_3: 0.250 - 0.050 = 0.200 mol \\\\ NH_4^+: 0.250 + 0.050 = 0.300 mol" },
      { do:"Stage 2 — apply Henderson-Hasselbalch with moles.", math:"pH = 9.25 + \\log(0.200/0.300)" },
      { do:"Evaluate.", math:"= 9.25 + (-0.176)" },
      { do:"Result.", math:"pH = 9.07" }
    ] },
  { q:"A buffer contains 0.30 M [[HF]] and 0.45 M [[NaF]]. Ka(HF) = 6.8 x 10^-4. What is the **pH**?",
    answer:3.34, tol:0.03,
    hint:"pKa then H-H with base over acid.",
    solution:[
      { do:"pKa.", math:"pK_a = -\\log(6.8\\times10^{-4}) = 3.17" },
      { do:"H-H.", math:"pH = 3.17 + \\log(0.45/0.30)" },
      { do:"Evaluate.", math:"= 3.17 + 0.18 = 3.35" }
    ] },
  { q:"A solution contains 0.120 mol [[NH3]] and 0.080 mol [[NH4Cl]]. pKa of NH4+ = 9.25. What is the **pH**?",
    answer:9.43, tol:0.03,
    hint:"Moles work in H-H because volume cancels. Base = NH3.",
    solution:[
      { do:"Identify pair.", math:"NH_3 = base, NH_4^+ = acid" },
      { do:"H-H with moles.", math:"pH = 9.25 + \\log(0.120/0.080)" },
      { do:"Evaluate.", math:"= 9.25 + 0.18 = 9.43" }
    ] },
  { q:"How many grams of [[NaCH3COO]] (82.03 g/mol) must be added to 0.500 L of 0.20 M [[CH3COOH]] (pKa 4.74) to make a buffer of pH 5.00? Ignore volume change.",
    answer:14.9, unit:"g", tol:0.03,
    hint:"Use H-H to get the A-/HA ratio, then moles of A-, then grams.",
    solution:[
      { do:"H-H.", math:"5.00 = 4.74 + \\log([A^-]/[HA])" },
      { do:"Ratio.", math:"[A^-]/[HA] = 10^{0.26} = 1.82" },
      { do:"mol HA and mol A-.", math:"HA: 0.500(0.20) = 0.100 mol \\\\ A^-: 1.82(0.100) = 0.182 mol" },
      { do:"Grams.", math:"0.182 \\times 82.03 = 14.9 g" }
    ] },
  { q:"How many grams of [[NH4Cl]] (53.49 g/mol) must be added to 0.250 L of 0.40 M [[NH3]] to give a buffer of pH 9.00? pKa of NH4+ = 9.25. Ignore volume change.",
    answer:9.52, unit:"g", tol:0.03,
    hint:"Solve H-H for mol NH4+. The pH is below pKa, so more acid than base.",
    solution:[
      { do:"H-H.", math:"9.00 = 9.25 + \\log(mol NH_3/mol NH_4^+)" },
      { do:"Ratio.", math:"mol NH_3 / mol NH_4^+ = 10^{-0.25} = 0.562" },
      { do:"mol NH3, then mol NH4+.", math:"NH_3: 0.250(0.40) = 0.100 mol \\\\ NH_4^+ = 0.100/0.562 = 0.178 mol" },
      { do:"Grams.", math:"0.178 \\times 53.49 = 9.52 g" }
    ] },
  { q:"100.0 mL of a buffer is 0.20 M [[HCOOH]] and 0.30 M [[HCOONa]] (Ka = 1.8 x 10^-4). Then 10.0 mL of 0.50 M [[HCl]] is added. What is the **pH**?",
    answer:3.74, tol:0.03,
    hint:"H3O+ + HCOO- -> HCOOH + H2O. sRfC in mmol, then H-H with mmol.",
    solution:[
      { do:"Net ionic.", math:"HCOO^- + H_3O^+ -> HCOOH + H_2O" },
      { do:"S (mmol).", math:"HCOOH: 20.0 \\\\ HCOO^-: 30.0 \\\\ H_3O^+: 5.0" },
      { do:"R and f.", math:"HCOOH: 25.0 \\\\ HCOO^-: 25.0 \\\\ H_3O^+: 0" },
      { do:"H-H.", math:"pH = 3.74 + \\log(25.0/25.0) = 3.74" }
    ] },
  { q:"80.0 mL of a buffer is 0.25 M [[NH3]] and 0.25 M [[NH4Cl]] (pKa 9.25). Then 15.0 mL of 0.40 M [[NaOH]] is added. What is the **pH**?",
    answer:9.52, tol:0.03,
    hint:"OH- converts NH4+ to NH3.",
    solution:[
      { do:"Net ionic.", math:"NH_4^+ + OH^- -> NH_3 + H_2O" },
      { do:"S (mmol).", math:"NH_4^+: 20.0 \\\\ NH_3: 20.0 \\\\ OH^-: 6.0" },
      { do:"R and f.", math:"NH_4^+: 14.0 \\\\ NH_3: 26.0 \\\\ OH^-: 0" },
      { do:"H-H.", math:"pH = 9.25 + \\log(26.0/14.0) = 9.25 + 0.27 = 9.52" }
    ] },
  { q:"A buffer has 0.100 mol HA and 0.100 mol A- in 0.500 L (pKa 4.74). What is the **pH** after adding 0.010 mol of solid [[NaOH]] (no volume change)?",
    answer:4.83, tol:0.03,
    hint:"OH- converts HA to A-. Use moles in H-H.",
    solution:[
      { do:"Net ionic.", math:"HA + OH^- -> A^- + H_2O" },
      { do:"New moles.", math:"HA: 0.100 - 0.010 = 0.090 \\\\ A^-: 0.100 + 0.010 = 0.110" },
      { do:"H-H.", math:"pH = 4.74 + \\log(0.110/0.090) = 4.74 + 0.087 = 4.83" }
    ] }
]
},

/* ---------------- 16.4 ---------------- */
{
id:"16.4", title:"Qualitative Aspects of Weak Acid Titrations",
objectives:["Describe the shape of a weak acid titration curve","Identify the buffer region and half-equivalence point","Predict equivalence point pH"],
blocks:[
  { t:"fig", v:"titrationWS", cap:"A weak acid titrated with strong base. Note the buffer plateau and the equivalence point above pH 7." },
  { t:"table", cap:"How a weak acid curve differs from a strong acid curve", center:true,
    head:["Feature","Strong acid","Weak acid"], rows:[
    ["Starting pH","low (from full ionization)","**higher** (only partial ionization)"],
    ["Buffer region","**none**","**yes**, a broad flat plateau"],
    ["pH at half-equivalence","no special meaning","**pH = pKa**"],
    ["Vertical jump","large","**smaller**"],
    ["Equivalence pH","**exactly 7**","**above 7** (basic)"],
    ["After equivalence","identical","identical — excess strong base dominates"]
  ]},
  { t:"idea", title:"Why the equivalence point is basic", x:"At equivalence, all the weak acid has been converted to its **conjugate base**. That anion is a weak base and reacts with water to produce OH⁻. So the solution at equivalence is a solution of a weak base, and its pH is above 7. This is a very common exam question." },
  { t:"idea", title:"The half-equivalence point is a gift", x:"At half-equivalence exactly half the acid has been converted, so [A⁻] = [HA]. Henderson-Hasselbalch then gives **pH = pKa** directly. This means you can **read pKa straight off a titration curve** — find the volume at equivalence, halve it, and read the pH there. It is the standard laboratory method for determining Ka." },
  { t:"fig", v:"titrationCompare", cap:"Three acids of decreasing strength. Weaker acids start higher, buffer more, and end at a higher equivalence pH — but all reach equivalence at the same volume." },
  { t:"warn", title:"Equivalence volume does not depend on acid strength", x:"All three curves above reach equivalence at **25.0 mL**, because equivalence is determined purely by **moles**, not by strength. A weak acid and a strong acid at the same concentration require identical volumes of base. Only the **pH** at that point differs." },
  { t:"table", cap:"The four regions of a weak acid titration", head:["Region","What is present","How to find pH"], rows:[
    ["**Initial** (0 mL)","weak acid only","ICE table, x = √(Ka·C)"],
    ["**Before equivalence**","HA + A⁻ mixture — a **buffer**","Henderson-Hasselbalch"],
    ["**At equivalence**","A⁻ only — a **weak base**","Kb = Kw/Ka, then weak base ICE"],
    ["**After equivalence**","excess strong base","excess OH⁻ / total volume"]
  ]},
  { t:"tip", title:"Identify the region first", x:"Every weak acid titration question reduces to: *which of those four regions am I in?* Compare moles of base added to moles of acid present. Less than half, or between half and full, or exactly equal, or more. Once you know the region, the method is fixed." }
],
cards:[
  { front:"Why is the equivalence point of a weak acid titration basic?", back:"All the acid has become its conjugate base, which is a weak base that generates OH⁻ in water." },
  { front:"What is special about the half-equivalence point?", back:"[A⁻] = [HA], so pH = pKa. You can read pKa directly off the titration curve." },
  { front:"Does acid strength change the equivalence VOLUME?", back:"No. Equivalence volume depends only on moles. Only the pH at equivalence differs." },
  { front:"How does a weak acid curve differ from a strong acid curve?", back:"Higher starting pH, a buffer plateau, a smaller vertical jump, and an equivalence pH above 7." },
  { front:"The four regions of a weak acid titration", back:"Initial (weak acid ICE) · before equivalence (buffer, use H-H) · at equivalence (weak base ICE) · after equivalence (excess strong base)." },
  { front:"How do you find pH at the equivalence point of a weak acid titration?", back:"Compute the conjugate base concentration using total volume, get Kb = Kw/Ka, solve as a weak base, then convert pOH to pH." },
  { front:"What happens to the vertical jump as the acid gets weaker?", back:"It gets smaller. Very weak acids give jumps too small to detect a clear endpoint." }
],
quiz:[
  { q:"At the equivalence point of a weak acid / strong base titration, the pH is", choices:["less than 7","exactly 7","greater than 7","equal to pKa"], a:2, why:"The solution contains only the conjugate base, which is a weak base — so it is basic." },
  { q:"At the half-equivalence point of a weak acid titration", choices:["pH = 7","pH = pKa","pH = pKb","the buffer is destroyed"], a:1, why:"Half the acid has been converted, so [A⁻] = [HA] and the log term vanishes." },
  { q:"Compared to a strong acid of the same concentration, a weak acid titration requires", choices:[
    "less base to reach equivalence",
    "more base to reach equivalence",
    "the same volume of base",
    "no base"
  ], a:2, why:"Equivalence is determined by moles, which are identical. Only the pH profile differs." },
  { q:"The buffer region of a titration curve occurs", choices:[
    "before any base is added",
    "between the start and the equivalence point",
    "exactly at equivalence",
    "after equivalence"
  ], a:1, why:"That is where both HA and A⁻ are present in significant amounts, which is the definition of a buffer." },
  { q:"As an acid becomes weaker, the vertical jump at equivalence", choices:["gets larger","gets smaller","stays the same","disappears entirely at pKa 5"], a:1, why:"Weaker acids give shallower jumps, which is why very weak acids are hard to titrate with a visual indicator." },
  { q:"To determine the pKa of an unknown weak acid experimentally you would", choices:[
    "measure the initial pH",
    "find the equivalence volume, halve it, and read the pH there",
    "measure the pH after equivalence",
    "measure the temperature"
  ], a:1, why:"The half-equivalence point gives pH = pKa directly — the standard laboratory method." },
  { q:"At the equivalence point of a weak acid titrated with strong base, the pH is", choices:["below 7","exactly 7","above 7","equal to pKa"], a:2, why:"The conjugate base A- is a weak base that makes the solution basic." },
  { q:"At the equivalence point of a weak base (NH3) titrated with strong acid (HBr), the pH is", choices:["below 7","exactly 7","above 7","equal to pKb"], a:0, why:"NH4+ is a weak acid and Br- is inert, so the solution is acidic." },
  { q:"In a titration of NH3 with HBr, the main species present BEFORE any HBr is added (apart from water) is", choices:["NH3","NH4+ and Br-","NH4+ only","Br- only"], a:0, why:"Only the weak base NH3; it ionizes very slightly." },
  { q:"In the NH3 + HBr titration, the species present at half-equivalence are", choices:["NH4+ only","NH3 and NH4+ (buffer)","NH3 and H3O+","NH4+ and H3O+"], a:1, why:"Half the NH3 has been converted to NH4+: a buffer with pH = pKa(NH4+)." },
  { q:"In a strong acid + strong base titration, which species set the pH at equivalence?", choices:["the conjugate base of the acid","only water; the salt ions are spectators","excess H3O+","a buffer pair"], a:1, why:"Na+ and Cl- do not react with water; pH = 7.00." }
],
problems:[
  { q:"A weak acid is titrated with NaOH. At the half-equivalence point the pH is 4.20. What is its **Ka**?",
    answer:6.31e-5, tol:0.04,
    hint:"At half-equivalence pH = pKa. Convert pKa to Ka.",
    solution:[
      { do:"At half-equivalence, pH equals pKa.", math:"pK_a = 4.20" },
      { do:"Convert.", math:"K_a = 10^{-4.20} = 6.31\\times10^{-5}" }
    ] },
  { q:"25.0 mL of 0.100 M weak acid is titrated with 0.100 M NaOH. At what **volume** (mL) is the half-equivalence point?",
    answer:12.5, unit:"mL", tol:0.02,
    hint:"Find the equivalence volume first, then halve it.",
    solution:[
      { do:"Equivalence requires equal moles.", math:"V_{eq} = 25.0 mL (equal concentrations, 1:1)" },
      { do:"Half of that.", math:"12.5 mL" }
    ] },
  { q:"30.0 mL of 0.100 M [[HF]] is titrated with 0.150 M [[NaOH]]. At what volume (mL) is the **half-equivalence** point?",
    answer:10.0, unit:"mL", tol:0.02,
    hint:"Veq first, then halve.",
    solution:[
      { do:"mmol HF.", math:"30.0(0.100) = 3.00 mmol" },
      { do:"Veq.", math:"3.00/0.150 = 20.0 mL" },
      { do:"Half.", math:"10.0 mL" }
    ] },
  { q:"25.0 mL of 0.200 M [[NH3]] is titrated with 0.100 M [[HBr]]. What volume (mL) of HBr reaches **equivalence**?",
    answer:50.0, unit:"mL", tol:0.02,
    hint:"NH3 + H3O+ -> NH4+ + H2O, 1:1.",
    solution:[
      { do:"mmol NH3.", math:"25.0(0.200) = 5.00 mmol" },
      { do:"1:1 ratio.", math:"5.00 mmol HBr" },
      { do:"Volume.", math:"5.00/0.100 = 50.0 mL" }
    ] },
  { q:"In the titration of 0.100 M [[NH3]] with HBr (Kb of NH3 = 1.8 x 10^-5), what is the pH at half-equivalence?",
    answer:9.26, tol:0.03,
    hint:"At half-equivalence [NH3] = [NH4+], so pH = pKa of NH4+ = 14 - pKb.",
    solution:[
      { do:"pKb.", math:"pK_b = -\\log(1.8\\times10^{-5}) = 4.74" },
      { do:"pKa of NH4+.", math:"pK_a = 14.00 - 4.74 = 9.26" },
      { do:"Half-equivalence.", math:"pH = pK_a = 9.26" }
    ] },
  { q:"A weak acid titrated with NaOH has pH 3.85 at the half-equivalence point. What is its **Ka**?",
    answer:0.000141, tol:0.04,
    hint:"pH = pKa there.",
    solution:[
      { do:"pKa.", math:"pK_a = 3.85" },
      { do:"Ka.", math:"K_a = 10^{-3.85} = 1.41\\times10^{-4}" }
    ] },
  { q:"What is the **initial pH** of 0.250 M [[CH3COOH]] (Ka = 1.8 x 10^-5) before any NaOH is added?",
    answer:2.67, tol:0.03,
    hint:"iCe table, small-x.",
    solution:[
      { do:"iCe.", math:"x^2/(0.250 - x) = 1.8\\times10^{-5}" },
      { do:"Small x.", math:"x = \\sqrt{(1.8\\times10^{-5})(0.250)} = 2.12\\times10^{-3}" },
      { do:"pH.", math:"pH = -\\log(2.12\\times10^{-3}) = 2.67" }
    ] },
  { q:"What is the **initial pH** of 0.150 M [[NH3]] (Kb = 1.8 x 10^-5) before any HBr is added?",
    answer:11.22, tol:0.03,
    hint:"Weak base: solve for [OH-] first.",
    solution:[
      { do:"iCe.", math:"x^2/(0.150 - x) = 1.8\\times10^{-5}" },
      { do:"Small x.", math:"x = [OH^-] = \\sqrt{(1.8\\times10^{-5})(0.150)} = 1.64\\times10^{-3}" },
      { do:"pOH, pH.", math:"pOH = 2.78,  pH = 11.22" }
    ] },
  { q:"Titrating a weak acid with a strong base, is the pH at the equivalence point above 7, below 7, or equal to 7? (answer: above, below, or equal)", kind:"text",
    answer:["above","above 7"], tol:0.02,
    hint:"Think about what the salt A- does in water.",
    solution:[
      { do:"Product at equivalence.", math:"HA + OH^- -> A^- + H_2O: only A^- (and spectator Na^+) remains" },
      { do:"A- is a weak base.", math:"A^- + H_2O <-> HA + OH^-" },
      { do:"So the solution is basic.", math:"pH > 7: above" }
    ] }
]
},

/* ---------------- 16.5 ---------------- */
{
id:"16.5", title:"Calculations for Weak Acid Titrations",
objectives:["Calculate pH at every stage of a weak acid titration","Handle the equivalence point correctly","Account for dilution"],
blocks:[
  { t:"p", x:"This section applies the four-region framework quantitatively. The method for each region was developed in earlier sections — here you put them together." },
  { t:"idea", title:"sRfC first, then one of three finishes", x:"Every strong + weak mixing problem starts with an **sRfC table in mmol**. Look at the **f** row — exactly one of three things is left, and each has its own tool:" },
  { t:"table", center:true, cap:"After the sRfC table — what is left decides the method", head:["What the f row shows","Where you are","How to get pH"], rows:[
    ["weak species **and** its conjugate","before equivalence (buffer region)","**Henderson-Hasselbalch** (mmol ratio is fine)"],
    ["**only** the conjugate (one weak species)","at equivalence","**iCe table** with Ka or Kb (convert with Ka·Kb = Kw), concentration = mmol ÷ total mL"],
    ["excess **strong** H₃O⁺ or OH⁻","after equivalence","**−log[excess]** using total volume; ignore the weak conjugate"]
  ]},
  { t:"table", center:true, cap:"Species present at each stage (besides water and spectator ions)", head:["Titration of…","Before equivalence","At equivalence","After equivalence"], rows:[
    ["strong acid with strong base","H₃O⁺","neutral — pH 7","OH⁻"],
    ["strong base with strong acid","OH⁻","neutral — pH 7","H₃O⁺"],
    ["weak acid with strong base","weak acid + weak base (buffer)","weak base — pH > 7","OH⁻ + weak base"],
    ["weak base with strong acid","weak base + weak acid (buffer)","weak acid — pH < 7","H₃O⁺ + weak acid"]
  ]},
  { t:"ex", label:"Region 1 — initial pH", q:"25.0 mL of 0.100 M [[CH3COOH]] (Ka = 1.8 × 10⁻⁵), before any base is added.",
    steps:[
      { do:"Only weak acid is present, so this is a standard ICE problem.", math:"x = \\sqrt{K_a C}" },
      { do:"Substitute.", math:"x = \\sqrt{(1.8\\times10^{-5})(0.100)} = 1.34\\times10^{-3} M" },
      { do:"Compute pH.", math:"pH = 2.87" }
    ], ans:"pH = 2.87" },
  { t:"ex", label:"Region 2 — buffer region", q:"Same titration, after adding 10.0 mL of 0.100 M NaOH.",
    steps:[
      { do:"Compute moles of each.", math:"HA: (0.0250)(0.100) = 2.50\\times10^{-3} \\\\ OH^-: (0.0100)(0.100) = 1.00\\times10^{-3}" },
      { do:"The base converts acid into conjugate base.", math:"HA: 2.50 - 1.00 = 1.50\\times10^{-3} \\\\ A^-: 0 + 1.00 = 1.00\\times10^{-3}" },
      { do:"Both are present, so this is a buffer. Use moles directly.", math:"pH = 4.74 + \\log(1.00/1.50)" },
      { do:"Evaluate.", math:"= 4.74 - 0.176 = 4.56" }
    ], ans:"pH = 4.56" },
  { t:"ex", label:"Region 3 — the equivalence point", q:"Same titration, after adding 25.0 mL of NaOH.",
    steps:[
      { do:"Moles are now equal, so all acid has become acetate.", math:"A^- = 2.50\\times10^{-3} mol,  HA = 0" },
      { do:"**Account for dilution** — the total volume is now 50.0 mL.", math:"[A^-] = 2.50\\times10^{-3}/0.0500 = 0.0500 M" },
      { do:"Acetate is a weak base. Find its Kb.", math:"K_b = K_w/K_a = 1.0\\times10^{-14}/1.8\\times10^{-5} = 5.56\\times10^{-10}" },
      { do:"Solve as a weak base.", math:"x = \\sqrt{(5.56\\times10^{-10})(0.0500)} = 5.27\\times10^{-6} M = [OH^-]" },
      { do:"Compute pOH then pH.", math:"pOH = 5.28,  pH = 14.00 - 5.28 = 8.72" }
    ], ans:"pH = 8.72" },
  { t:"warn", title:"The dilution step that gets skipped", x:"At the equivalence point the conjugate base concentration is **not** the original acid concentration. The volume has doubled, so the concentration halved. Using 0.100 M instead of 0.0500 M gives a noticeably wrong pH. Always divide moles by the **total** volume." },
  { t:"ex", label:"Region 4 — past equivalence", q:"Same titration, after adding 30.0 mL of NaOH.",
    steps:[
      { do:"Moles of base now exceed the acid.", math:"OH^-: (0.0300)(0.100) = 3.00\\times10^{-3} mol" },
      { do:"Subtract what was consumed.", math:"excess = 3.00\\times10^{-3} - 2.50\\times10^{-3} = 5.00\\times10^{-4} mol" },
      { do:"Total volume.", math:"25.0 + 30.0 = 55.0 mL" },
      { do:"Concentration.", math:"[OH^-] = 5.00\\times10^{-4}/0.0550 = 9.09\\times10^{-3} M" },
      { do:"pOH then pH.", math:"pOH = 2.04,  pH = 11.96" },
      { do:"Note the weak base contribution is now negligible.", why:"Excess strong base swamps it entirely." }
    ], ans:"pH = 11.96" },
  { t:"tip", title:"A decision tree for any titration point", x:"Compute moles of acid and moles of base added, then ask: **base = 0?** initial ICE. **base < acid?** buffer, use H-H. **base = acid?** equivalence, weak base ICE with dilution. **base > acid?** excess strong base. Four questions, four methods." }
],
cards:[
  { front:"How do you find pH in the buffer region of a titration?", back:"Do the mole stoichiometry (base converts HA to A⁻), then apply Henderson-Hasselbalch with the new mole amounts." },
  { front:"After the sRfC table, the three possible finishes", back:"1) weak + conjugate left → **Henderson-Hasselbalch**. 2) only one weak species left → **iCe table** with Ka/Kb. 3) excess strong H₃O⁺/OH⁻ → **−log[excess]** (total volume)." },
  { front:"Weak base (e.g. NH₃) titrated with HCl: pH at equivalence?", back:"Below 7 — only the conjugate acid (NH₄⁺) is left. Use Ka = Kw/Kb in an iCe table." },
  { front:"How do you find pH at the equivalence point of a weak acid titration?", back:"Divide moles of A⁻ by TOTAL volume, get Kb = Kw/Ka, solve as a weak base, then convert pOH to pH." },
  { front:"What step is most often skipped at the equivalence point?", back:"Accounting for dilution. The total volume has grown, so the conjugate base concentration is lower than the original acid concentration." },
  { front:"How do you find pH past the equivalence point?", back:"Excess strong base dominates. Divide excess moles of OH⁻ by total volume, find pOH, then pH." },
  { front:"Decision tree for any titration point", back:"base = 0 → ICE · base < acid → buffer (H-H) · base = acid → equivalence (weak base ICE) · base > acid → excess strong base." }
],
quiz:[
  { q:"At the equivalence point of a weak acid titration, which species determines the pH?", choices:[
    "the leftover weak acid",
    "the conjugate base",
    "excess strong base",
    "water only"
  ], a:1, why:"All the acid has been converted, so the conjugate base is what reacts with water and sets the pH." },
  { q:"In the buffer region, the appropriate method is", choices:[
    "a weak acid ICE table",
    "the Henderson-Hasselbalch equation",
    "excess strong base calculation",
    "assume pH = 7"
  ], a:1, why:"Both HA and A⁻ are present in significant amounts, which is exactly what H-H handles." },
  { q:"When calculating the equivalence point pH, the conjugate base concentration should be found by dividing moles by", choices:[
    "the original acid volume",
    "the titrant volume",
    "the total combined volume",
    "1.00 L"
  ], a:2, why:"Both solutions are now one, so dilution must be accounted for using the combined volume." },
  { q:"Past the equivalence point, the weak base contribution to pH is", choices:[
    "dominant",
    "negligible compared with excess strong base",
    "equal to the strong base contribution",
    "zero exactly"
  ], a:1, why:"Excess strong hydroxide overwhelms the small amount produced by the weak conjugate base." },
  { q:"To decide which method to use at a given titration point, you should first compare", choices:[
    "pH to pKa",
    "moles of base added to moles of acid present",
    "volumes only",
    "Ka to Kb"
  ], a:1, why:"That comparison identifies which of the four regions you are in, which determines the method." },
  { q:"25.0 mL of 0.100 M NH3 is titrated with 0.100 M HBr. After 12.5 mL the pH equals", choices:["pKb of NH3","pKa of NH4+","7.00","14 - pKa"], a:1, why:"Half-equivalence: [NH3] = [NH4+], so pH = pKa of NH4+ (about 9.25)." },
  { q:"For the NH3/HBr titration at equivalence you solve", choices:["Kb of NH3","Ka of NH4+ using [NH4+] = mmol/total mL","Kb of Br-","H-H"], a:1, why:"Only NH4+ (weak acid) and spectator Br- remain: iCe with Ka = Kw/Kb." },
  { q:"Past the equivalence point in a weak acid / strong base titration, the pH is set by", choices:["the weak acid","the conjugate base","a buffer","excess OH-"], a:3, why:"Excess strong base overwhelms the weak conjugate base." },
  { q:"40.0 mL of 0.100 M HF is titrated with 0.100 M NaOH. After 10.0 mL, the ratio [F-]/[HF] is", choices:["1","3","1/3","1/10"], a:2, why:"mmol F- = 1.0, HF left = 3.0, ratio 1/3 (pH below pKa)." },
  { q:"In an iCe table for a weak acid titration at equivalence, the starting concentration of A- is", choices:["initial acid molarity","Ka","mmol A- / total mL","mmol A- / original acid mL"], a:2, why:"Use the TOTAL volume (acid + titrant)." }
],
problems:[
  { q:"50.0 mL of 0.100 M [[CH3COOH]] (pKa 4.74) is titrated with 0.100 M NaOH. What is the **pH** after adding 25.0 mL of base?",
    answer:4.74, tol:0.03,
    hint:"25.0 mL is exactly half the equivalence volume.",
    solution:[
      { do:"Equivalence volume is 50.0 mL, so 25.0 mL is half-equivalence.", why:"Half the acid has been converted." },
      { do:"At half-equivalence [A⁻] = [HA].", math:"pH = pK_a + \\log(1) = pK_a" },
      { do:"So the pH equals the pKa.", math:"pH = 4.74" }
    ] },
  { q:"In the same titration, what is the **pH** at the equivalence point (75.0 mL added would be past it — use 50.0 mL)? Ka = 1.8 × 10⁻⁵.",
    answer:8.72, tol:0.04,
    hint:"Total volume is 100.0 mL. Find [A⁻], then Kb, then solve as a weak base.",
    solution:[
      { do:"Moles of acetate formed.", math:"(0.0500)(0.100) = 5.00\\times10^{-3} mol" },
      { do:"Divide by total volume of 100.0 mL.", math:"[A^-] = 5.00\\times10^{-3}/0.1000 = 0.0500 M" },
      { do:"Find Kb.", math:"K_b = 1.0\\times10^{-14}/1.8\\times10^{-5} = 5.56\\times10^{-10}" },
      { do:"Solve as a weak base.", math:"x = \\sqrt{(5.56\\times10^{-10})(0.0500)} = 5.27\\times10^{-6}" },
      { do:"Convert.", math:"pOH = 5.28,  pH = 8.72" }
    ] },
  { q:"25.0 mL of 0.100 M [[NH3]] (pKa of NH4+ = 9.26) is titrated with 0.100 M [[HBr]]. What is the **pH** after adding 10.0 mL of HBr?",
    answer:9.44, tol:0.03,
    hint:"sRfC: H3O+ converts NH3 to NH4+. Then H-H.",
    solution:[
      { do:"Net ionic.", math:"NH_3 + H_3O^+ -> NH_4^+ + H_2O" },
      { do:"S (mmol).", math:"NH_3: 2.50 \\\\ H_3O^+: 1.00 \\\\ NH_4^+: 0" },
      { do:"R and f.", math:"NH_3: 1.50 \\\\ NH_4^+: 1.00 \\\\ H_3O^+: 0" },
      { do:"H-H.", math:"pH = 9.26 + \\log(1.50/1.00) = 9.26 + 0.18 = 9.44" }
    ] },
  { q:"Same titration. What is the **pH** after adding 12.5 mL of HBr (half-equivalence)?",
    answer:9.26, tol:0.03,
    hint:"mmol NH3 = mmol NH4+.",
    solution:[
      { do:"S/R/f.", math:"NH_3: 2.50 - 1.25 = 1.25 \\\\ NH_4^+: 1.25" },
      { do:"H-H.", math:"pH = 9.26 + \\log(1.25/1.25) = 9.26" }
    ] },
  { q:"Same titration. What is the **pH at the equivalence point** (25.0 mL of HBr)?",
    answer:5.28, tol:0.03,
    hint:"All NH3 -> NH4+; [NH4+] uses total volume 50.0 mL; Ka = Kw/Kb.",
    solution:[
      { do:"mmol NH4+ and concentration.", math:"2.50 mmol / 50.0 mL = 0.0500 M" },
      { do:"Ka of NH4+.", math:"K_a = 1.0\\times10^{-14}/1.8\\times10^{-5} = 5.56\\times10^{-10}" },
      { do:"iCe, small x.", math:"x = [H^+] = \\sqrt{(5.56\\times10^{-10})(0.0500)} = 5.27\\times10^{-6}" },
      { do:"pH.", math:"pH = 5.28" }
    ] },
  { q:"Same titration. What is the **pH** after adding 30.0 mL of HBr?",
    answer:2.04, tol:0.03,
    hint:"Past equivalence: excess H3O+ sets the pH.",
    solution:[
      { do:"mmol.", math:"H_3O^+: 3.00 \\\\ NH_3: 2.50 \\\\ excess H_3O^+ = 0.50 mmol" },
      { do:"C with total volume 55.0 mL.", math:"[H_3O^+] = 0.50/55.0 = 9.09\\times10^{-3} M" },
      { do:"pH.", math:"pH = -\\log(9.09\\times10^{-3}) = 2.04" }
    ] },
  { q:"What is the **initial pH** of 0.100 M [[NH3]] (Kb = 1.8 x 10^-5)?",
    answer:11.13, tol:0.03,
    hint:"iCe on the base, then pOH.",
    solution:[
      { do:"iCe.", math:"x^2/(0.100 - x) = 1.8\\times10^{-5}" },
      { do:"Small x.", math:"x = [OH^-] = \\sqrt{(1.8\\times10^{-5})(0.100)} = 1.34\\times10^{-3}" },
      { do:"pOH, pH.", math:"pOH = 2.87,  pH = 11.13" }
    ] },
  { q:"40.0 mL of 0.100 M [[HF]] (Ka = 6.8 x 10^-4) is titrated with 0.100 M [[NaOH]]. What is the **pH** after adding 30.0 mL of NaOH?",
    answer:3.64, tol:0.03,
    hint:"sRfC then H-H with mmol; pKa = 3.17.",
    solution:[
      { do:"S (mmol).", math:"HF: 4.00 \\\\ OH^-: 3.00" },
      { do:"R and f.", math:"HF: 1.00 \\\\ F^-: 3.00 \\\\ OH^-: 0" },
      { do:"H-H.", math:"pH = 3.17 + \\log(3.00/1.00) = 3.17 + 0.48 = 3.64" }
    ] },
  { q:"Same HF titration. What is the **pH at the equivalence point** (40.0 mL of NaOH)?",
    answer:7.93, tol:0.04,
    hint:"F- = 4.00 mmol in 80.0 mL. Kb = Kw/Ka.",
    solution:[
      { do:"[F-].", math:"4.00/80.0 = 0.0500 M" },
      { do:"Kb.", math:"K_b = 1.0\\times10^{-14}/6.8\\times10^{-4} = 1.47\\times10^{-11}" },
      { do:"iCe, small x.", math:"x = [OH^-] = \\sqrt{(1.47\\times10^{-11})(0.0500)} = 8.57\\times10^{-7}" },
      { do:"pOH, pH.", math:"pOH = 6.07,  pH = 7.93" }
    ] },
  { q:"Same HF titration. What is the **pH** after adding 50.0 mL of NaOH?",
    answer:12.05, tol:0.03,
    hint:"Past equivalence: excess OH- only.",
    solution:[
      { do:"mmol.", math:"OH^-: 5.00 \\\\ HF: 4.00 \\\\ excess OH^- = 1.00 mmol" },
      { do:"C with total volume 90.0 mL.", math:"[OH^-] = 1.00/90.0 = 0.0111 M" },
      { do:"pOH, pH.", math:"pOH = 1.95,  pH = 12.05" }
    ] }
]
},

/* ---------------- 16.6 ---------------- */
{
id:"16.6", title:"Indicators",
objectives:["Explain how an acid-base indicator works","Select an appropriate indicator","Relate indicator pKa to color-change range"],
blocks:[
  { t:"p", x:"An **indicator** is itself a weak acid whose acid form and base form have **different colors**. Adding a tiny amount to the analyte lets you see when the pH crosses a particular threshold." },
  { t:"eq", eq:"HIn + H_2O \\rightleftharpoons In^- + H_3O^+",
    cap:"HIn is one color, In⁻ is another. Which dominates depends on the pH." },
  { t:"eq", hero:true, eq:"color change range \\approx pK_{In} \\pm 1",
    cap:"You perceive the color change when the ratio of the two forms passes roughly 10:1 in either direction." },
  { t:"fig", v:"indicatorRange", cap:"Common indicators and their ranges. Pick one whose range falls inside the titration's vertical jump." },
  { t:"steps", title:"Choosing an indicator", items:[
    { do:"Determine the **pH at the equivalence point** of your titration.", why:"Strong-strong is 7; weak acid / strong base is above 7; strong acid / weak base is below 7." },
    { do:"Pick an indicator whose range **brackets** that pH.", why:"Its color change should occur during the steep portion of the curve." },
    { do:"Verify the range sits inside the vertical jump.", why:"If the jump spans pH 4 to 10, several indicators work. If it spans only 7 to 9, your choices narrow considerably." }
  ]},
  { t:"table", cap:"Common indicators", center:true, head:["Indicator","pH range","Color change","Best for"], rows:[
    ["methyl orange","3.1 – 4.4","red → yellow","strong acid / **weak base**"],
    ["bromothymol blue","6.0 – 7.6","yellow → blue","**strong acid / strong base**"],
    ["phenolphthalein","8.3 – 10.0","colorless → pink","**weak acid** / strong base"],
    ["alizarin yellow","10.1 – 12.0","yellow → red","very weak acid titrations"]
  ]},
  { t:"idea", title:"Why phenolphthalein is the lab default", x:"Most teaching-lab titrations involve a weak acid (like KHP or acetic acid) against NaOH, giving an equivalence point around pH 8 to 9. Phenolphthalein changes right there, and its colorless-to-pink transition is unusually easy to see against a white background. That is why it appears in nearly every lab manual." },
  { t:"warn", x:"Using an indicator whose range falls **outside** the vertical jump gives a badly wrong endpoint. Methyl orange in a weak acid / strong base titration would change color long before equivalence, since it responds around pH 4 while equivalence is near 9. Always match the indicator to the equivalence pH, not to habit." },
  { t:"p", x:"Only a **very small amount** of indicator is used — a few drops. It is itself an acid, so adding too much would consume titrant and shift the measured endpoint." }
],
cards:[
  { front:"What is an acid-base indicator?", back:"A weak acid whose protonated form (HIn) and deprotonated form (In⁻) have different colors." },
  { front:"What determines an indicator's color-change range?", back:"Approximately pKIn ± 1, the pH span over which the ratio of the two forms passes through roughly 10:1 each way." },
  { front:"How do you choose an indicator?", back:"Pick one whose color-change range brackets the equivalence point pH and falls inside the curve's vertical jump." },
  { front:"Best indicator for a strong acid / strong base titration", back:"Bromothymol blue, range 6.0–7.6, which brackets pH 7." },
  { front:"Best indicator for a weak acid / strong base titration", back:"Phenolphthalein, range 8.3–10.0, matching the basic equivalence point." },
  { front:"Best indicator for a strong acid / weak base titration", back:"Methyl orange, range 3.1–4.4, matching the acidic equivalence point." },
  { front:"Why use only a few drops of indicator?", back:"The indicator is itself a weak acid. Too much would consume titrant and shift the endpoint." }
],
quiz:[
  { q:"An indicator changes color over a pH range of approximately", choices:["pKIn ± 0.1","pKIn ± 1","pKIn ± 5","exactly at pKIn"], a:1, why:"The perceived change spans about one pH unit either side, corresponding to a 10:1 ratio shift in each direction." },
  { q:"Which indicator is best for titrating acetic acid with NaOH?", choices:["methyl orange (3.1–4.4)","bromothymol blue (6.0–7.6)","phenolphthalein (8.3–10.0)","none of these"], a:2, why:"The equivalence point is basic (around pH 8.7), so phenolphthalein's range brackets it." },
  { q:"Which indicator is best for titrating [[NH3]] with [[HCl]]?", choices:["methyl orange (3.1–4.4)","phenolphthalein (8.3–10.0)","alizarin yellow (10.1–12.0)","any of these"], a:0, why:"A weak base titrated with strong acid gives an acidic equivalence point, so methyl orange is appropriate." },
  { q:"An indicator works because", choices:[
    "it changes the pH of the solution",
    "its acid and base forms have different colors",
    "it neutralizes the acid",
    "it is a strong acid"
  ], a:1, why:"The visible color tells you which form predominates, which tells you the pH." },
  { q:"Using an indicator whose range lies far outside the vertical jump results in", choices:[
    "a more accurate endpoint",
    "an endpoint significantly different from the equivalence point",
    "no color change",
    "a faster titration"
  ], a:1, why:"The color would change well before or after equivalence, producing a large titration error." }
],
problems:[
  { q:"An indicator has pKIn = 5.0. What is the **upper** end of its approximate color-change range?",
    answer:6.0, tol:0.02,
    hint:"Range is pKIn ± 1.",
    solution:"The range is approximately 4.0 to 6.0, so the upper end is pH 6.0." }
]
},

/* ---------------- 16.7 ---------------- */
{
id:"16.7", title:"Polyprotic Acids",
objectives:["Describe stepwise ionization","Compare successive Ka values","Interpret a polyprotic titration curve","Calculate pH at intermediate points"],
blocks:[
  { t:"p", x:"A **polyprotic** acid has more than one ionizable proton. They come off **one at a time**, each with its own Ka." },
  { t:"eq", eq:"H_3PO_4 \\rightleftharpoons H^+ + H_2PO_4^-     K_{a1} = 7.5\\times10^{-3}" },
  { t:"eq", eq:"H_2PO_4^- \\rightleftharpoons H^+ + HPO_4^{2-}    K_{a2} = 6.2\\times10^{-8}" },
  { t:"eq", eq:"HPO_4^{2-} \\rightleftharpoons H^+ + PO_4^{3-}     K_{a3} = 4.2\\times10^{-13}" },
  { t:"idea", title:"Each successive Ka is much smaller", x:"Ka1 ≫ Ka2 ≫ Ka3, typically by factors of 10⁴ to 10⁶. Pulling a positive proton away from an increasingly **negative** ion gets progressively harder. The practical consequence: for pH calculations you can usually **ignore everything after Ka1**." },
  { t:"tip", title:"The simplification that saves you", x:"Because Ka1 dominates so completely, the pH of a polyprotic acid solution is calculated using **Ka1 alone**, treating it as an ordinary weak acid. The second and third ionizations contribute negligibly. Only if a problem specifically asks about later species do you need Ka2 or Ka3." },
  { t:"fig", v:"polyprotic", cap:"Phosphoric acid titrated with NaOH. Three equivalence points at equally spaced volumes, with a buffer plateau before each." },
  { t:"table", cap:"Reading a polyprotic titration curve", center:true,
    head:["Point","Species present","pH"], rows:[
    ["start","[[H3PO4]]","from Ka1"],
    ["half of 1st equivalence","[[H3PO4]] = [[H2PO4^-]]","**pH = pKa1**"],
    ["1st equivalence","[[H2PO4^-]]","pH = ½(pKa1 + pKa2)"],
    ["half of 2nd equivalence","[[H2PO4^-]] = [[HPO4^2-]]","**pH = pKa2**"],
    ["2nd equivalence","[[HPO4^2-]]","pH = ½(pKa2 + pKa3)"],
    ["3rd equivalence","[[PO4^3-]]","strongly basic"]
  ]},
  { t:"eq", hero:true, eq:"pH = \\frac{1}{2}(pK_{a1} + pK_{a2})    at the first equivalence point",
    cap:"The amphoteric intermediate species — it can both donate and accept a proton, and this formula falls out of that balance." },
  { t:"warn", x:"[[H2PO4^-]] and [[HPO4^2-]] are **amphoteric** — each can act as an acid or a base. That is why the first-equivalence-point formula averages two pKa values rather than using just one, and it is also why the phosphate system makes such a good physiological buffer." },
  { t:"p", x:"**Sulfuric acid is a special case.** Its first proton is **strong** (complete ionization) while its second is weak (Ka2 = 1.2 × 10⁻²). So for dilute [[H2SO4]] you treat the first proton as fully ionized and the second with an ICE table if precision matters." },
  { t:"idea", title:"Why this matters biologically", x:"Blood is buffered by the carbonic acid system ([[H2CO3]] / [[HCO3^-]], pKa1 = 6.35) and, inside cells, by the phosphate system ([[H2PO4^-]] / [[HPO4^2-]], pKa2 = 7.21). That second pKa sits almost exactly at physiological pH, which is why phosphate is the dominant intracellular buffer." }
],
cards:[
  { front:"What is a polyprotic acid?", back:"An acid with more than one ionizable proton. They ionize one at a time, each with its own Ka." },
  { front:"How do successive Ka values compare?", back:"Ka1 ≫ Ka2 ≫ Ka3, typically by factors of 10⁴ to 10⁶. Removing a proton from an increasingly negative ion gets harder." },
  { front:"How do you calculate the pH of a polyprotic acid solution?", back:"Use Ka1 alone and treat it as an ordinary weak acid. Later ionizations are negligible." },
  { front:"pH at the first equivalence point of a diprotic acid", back:"pH = ½(pKa1 + pKa2). The species present is amphoteric." },
  { front:"pH at the half-equivalence points of a polyprotic titration", back:"First half-equivalence: pH = pKa1. Second: pH = pKa2. And so on." },
  { front:"Why is H₂PO₄⁻ amphoteric?", back:"It can donate a proton to become HPO₄²⁻ or accept one to become H₃PO₄." },
  { front:"What is special about sulfuric acid?", back:"Its first proton is STRONG (complete ionization); its second is weak with Ka2 = 1.2 × 10⁻²." },
  { front:"Why is phosphate the main intracellular buffer?", back:"Its pKa2 of 7.21 sits almost exactly at physiological pH, which is where buffering is most effective." }
],
quiz:[
  { q:"For a polyprotic acid, which relationship holds?", choices:["Ka1 < Ka2 < Ka3","Ka1 > Ka2 > Ka3","Ka1 = Ka2 = Ka3","no general pattern"], a:1, why:"Each successive proton is harder to remove from an increasingly negative species, so Ka drops sharply each time." },
  { q:"To calculate the pH of a 0.10 M [[H3PO4]] solution you should", choices:[
    "use all three Ka values",
    "use Ka1 only",
    "use Ka3 only",
    "average the three Ka values"
  ], a:1, why:"Ka1 is roughly 10⁵ times larger than Ka2, so the later ionizations contribute negligibly." },
  { q:"At the first equivalence point of a diprotic acid titration, the pH equals", choices:["pKa1","pKa2","½(pKa1 + pKa2)","7.00"], a:2, why:"The amphoteric intermediate species gives the average of the two surrounding pKa values." },
  { q:"How many equivalence points does a titration of [[H3PO4]] show?", choices:["1","2","3","4"], a:2, why:"Three ionizable protons means three equivalence points, though the third is often hard to observe." },
  { q:"[[H2PO4^-]] is described as amphoteric because it", choices:[
    "contains phosphorus",
    "can either donate or accept a proton",
    "is a strong acid",
    "does not react with water"
  ], a:1, why:"It can lose a proton to become HPO₄²⁻ or gain one to become H₃PO₄." },
  { q:"The first proton of [[H2SO4]] is", choices:["weak","strong","amphoteric","nonionizable"], a:1, why:"Sulfuric acid's first ionization is complete, which is why it appears on the list of six strong acids. Its second proton is weak." }
],
problems:[
  { q:"For [[H2CO3]], pKa1 = 6.35 and pKa2 = 10.33. What is the **pH** at the first equivalence point?",
    answer:8.34, tol:0.02,
    hint:"Average the two pKa values.",
    solution:"pH = ½(6.35 + 10.33) = ½(16.68) = 8.34. The species present is HCO₃⁻, which is amphoteric." },
  { q:"25.0 mL of 0.100 M [[H2SO3]] is titrated with 0.100 M NaOH. At what **volume** (mL) is the SECOND equivalence point?",
    answer:50.0, unit:"mL", tol:0.02,
    hint:"Each proton requires its own equivalent of base.",
    solution:[
      { do:"Moles of acid.", math:"(0.0250)(0.100) = 2.50\\times10^{-3} mol" },
      { do:"Diprotic, so the second equivalence needs 2 equivalents of base.", math:"2 \\times 2.50\\times10^{-3} = 5.00\\times10^{-3} mol" },
      { do:"Convert to volume.", math:"V = 5.00\\times10^{-3}/0.100 = 0.0500 L = 50.0 mL" }
    ] }
]
},

/* ---------------- 16.8 ---------------- */
{
id:"16.8", title:"Solubility and pH",
objectives:["Explain how pH affects solubility","Identify which salts are pH sensitive","Predict solubility changes with acid"],
blocks:[
  { t:"idea", title:"The rule", x:"**A salt is more soluble in acid if its anion is the conjugate base of a weak acid.** Adding H⁺ removes that anion from solution by protonating it, and by Le Châtelier the dissolution equilibrium shifts right to replace it." },
  { t:"steps", title:"How to decide whether a salt dissolves better in acid", items:[
    { do:"Identify the anion.", why:"The cation is almost never the deciding factor." },
    { do:"Ask: is this anion the conjugate base of a **weak** acid?", why:"Carbonate, hydroxide, sulfide, phosphate, fluoride, acetate — yes. Chloride, nitrate, sulfate — no." },
    { do:"If yes, added H⁺ consumes the anion and the salt becomes **more soluble**.", math:"CO_3^{2-} + 2H^+ -> H_2CO_3 -> H_2O + CO_2" },
    { do:"If no, the anion is the conjugate base of a strong acid and does not react — **no pH effect**.", why:"Cl⁻ and NO₃⁻ are inert toward H⁺." }
  ]},
  { t:"table", cap:"pH sensitivity by anion", center:true,
    head:["Anion","From which acid","More soluble in acid?"], rows:[
    ["[[CO3^2-]]","weak ([[H2CO3]])","**yes**, strongly — CO₂ gas escapes"],
    ["[[OH^-]]","water","**yes**"],
    ["[[S^2-]]","weak ([[H2S]])","**yes**"],
    ["[[PO4^3-]]","weak ([[H3PO4]])","**yes**"],
    ["[[F^-]]","weak ([[HF]])","**yes**"],
    ["[[Cl^-]]","strong ([[HCl]])","**no**"],
    ["[[NO3^-]]","strong ([[HNO3]])","**no**"],
    ["[[SO4^2-]]","strong (first proton)","essentially no"]
  ]},
  { t:"ex", label:"Explaining a solubility increase", q:"Why does [[CaCO3]] dissolve readily in acid but barely at all in water?",
    steps:[
      { do:"Write the solubility equilibrium.", math:"CaCO_3(s) \\rightleftharpoons Ca^{2+} + CO_3^{2-}" },
      { do:"Carbonate is the conjugate base of the weak acid H₂CO₃, so it reacts with H⁺.", math:"CO_3^{2-} + 2H^+ -> H_2CO_3" },
      { do:"Carbonic acid decomposes and the gas escapes.", math:"H_2CO_3 -> H_2O + CO_2(g)" },
      { do:"Removing carbonate lowers Q below Ksp, so the equilibrium shifts right.", why:"More solid dissolves to replace it." },
      { do:"The escaping gas removes the product permanently, driving the reaction to completion.", why:"This is why limestone fizzes vigorously in acid and why acid rain damages marble buildings." }
    ], ans:"H^+ removes carbonate, shifting dissolution right; escaping CO_2 drives it further" },
  { t:"warn", x:"Note that **Ksp does not change** — only the position of the equilibrium does. As with the common ion effect, pH shifts solubility without altering the equilibrium constant. Ksp changes only with temperature." },
  { t:"p", x:"**Real-world consequences.** Tooth enamel is hydroxyapatite, containing phosphate and hydroxide — both conjugate bases of weak acids. Acidic conditions from bacterial fermentation dissolve it, which is what a cavity is. Fluoride treatments replace hydroxide with fluoride, forming fluorapatite, which is less soluble at low pH." },
  { t:"exam", x:"A standard question lists several salts and asks which are more soluble in acid. Work anion by anion: if the anion comes from a **weak** acid, the answer is yes. [[AgCl]] is not affected because chloride comes from strong HCl. [[Mg(OH)2]] and [[CaF2]] are strongly affected." }
],
cards:[
  { front:"When is a salt more soluble in acid?", back:"When its anion is the conjugate base of a WEAK acid. Added H⁺ removes that anion, shifting dissolution right." },
  { front:"Which anions make a salt pH-sensitive?", back:"CO₃²⁻, OH⁻, S²⁻, PO₄³⁻, F⁻, CH₃COO⁻ — all conjugate bases of weak acids." },
  { front:"Which anions give NO pH effect?", back:"Cl⁻, Br⁻, I⁻, NO₃⁻, ClO₄⁻ — conjugate bases of strong acids, which do not react with H⁺." },
  { front:"Why does CaCO₃ dissolve so readily in acid?", back:"H⁺ converts carbonate into H₂CO₃, which decomposes to CO₂ gas that escapes — permanently removing product and driving dissolution to completion." },
  { front:"Does pH change the value of Ksp?", back:"No. Only the position of equilibrium and hence the solubility change. Ksp varies only with temperature." },
  { front:"Why do cavities form?", back:"Tooth enamel (hydroxyapatite) contains phosphate and hydroxide, both weak-acid conjugate bases. Acid from bacteria dissolves it." },
  { front:"Why does fluoride treatment help teeth?", back:"It converts hydroxyapatite to fluorapatite, which is less soluble under acidic conditions." }
],
quiz:[
  { q:"Which salt is **more soluble** in acidic solution?", choices:["AgCl","NaNO₃","CaCO₃","KCl"], a:2, why:"Carbonate is the conjugate base of weak carbonic acid, so H⁺ removes it and drives dissolution. The others have anions from strong acids." },
  { q:"[[AgCl]] solubility is essentially unaffected by pH because", choices:[
    "AgCl is already very soluble",
    "Cl⁻ is the conjugate base of a strong acid and does not react with H⁺",
    "silver reacts with acid",
    "Ksp changes with pH"
  ], a:1, why:"Chloride has no affinity for protons, so adding acid does not remove it from solution." },
  { q:"Adding HCl to a saturated solution of [[Mg(OH)2]] will", choices:[
    "decrease its solubility",
    "increase its solubility",
    "have no effect",
    "increase Ksp"
  ], a:1, why:"H⁺ neutralizes the hydroxide, removing it from solution and shifting dissolution to the right." },
  { q:"Lowering the pH changes", choices:[
    "the value of Ksp",
    "the solubility but not Ksp",
    "both Ksp and solubility",
    "neither"
  ], a:1, why:"Ksp is a temperature-dependent constant. pH shifts the equilibrium position, changing solubility only." },
  { q:"Why does limestone fizz vigorously in acid?", choices:[
    "It melts",
    "Carbonate becomes H₂CO₃, which decomposes to CO₂ gas that escapes",
    "The calcium reacts with H⁺",
    "It forms a precipitate"
  ], a:1, why:"The escaping gas permanently removes product, driving the dissolution to completion rather than to a new equilibrium." },
  { q:"Which pair of salts would BOTH be more soluble in acid?", choices:[
    "NaCl and KNO₃",
    "CaF₂ and Mg(OH)₂",
    "AgCl and BaSO₄",
    "KBr and NaClO₄"
  ], a:1, why:"Fluoride comes from weak HF and hydroxide from water, so both react with H⁺." }
],
problems:[
  { q:"Is [[BaSO4]] significantly more soluble in acid? Answer **yes** or **no**.",
    answer:["no"], kind:"text",
    hint:"Which acid is sulfate the conjugate base of?",
    solution:"Sulfate is the conjugate base of sulfuric acid, whose first proton is strong. HSO₄⁻ is itself a reasonably strong acid (Ka2 = 1.2 × 10⁻²), so sulfate has little affinity for protons. BaSO₄ solubility is essentially unaffected by pH — which is why it is safe to use as a medical X-ray contrast agent even in stomach acid." },
  { q:"Is [[CaF2]] more soluble in acid? Answer **yes** or **no**.",
    answer:["yes"], kind:"text",
    hint:"Fluoride is the conjugate base of which acid?",
    solution:"Fluoride is the conjugate base of HF, a weak acid. Added H⁺ converts F⁻ to HF, removing fluoride from solution and shifting CaF₂ dissolution to the right. So yes, CaF₂ is noticeably more soluble in acid." }
]
}

]});
