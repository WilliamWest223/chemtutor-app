/* Chapter 4 — Chemical Reactions in Solution */
CT.chapter({
id: 4, course: 1,
title: "Chemical Reactions in Solution",
blurb: "Most real chemistry happens dissolved in water. This chapter covers what dissolves, what precipitates, how to write net ionic equations, and molarity — which you will use every week for the rest of the year.",
sections: [

/* ---------------- 4.1 ---------------- */
{
id:"4.1", title:"Ionic Compounds in Aqueous Solution",
objectives:["Define solvent and solute","Describe strong, weak, and nonelectrolytes","Predict solubility using the solubility rules","Predict precipitation products","Write net ionic equations"],
blocks:[
  { t:"defs", items:[
    ["Solution","A homogeneous mixture."],
    ["Solvent","The component doing the dissolving — usually the one present in greater amount, and the one whose physical state the solution takes."],
    ["Solute","The substance being dissolved."],
    ["Aqueous solution","A solution in which water is the solvent. Written (aq)."]
  ]},

  { t:"h", x:"Electrolytes" },
  { t:"fig", v:"electrolytes", cap:"The light bulb test. Conductivity requires **mobile ions**, and the brightness tracks how many ions are present." },
  { t:"table", cap:"Three categories", head:["Type","What happens in water","Examples"], rows:[
    ["**Strong electrolyte**","Separates **completely** into ions. Single arrow →","soluble ionic salts, strong acids, strong bases"],
    ["**Weak electrolyte**","Only **partially** ionizes. Double arrow ⇌","weak acids ([[CH3COOH]]), weak bases ([[NH3]])"],
    ["**Nonelectrolyte**","Dissolves as intact **neutral molecules**. No ions.","sugar, ethanol, most organic molecules"]
  ]},
  { t:"fig", v:"dissolution", cap:"Water pulls an ionic crystal apart by surrounding each ion with its oppositely charged end. This is **hydration**." },
  { t:"warn", x:"**Dissociation** is an ionic compound separating into ions that already existed in the lattice ([[NaCl]] → [[Na^+]] + [[Cl^-]]). **Ionization** is a molecular compound *creating* ions that did not exist before ([[HCl]] + [[H2O]] → [[H3O^+]] + [[Cl^-]]). Both give ions in solution, but the mechanism differs." },

  { t:"h", x:"Solubility rules" },
  { t:"p", x:"There is no elegant theory here — you memorize the table. It is short, and every precipitation problem depends on it." },
  { t:"table", cap:"SOLUBLE (dissolves in water)", head:["Rule","Exceptions (insoluble)"], rows:[
    ["Group 1A cations and [[NH4^+]]","**none**"],
    ["Nitrates [[NO3^-]]","**none**"],
    ["Perchlorates [[ClO4^-]]","**none**"],
    ["Acetates [[CH3COO^-]]","**none**"],
    ["Chlorides, bromides, iodides","[[Ag^+]], [[Hg2^2+]], [[Pb^2+]]"],
    ["Sulfates [[SO4^2-]]","[[Ag^+]], [[Ca^2+]], [[Sr^2+]], [[Ba^2+]], [[Pb^2+]]"]
  ]},
  { t:"table", cap:"INSOLUBLE (forms a precipitate)", head:["Rule","Exceptions (soluble)"], rows:[
    ["Carbonates [[CO3^2-]]","Group 1A and [[NH4^+]]"],
    ["Phosphates [[PO4^3-]]","Group 1A and [[NH4^+]]"],
    ["Hydroxides [[OH^-]]","Group 1A, [[NH4^+]], [[Ba^2+]], [[Sr^2+]] ([[Ca^2+]] slightly)"],
    ["Sulfides [[S^2-]]","Group 1A, [[NH4^+]], Group 2A"]
  ]},
  { t:"tip", title:"The rule that saves you the most time", x:"**Anything with a Group 1A cation or ammonium is soluble. Anything with nitrate is soluble.** No exceptions, ever. Check these first — they resolve a large fraction of exam questions instantly." },

  { t:"h", x:"Predicting precipitation" },
  { t:"steps", title:"Will a precipitate form?", items:[
    { do:"Identify the ions present after mixing both solutions.", why:"Everything dissociates first." },
    { do:"Swap the partners to get the two possible new combinations.", why:"Cation A with anion B, and cation B with anion A." },
    { do:"Check each new combination against the solubility rules.", why:"If both are soluble, nothing happens — no reaction." },
    { do:"Any insoluble combination is your precipitate; label it (s).", why:"That solid is the driving force of the reaction." }
  ]},

  { t:"h", x:"Net ionic equations" },
  { t:"fig", v:"netIonic", cap:"Three levels of detail for the same reaction. The net ionic equation shows only the chemistry that actually changed." },
  { t:"steps", title:"Writing a net ionic equation", items:[
    { do:"Write the balanced **molecular equation** with all state symbols.", why:"You need the states to know what to split." },
    { do:"Split every **strong electrolyte labeled (aq)** into its ions.", why:"That means soluble ionic compounds, strong acids, strong bases." },
    { do:"Leave solids (s), liquids (l), gases (g), and weak electrolytes **written whole**.", why:"They are not present as free ions." },
    { do:"Cancel any ion that appears identically on both sides — the **spectator ions**.", why:"They started and finished unchanged." },
    { do:"What remains is the net ionic equation. Verify both mass and charge balance.", why:"Charge balance is easy to forget and always checked." }
  ]},
  { t:"exam", x:"The most common net ionic equation errors: (1) splitting a solid into ions — never do this; (2) splitting a **weak** acid like acetic acid, which stays whole; (3) forgetting to check that **charge** balances, not just atoms." }
],
cards:[
  { front:"Solvent vs solute", back:"**Solvent** dissolves (usually the larger amount, sets the physical state). **Solute** is dissolved." },
  { front:"Strong vs weak vs nonelectrolyte", back:"**Strong**: fully dissociates, conducts well. **Weak**: partially ionizes, conducts poorly. **Non**: no ions, does not conduct." },
  { front:"Dissociation vs ionization", back:"**Dissociation**: an ionic solid separating into ions that already existed. **Ionization**: a molecular compound creating ions that did not exist before." },
  { front:"Which compounds are ALWAYS soluble?", back:"Group 1A cations, NH₄⁺, nitrates NO₃⁻, perchlorates ClO₄⁻, acetates. No exceptions." },
  { front:"Chlorides are soluble except with…", back:"Ag⁺, Hg₂²⁺, Pb²⁺" },
  { front:"Sulfates are soluble except with…", back:"Ag⁺, Ca²⁺, Sr²⁺, Ba²⁺, Pb²⁺" },
  { front:"Carbonates, phosphates, and hydroxides are…", back:"Generally INSOLUBLE, except with Group 1A and NH₄⁺ (plus Ba²⁺ and Sr²⁺ for hydroxides)." },
  { front:"What do you split when writing a complete ionic equation?", back:"Only strong electrolytes labeled (aq). Solids, liquids, gases, and weak electrolytes stay whole." },
  { front:"What is a spectator ion?", back:"An ion that appears unchanged on both sides of the complete ionic equation. Cancel it to get the net ionic equation." }
],
quiz:[
  { q:"Which compound is **insoluble** in water?", choices:["KNO₃","BaSO₄","NH₄Cl","Na₂CO₃"], a:1, why:"Sulfates are soluble except with Ag⁺, Ca²⁺, Sr²⁺, Ba²⁺, Pb²⁺ — and barium is on that list. The others are soluble via the Group 1A / ammonium / nitrate rules." },
  { q:"[[CH3COOH]] in water is a", choices:["strong electrolyte","weak electrolyte","nonelectrolyte","precipitate"], a:1, why:"Acetic acid is a weak acid — only about 1% of molecules ionize. It conducts weakly and is written whole in ionic equations." },
  { q:"Mixing [[Pb(NO3)2]](aq) and [[KI]](aq) produces a precipitate of", choices:["KNO₃","PbI₂","Pb(NO₃)₂","no precipitate forms"], a:1, why:"Swap partners: PbI₂ and KNO₃. Iodides are insoluble with Pb²⁺, so PbI₂ precipitates (a vivid yellow solid). KNO₃ is soluble." },
  { q:"In the net ionic equation for [[AgNO3]](aq) + [[NaCl]](aq) → [[AgCl]](s) + [[NaNO3]](aq), the spectator ions are", choices:["Ag⁺ and Cl⁻","Na⁺ and NO₃⁻","Ag⁺ and NO₃⁻","all four ions"], a:1, why:"Na⁺ and NO₃⁻ appear unchanged as free ions on both sides, so they cancel. The net ionic equation is Ag⁺ + Cl⁻ → AgCl(s)." },
  { q:"Which substance should be written as separate ions in a complete ionic equation?", choices:["CaCO₃(s)","H₂O(l)","KNO₃(aq)","CH₃COOH(aq)"], a:2, why:"KNO₃ is a soluble ionic compound labeled (aq), so it is a strong electrolyte and splits. Solids, water, and weak acids stay whole." },
  { q:"Mixing [[NaCl]](aq) and [[KNO3]](aq) gives", choices:["NaNO₃ precipitate","KCl precipitate","no reaction — all combinations are soluble","a gas"], a:2, why:"The possible new pairs are NaNO₃ and KCl. Both contain Group 1A cations, so both are soluble. Nothing changes — no reaction." }
],
problems:[
  { q:"Write the **net ionic equation** for mixing [[BaCl2]](aq) and [[Na2SO4]](aq). What is the formula of the **precipitate**?",
    answer:["BaSO4","baso4"], kind:"text",
    hint:"Swap partners and check both new combinations against the solubility rules.",
    solution:"Swapping gives BaSO₄ and NaCl. Sulfates are insoluble with Ba²⁺, so BaSO₄ precipitates. NaCl is soluble (Group 1A). The net ionic equation is Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)." },
  { q:"Is [[AgNO3]] soluble in water? Answer **yes** or **no**.",
    answer:["yes","soluble"], kind:"text",
    hint:"Check the nitrate rule before anything else.",
    solution:"All nitrates are soluble with no exceptions. Even though silver appears on several insoluble lists, the nitrate rule wins here — AgNO₃ is soluble." }
]
},

/* ---------------- 4.2 ---------------- */
{
id:"4.2", title:"Molarity",
objectives:["Calculate molarity","Prepare solutions of a given concentration","Perform dilution calculations"],
blocks:[
  { t:"eq", hero:true, eq:"M = moles of solute / liters of SOLUTION",
    vars:[["M","molarity, mol/L"]],
    cap:"Read *M* aloud as **molar**. A 2.5 M solution has 2.5 moles of solute in every liter of solution." },
  { t:"warn", x:"The denominator is liters of **solution**, not liters of solvent. To make 1.00 L of 1.00 M NaCl you dissolve 58.44 g of NaCl and then add water **up to** the 1.00 L mark. You do not add 1.00 L of water — the salt itself takes up volume." },
  { t:"idea", x:"Molarity is best understood as a **conversion factor between volume and moles**. A 0.50 M solution reads as *0.50 mol per 1 L*, and you can flip it to *1 L per 0.50 mol*. Treat it exactly like density or any other conversion factor." },
  { t:"ex", label:"Preparing a solution", q:"How many grams of [[NaCl]] (58.44 g/mol) are needed to prepare 250.0 mL of 0.150 M solution?",
    steps:[
      { do:"Convert volume to liters.", math:"250.0 mL \\times (1 L / 1000 mL) = 0.2500 L" },
      { do:"Use molarity to find moles.", math:"0.2500 L \\times (0.150 mol / 1 L) = 0.0375 mol" },
      { do:"Convert moles to grams.", math:"0.0375 \\times 58.44 = 2.19 g" }
    ], ans:"2.19 g NaCl" },

  { t:"h", x:"Dilution" },
  { t:"fig", v:"dilution", cap:"Adding solvent changes the volume and the concentration, but the **number of moles of solute never changes**." },
  { t:"eq", hero:true, eq:"M_1V_1 = M_2V_2",
    vars:[["M_1","initial concentration"],["V_1","initial volume"],["M_2","final concentration"],["V_2","final volume"]],
    cap:"Both sides equal the number of moles, which dilution does not change." },
  { t:"tip", x:"The volume units on both sides only need to **match each other** — you can use mL throughout without converting, because they cancel. That saves a step and a common error." },
  { t:"ex", label:"Dilution", q:"What volume of 6.00 M [[HCl]] is needed to prepare 500.0 mL of 0.250 M [[HCl]]?",
    steps:[
      { do:"Identify each variable.", math:"M_1 = 6.00,  M_2 = 0.250,  V_2 = 500.0 mL,  V_1 = ?" },
      { do:"Rearrange for V₁.", math:"V_1 = M_2V_2 / M_1" },
      { do:"Substitute.", math:"V_1 = (0.250)(500.0) / 6.00" },
      { do:"Compute.", math:"= 20.8 mL" },
      { do:"Interpretation: measure 20.8 mL of the concentrated acid, then add water to reach 500.0 mL.", why:"Always add acid TO water, never the reverse — the mixing is strongly exothermic." }
    ], ans:"20.8 mL of the 6.00 M stock" },
  { t:"h", x:"Concentration of ions" },
  { t:"p", x:"When a salt dissociates, the ion concentrations may differ from the salt concentration. A 0.10 M solution of [[CaCl2]] is 0.10 M in [[Ca^2+]] but **0.20 M** in [[Cl^-]], because each formula unit releases two chloride ions." },
  { t:"exam", x:"Questions about ion concentration are a favorite. Always write the dissociation equation first and read the coefficients: [[Al2(SO4)3]] → 2[[Al^3+]] + 3[[SO4^2-]] means a 0.10 M solution is 0.20 M in Al³⁺ and 0.30 M in sulfate." }
],
cards:[
  { front:"Molarity formula and units", back:"M = moles solute / liters of SOLUTION. Units mol/L, read as molar." },
  { front:"Why liters of solution, not solvent?", back:"The solute occupies volume too. You dissolve the solute and then dilute up to the final mark." },
  { front:"Dilution equation", back:"M₁V₁ = M₂V₂. Both sides equal moles of solute, which does not change on dilution." },
  { front:"Do you need to convert mL to L in a dilution problem?", back:"No, as long as both volumes use the same unit — they cancel." },
  { front:"What is [Cl⁻] in 0.10 M CaCl₂?", back:"0.20 M. Each CaCl₂ releases two chloride ions." },
  { front:"How is molarity like density?", back:"Both are conversion factors. Density converts mass ↔ volume; molarity converts moles ↔ volume of solution." }
],
quiz:[
  { q:"What is the molarity of a solution containing 0.500 mol of solute in 250.0 mL of solution?", choices:["0.125 M","0.500 M","2.00 M","125 M"], a:2, why:"M = 0.500 mol / 0.2500 L = 2.00 M. Convert mL to L first." },
  { q:"If 50.0 mL of 2.00 M solution is diluted to 200.0 mL, the new concentration is", choices:["0.500 M","1.00 M","4.00 M","8.00 M"], a:0, why:"M₂ = M₁V₁/V₂ = (2.00)(50.0)/200.0 = 0.500 M. Diluting fourfold cuts concentration fourfold." },
  { q:"What is the concentration of [[NO3^-]] in 0.25 M [[Mg(NO3)2]]?", choices:["0.125 M","0.25 M","0.50 M","0.75 M"], a:2, why:"Each Mg(NO₃)₂ releases two nitrate ions, so [NO₃⁻] = 2 × 0.25 = 0.50 M." },
  { q:"To prepare 1.00 L of 1.00 M glucose you should", choices:[
    "dissolve 1 mol of glucose in 1.00 L of water",
    "dissolve 1 mol of glucose in some water, then add water up to a total volume of 1.00 L",
    "add 1.00 L of water to 1 mol of glucose",
    "dissolve 1 g of glucose in 1.00 L of water"
  ], a:1, why:"Molarity is per liter of SOLUTION. Adding 1.00 L of water to the solid would give a total volume greater than 1.00 L and a concentration below 1.00 M." },
  { q:"How many moles of solute are in 35.0 mL of 0.400 M solution?", choices:["0.0140 mol","0.114 mol","14.0 mol","0.400 mol"], a:0, why:"0.0350 L × 0.400 mol/L = 0.0140 mol." }
],
problems:[
  { q:"What is the **molarity** of a solution made by dissolving 15.0 g of [[NaOH]] (40.00 g/mol) in enough water to make 500.0 mL of solution?",
    answer:0.750, unit:"M", tol:0.02,
    hint:"Convert grams to moles, convert mL to L, then divide.",
    solution:[
      { do:"Grams to moles.", math:"15.0 / 40.00 = 0.375 mol" },
      { do:"Volume to liters.", math:"500.0 mL = 0.5000 L" },
      { do:"Divide.", math:"M = 0.375 / 0.5000 = 0.750 M" }
    ] },
  { q:"How many **grams** of [[KCl]] (74.55 g/mol) are needed to make 2.00 L of 0.300 M solution?",
    answer:44.7, unit:"g", tol:0.02,
    hint:"Volume × molarity gives moles; then convert to grams.",
    solution:[
      { do:"Find moles needed.", math:"2.00 L \\times 0.300 mol/L = 0.600 mol" },
      { do:"Convert to grams.", math:"0.600 \\times 74.55 = 44.7 g" }
    ] },
  { q:"What **volume** (in mL) of 12.0 M [[HCl]] is needed to make 250.0 mL of 0.500 M [[HCl]]?",
    answer:10.4, unit:"mL", tol:0.03,
    hint:"Use M₁V₁ = M₂V₂ and solve for V₁. Keep both volumes in mL.",
    solution:[
      { do:"Rearrange.", math:"V_1 = M_2V_2 / M_1" },
      { do:"Substitute.", math:"V_1 = (0.500)(250.0) / 12.0" },
      { do:"Compute.", math:"= 10.4 mL" }
    ] },
  { q:"What is the concentration of **sulfate ion** in a 0.150 M solution of [[Al2(SO4)3]]?",
    answer:0.450, unit:"M", tol:0.02,
    hint:"Write the dissociation equation and read the coefficient on sulfate.",
    solution:[
      { do:"Write the dissociation.", math:"Al_2(SO_4)_3 -> 2Al^{3+} + 3SO_4^{2-}" },
      { do:"Each formula unit gives 3 sulfate ions.", math:"3 \\times 0.150 = 0.450 M" }
    ] }
]
},

/* ---------------- 4.3 ---------------- */
{
id:"4.3", title:"Stoichiometry Calculations for Reactions in Solution",
objectives:["Use molarity in stoichiometry problems","Determine limiting reactants in solution","Calculate volumes needed for complete reaction"],
blocks:[
  { t:"p", x:"Solution stoichiometry is ordinary stoichiometry with one extra move: instead of using molar mass to reach moles, you use **molarity and volume**." },
  { t:"eq", hero:true, eq:"moles = M \\times V(L)",
    cap:"The entry point into the mole map when you are handed a solution instead of a solid." },
  { t:"steps", title:"Solution stoichiometry road", items:[
    { do:"**Volume × molarity → moles of A.**", why:"This replaces the grams ÷ molar mass step." },
    { do:"**Mole ratio → moles of B.**", why:"Same middle step as always, from the balanced equation." },
    { do:"**Moles of B → whatever is asked**: grams (× molar mass), or volume (÷ molarity).", why:"Exit wherever the question wants you." }
  ]},
  { t:"ex", label:"Volume needed for complete reaction", q:"What volume of 0.250 M [[NaOH]] is needed to completely react with 35.0 mL of 0.150 M [[H2SO4]]? ([[H2SO4]] + 2[[NaOH]] → [[Na2SO4]] + 2[[H2O]])",
    steps:[
      { do:"Find moles of the acid.", math:"0.0350 L \\times 0.150 M = 5.25\\times10^{-3} mol H_2SO_4" },
      { do:"Apply the mole ratio — sulfuric acid needs TWO hydroxides.", math:"5.25\\times10^{-3} \\times 2 = 1.05\\times10^{-2} mol NaOH" },
      { do:"Convert moles of base to a volume using its molarity.", math:"V = 1.05\\times10^{-2} / 0.250 = 0.0420 L" },
      { do:"Convert to mL.", math:"= 42.0 mL" }
    ], ans:"42.0 mL of 0.250 M NaOH" },
  { t:"warn", x:"The 2:1 ratio for [[H2SO4]] catches people constantly. Sulfuric acid is **diprotic** — it releases two H⁺ per molecule, so it consumes twice as much base as a monoprotic acid at the same concentration. Always start from the balanced equation, not from intuition." },
  { t:"ex", label:"Limiting reactant in solution", q:"Mixing 50.0 mL of 0.200 M [[AgNO3]] with 75.0 mL of 0.100 M [[NaCl]] produces [[AgCl]](s). What mass of precipitate forms? (AgCl = 143.32 g/mol)",
    steps:[
      { do:"Moles of each reactant.", math:"AgNO_3: 0.0500 \\times 0.200 = 0.0100 mol \\\\ NaCl: 0.0750 \\times 0.100 = 0.00750 mol" },
      { do:"The net ionic reaction is 1:1, so compare moles directly.", math:"Ag^+ + Cl^- -> AgCl(s)" },
      { do:"NaCl has fewer moles, so chloride is limiting.", math:"0.00750 mol AgCl forms" },
      { do:"Convert to grams.", math:"0.00750 \\times 143.32 = 1.07 g" }
    ], ans:"1.07 g AgCl" }
],
cards:[
  { front:"How do you get moles from a solution?", back:"moles = molarity × volume in liters." },
  { front:"How does solution stoichiometry differ from mass stoichiometry?", back:"Only the entry and exit steps. Instead of ÷ molar mass, you use × molarity (and volume). The mole ratio step is identical." },
  { front:"Why does H₂SO₄ need twice as much NaOH as HCl?", back:"H₂SO₄ is diprotic — it donates two H⁺ per molecule, so the balanced ratio is 1 acid : 2 base." },
  { front:"How do you find the volume of a solution from moles?", back:"V = moles ÷ molarity." }
],
quiz:[
  { q:"How many moles of solute are in 25.0 mL of 0.400 M solution?", choices:["0.0100 mol","0.100 mol","10.0 mol","0.0160 mol"], a:0, why:"0.0250 L × 0.400 M = 0.0100 mol." },
  { q:"What volume of 0.100 M [[NaOH]] neutralizes 20.0 mL of 0.100 M [[HCl]]?", choices:["10.0 mL","20.0 mL","40.0 mL","200 mL"], a:1, why:"HCl and NaOH react 1:1, and the concentrations are equal, so the volumes must be equal: 20.0 mL." },
  { q:"What volume of 0.100 M [[NaOH]] neutralizes 20.0 mL of 0.100 M [[H2SO4]]?", choices:["10.0 mL","20.0 mL","40.0 mL","80.0 mL"], a:2, why:"H₂SO₄ is diprotic, so the ratio is 1 acid : 2 base. You need twice the volume: 40.0 mL." },
  { q:"Mixing solutions containing 0.020 mol Ag⁺ and 0.015 mol Cl⁻ gives how many moles of AgCl(s)?", choices:["0.015 mol","0.020 mol","0.035 mol","0.005 mol"], a:0, why:"The reaction is 1:1, so the smaller amount limits. 0.015 mol Cl⁻ gives 0.015 mol AgCl, leaving 0.005 mol Ag⁺ in solution." }
],
problems:[
  { q:"What volume (in mL) of 0.150 M [[HCl]] is needed to react completely with 25.0 mL of 0.200 M [[Ba(OH)2]]? ([[Ba(OH)2]] + 2[[HCl]] → [[BaCl2]] + 2[[H2O]])",
    answer:66.7, unit:"mL", tol:0.02,
    hint:"Ba(OH)₂ provides two OH⁻, so the ratio is 1 base : 2 acid.",
    solution:[
      { do:"Moles of base.", math:"0.0250 \\times 0.200 = 5.00\\times10^{-3} mol" },
      { do:"Mole ratio 1:2.", math:"5.00\\times10^{-3} \\times 2 = 1.00\\times10^{-2} mol HCl" },
      { do:"Convert to volume.", math:"V = 1.00\\times10^{-2} / 0.150 = 0.0667 L = 66.7 mL" }
    ] },
  { q:"Mixing 40.0 mL of 0.250 M [[Pb(NO3)2]] with 60.0 mL of 0.300 M [[KI]] forms [[PbI2]] (461.0 g/mol). What **mass** of precipitate forms? ([[Pb^2+]] + 2[[I^-]] → [[PbI2]])",
    answer:4.15, unit:"g", tol:0.03,
    hint:"Find moles of each ion, then remember the 1:2 ratio when deciding which limits.",
    solution:[
      { do:"Moles of each reactant.", math:"Pb^{2+}: 0.0400 \\times 0.250 = 0.0100 \\\\ I^-: 0.0600 \\times 0.300 = 0.0180" },
      { do:"Convert each to moles of PbI₂.", math:"From Pb: 0.0100 \\\\ From I: 0.0180/2 = 0.00900" },
      { do:"Iodide gives less, so I⁻ is limiting.", math:"0.00900 mol PbI_2" },
      { do:"Convert to grams.", math:"0.00900 \\times 461.0 = 4.15 g" }
    ] }
]
},

/* ---------------- 4.4 ---------------- */
{
id:"4.4", title:"Chemical Analysis",
objectives:["Perform titration calculations","Determine an unknown concentration from titration data","Understand gravimetric analysis"],
blocks:[
  { t:"fig", v:"titrationSetup", cap:"A titration determines an unknown concentration by reacting it with a solution of known concentration until the reaction is exactly complete." },
  { t:"defs", items:[
    ["Titrant","The solution of **known** concentration, delivered from the burette."],
    ["Analyte","The solution of **unknown** concentration, in the flask."],
    ["Equivalence point","The exact point where stoichiometrically equal amounts have reacted. A theoretical point."],
    ["Endpoint","Where the indicator visibly changes color. A practical approximation of the equivalence point — a good indicator makes them nearly identical."],
    ["Standard solution","A solution whose concentration is known precisely."]
  ]},
  { t:"warn", x:"**Equivalence point** and **endpoint** are not synonyms, and exams test the difference. The equivalence point is defined by stoichiometry; the endpoint is what your eyes see. The gap between them is titration error." },

  { t:"h", x:"The titration calculation" },
  { t:"eq", hero:true, eq:"M_a V_a n_a = M_b V_b n_b",
    vars:[["M","molarity"],["V","volume"],["n","protons donated or accepted per formula unit"]],
    cap:"For an acid–base titration at the equivalence point. The **n** factors handle polyprotic acids and bases." },
  { t:"steps", title:"Any titration problem", items:[
    { do:"Write the **balanced equation** for the reaction.", why:"This gives you the mole ratio, which is where n comes from." },
    { do:"Compute moles of the **known** solution: M × V.", why:"That is the titrant, whose concentration you were given." },
    { do:"Apply the mole ratio to get moles of the **unknown**.", why:"The only place the balanced equation enters." },
    { do:"Divide by the unknown's volume to get its molarity — or by molar mass for a mass.", why:"Exit however the question asks." }
  ]},
  { t:"ex", label:"Standard titration", q:"It takes 27.4 mL of 0.100 M [[NaOH]] to reach the equivalence point with 25.0 mL of [[HCl]]. What is the concentration of the acid?",
    steps:[
      { do:"Balanced equation and ratio.", math:"HCl + NaOH -> NaCl + H_2O  (1:1)" },
      { do:"Moles of base delivered.", math:"0.0274 L \\times 0.100 M = 2.74\\times10^{-3} mol" },
      { do:"1:1 ratio, so the same moles of acid were present.", math:"2.74\\times10^{-3} mol HCl" },
      { do:"Divide by the acid's volume.", math:"M = 2.74\\times10^{-3} / 0.0250 = 0.110 M" }
    ], ans:"0.110 M HCl" },
  { t:"h", x:"Gravimetric analysis" },
  { t:"p", x:"Instead of measuring a volume, gravimetric analysis measures a **mass**. You precipitate the ion of interest quantitatively, filter it, dry it, and weigh it. From the mass of precipitate you work backward to the amount of the original ion." },
  { t:"ex", label:"Gravimetric analysis", q:"A solution containing chloride is treated with excess [[AgNO3]], producing 0.716 g of [[AgCl]] (143.32 g/mol). How many moles of chloride were present?",
    steps:[
      { do:"Convert the precipitate mass to moles.", math:"0.716 / 143.32 = 4.996\\times10^{-3} mol AgCl" },
      { do:"Each AgCl contains exactly one chloride.", math:"1:1 ratio" },
      { do:"So the original chloride amount equals the precipitate amount.", math:"= 5.00\\times10^{-3} mol Cl^-" }
    ], ans:"5.00 \\times 10^{-3} mol Cl^-" },
  { t:"tip", x:"Gravimetric problems use **excess** reagent on purpose — that guarantees every last bit of the target ion precipitates, so the mass you weigh accounts for all of it. When a problem says *excess*, that reagent is never limiting." }
],
cards:[
  { front:"Titrant vs analyte", back:"**Titrant** = known concentration, in the burette. **Analyte** = unknown, in the flask." },
  { front:"Equivalence point vs endpoint", back:"**Equivalence point**: stoichiometrically exact, theoretical. **Endpoint**: where the indicator changes color, what you observe. A good indicator makes them nearly coincide." },
  { front:"Titration equation with n factors", back:"MₐVₐnₐ = M_b V_b n_b, where n is protons donated or accepted per formula unit." },
  { front:"Four steps of a titration calculation", back:"1) Balanced equation. 2) Moles of the known (M × V). 3) Mole ratio to the unknown. 4) Divide by volume for molarity." },
  { front:"What is gravimetric analysis?", back:"Precipitating an ion quantitatively, then filtering, drying, and weighing the solid to determine how much was originally present." },
  { front:"Why is excess reagent used in gravimetric analysis?", back:"To ensure every bit of the target ion precipitates, so the measured mass accounts for all of it." }
],
quiz:[
  { q:"If 32.0 mL of 0.150 M [[NaOH]] neutralizes 25.0 mL of [[HNO3]], the acid concentration is", choices:["0.117 M","0.192 M","0.240 M","0.480 M"], a:1, why:"Moles NaOH = 0.0320 × 0.150 = 4.80×10⁻³. The 1:1 ratio gives the same moles of acid. M = 4.80×10⁻³ / 0.0250 = 0.192 M." },
  { q:"The endpoint of a titration is", choices:[
    "the exact point where stoichiometric amounts have reacted",
    "the point where the indicator changes color",
    "when the burette is empty",
    "the point of maximum pH"
  ], a:1, why:"The endpoint is the observed color change. The equivalence point is the theoretical stoichiometric point." },
  { q:"A titration requires exactly twice as many moles of NaOH as of the acid. The acid is most likely", choices:["monoprotic","diprotic","a strong base","a nonelectrolyte"], a:1, why:"A 2:1 base-to-acid ratio means each acid molecule donates two protons — it is diprotic, like H₂SO₄." },
  { q:"In a gravimetric analysis, 1.435 g of AgCl (143.32 g/mol) is collected. Moles of Cl⁻ originally present were", choices:["0.0100 mol","0.0200 mol","0.100 mol","1.435 mol"], a:0, why:"1.435 / 143.32 = 0.01001 mol AgCl. The 1:1 ratio means 0.0100 mol Cl⁻." }
],
problems:[
  { q:"It takes 18.6 mL of 0.200 M [[NaOH]] to titrate 20.0 mL of [[H2SO4]] to the equivalence point. What is the **molarity of the acid**?",
    answer:0.0930, unit:"M", tol:0.03,
    hint:"H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O. The ratio is 2 base : 1 acid.",
    solution:[
      { do:"Moles of NaOH.", math:"0.0186 \\times 0.200 = 3.72\\times10^{-3} mol" },
      { do:"Divide by 2 for the acid (2:1 ratio).", math:"3.72\\times10^{-3} / 2 = 1.86\\times10^{-3} mol H_2SO_4" },
      { do:"Divide by the acid volume.", math:"1.86\\times10^{-3} / 0.0200 = 0.0930 M" }
    ] },
  { q:"A 0.500 g sample containing chloride is dissolved and treated with excess [[AgNO3]], yielding 0.860 g of [[AgCl]] (143.32 g/mol). What is the **mass percent of Cl** (35.45 g/mol) in the sample?",
    answer:42.6, unit:"%", tol:0.03,
    hint:"Moles of AgCl equals moles of Cl. Convert to grams of Cl, then divide by the sample mass.",
    solution:[
      { do:"Moles of AgCl.", math:"0.860 / 143.32 = 6.001\\times10^{-3} mol" },
      { do:"1:1 ratio gives moles of chloride.", math:"6.001\\times10^{-3} mol Cl" },
      { do:"Convert to grams.", math:"6.001\\times10^{-3} \\times 35.45 = 0.2127 g" },
      { do:"Mass percent of the original sample.", math:"(0.2127 / 0.500) \\times 100 = 42.6 \\%" }
    ] }
]
}

]});
