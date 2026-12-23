/* Chapter 17 — Chemical Thermodynamics */
CT.chapter({
id: 17, course: 2,
title: "Chemical Thermodynamics",
blurb: "Why reactions happen at all. Enthalpy alone does not answer it — you need entropy too, and Gibbs free energy is how you combine them.",
sections: [

/* ---------------- 17.1 ---------------- */
{
id:"17.1", title:"Work and Heat",
objectives:["Define energy, heat, and work","Calculate pressure-volume work","Apply sign conventions"],
blocks:[
  { t:"defs", items:[
    ["Energy","The capacity to do work or transfer heat."],
    ["Heat (q)","Energy transferred because of a temperature difference."],
    ["Work (w)","Energy transferred by a force acting through a distance. In chemistry this is usually a gas expanding or being compressed."]
  ]},
  { t:"eq", hero:true, eq:"w = -P \\Delta V",
    vars:[["P","external pressure"],["\\Delta V","V_final − V_initial"]],
    cap:"**Pressure-volume work** at constant external pressure. The minus sign is doing real work here." },
  { t:"idea", title:"Why the minus sign", x:"When a gas **expands** (ΔV > 0), it pushes against the surroundings and **loses** energy, so w must be negative. When it is **compressed** (ΔV < 0), the surroundings do work on it and it gains energy, so w is positive. The minus sign encodes the system's point of view, exactly as it did for q in Chapter 5." },
  { t:"table", cap:"Sign conventions — all from the system's perspective", center:true,
    head:["Quantity","Positive means","Negative means"], rows:[
    ["**q**","heat flows INTO the system (endothermic)","heat flows OUT (exothermic)"],
    ["**w**","work done ON the system (compression)","work done BY the system (expansion)"]
  ]},
  { t:"warn", x:"Units matter here. If P is in atm and V in liters, w comes out in **L·atm**. Convert with **1 L·atm = 101.3 J**. Forgetting this conversion is the most common numerical error in this section." },
  { t:"ex", label:"Calculating PV work", q:"A gas expands from 2.00 L to 5.00 L against a constant external pressure of 1.50 atm. Calculate the work in joules.",
    steps:[
      { do:"Find ΔV.", math:"\\Delta V = 5.00 - 2.00 = 3.00 L" },
      { do:"Apply w = −PΔV.", math:"w = -(1.50)(3.00) = -4.50 L\\cdot atm" },
      { do:"Convert to joules.", math:"-4.50 \\times 101.3 = -456 J" },
      { do:"Negative because the gas did work on the surroundings.", why:"It expanded, so it lost energy." }
    ], ans:"w = -456 J" },
  { t:"p", x:"A special case worth noting: if a gas expands into a **vacuum**, the external pressure is zero, so **w = 0**. No work is done because there is nothing to push against, no matter how much the volume changes." },
  { t:"p", x:"Another special case: a reaction in a **rigid sealed container** has ΔV = 0, so **w = 0**. All energy change appears as heat. This is exactly the condition inside a bomb calorimeter, which is why it measures ΔE rather than ΔH." }
],
cards:[
  { front:"Formula for pressure-volume work", back:"w = −PΔV, where ΔV = V_final − V_initial and P is the external pressure." },
  { front:"Why does w have a negative sign?", back:"Expansion (ΔV > 0) means the system pushes on the surroundings and loses energy, so w must be negative." },
  { front:"Sign conventions for q and w", back:"**q positive**: heat into the system. **w positive**: work done ON the system (compression). Both from the system's viewpoint." },
  { front:"Conversion between L·atm and joules", back:"1 L·atm = 101.3 J." },
  { front:"What is w for expansion into a vacuum?", back:"Zero. With no external pressure there is nothing to push against, so no work is done." },
  { front:"What is w in a rigid container?", back:"Zero, because ΔV = 0. All energy change appears as heat — the condition in a bomb calorimeter." }
],
quiz:[
  { q:"A gas is compressed. The work done on the system is", choices:["negative","positive","zero","undefined"], a:1, why:"Compression means ΔV is negative, so w = −PΔV is positive. The surroundings did work on the gas, adding energy." },
  { q:"A gas expands against a constant pressure of 2.0 atm from 1.0 L to 4.0 L. The work is", choices:["+6.0 L·atm","−6.0 L·atm","+3.0 L·atm","−8.0 L·atm"], a:1, why:"w = −(2.0)(4.0 − 1.0) = −6.0 L·atm. Negative because the gas expanded." },
  { q:"A gas expands into a vacuum. The work done is", choices:["large and negative","large and positive","zero","cannot be determined"], a:2, why:"External pressure is zero, so w = −(0)(ΔV) = 0 regardless of the volume change." },
  { q:"For a reaction in a **rigid** sealed vessel", choices:["w = 0","q = 0","ΔV is large","P is constant"], a:0, why:"Rigid means constant volume, so ΔV = 0 and no PV work is possible." },
  { q:"Which is the correct conversion?", choices:["1 L·atm = 8.314 J","1 L·atm = 101.3 J","1 L·atm = 1000 J","1 L·atm = 4.184 J"], a:1, why:"1 L·atm = 101.3 J. This conversion is needed whenever work is calculated in L·atm." }
],
problems:[
  { q:"A gas is compressed from 8.00 L to 3.00 L at a constant external pressure of 2.00 atm. Calculate **w** in joules.",
    answer:1013, unit:"J", tol:0.02,
    hint:"ΔV is negative here, so w will be positive. Convert L·atm to J.",
    solution:[
      { do:"Find ΔV.", math:"3.00 - 8.00 = -5.00 L" },
      { do:"Apply the formula.", math:"w = -(2.00)(-5.00) = +10.0 L\\cdot atm" },
      { do:"Convert.", math:"10.0 \\times 101.3 = 1013 J" },
      { do:"Positive because work was done ON the gas.", why:"Compression adds energy to the system." }
    ] }
]
},

/* ---------------- 17.2 ---------------- */
{
id:"17.2", title:"The First Law of Thermodynamics",
objectives:["State the first law","Relate ΔE, q, and w","Distinguish ΔE from ΔH","Identify state functions"],
blocks:[
  { t:"eq", hero:true, eq:"\\Delta E = q + w",
    cap:"The **first law**: the internal energy of a system changes only by heat transferred or work done." },
  { t:"idea", title:"What the first law really says", x:"**Energy is conserved.** You cannot create or destroy it — you can only move it between the system and surroundings, as heat or as work. The universe's total energy is constant. Everything in this section is bookkeeping around that one statement." },
  { t:"defs", items:[
    ["Internal energy (E)","The total energy of a system — all kinetic and potential energy of its particles. Absolute E cannot be measured, only ΔE."],
    ["State function","A property depending only on the current state, not the path taken. E, H, S, G, T, P, and V are all state functions."],
    ["Path function","A quantity depending on how the change occurred. **q and w are path functions** — they are not state functions."]
  ]},
  { t:"warn", title:"A subtle point that gets tested", x:"**q and w individually depend on the path, but their sum ΔE does not.** You can get from state A to state B by many routes, transferring different amounts of heat and work each time — but q + w always comes out the same. That is what makes E a state function while q and w are not." },
  { t:"h", x:"ΔE versus ΔH" },
  { t:"table", cap:"Two different conditions", center:true, head:["","Condition","Equals"], rows:[
    ["**ΔE**","constant **volume** (w = 0)","q_v — heat at constant volume"],
    ["**ΔH**","constant **pressure**","q_p — heat at constant pressure"]
  ]},
  { t:"eq", eq:"\\Delta H = \\Delta E + P\\Delta V   or equivalently  \\Delta H = \\Delta E + \\Delta n_{gas}RT",
    cap:"The two differ by the PV work done. For reactions with no gas change, ΔH ≈ ΔE." },
  { t:"p", x:"In practice the two are close for most reactions. They diverge meaningfully only when the number of **moles of gas** changes significantly, since gases are what produce large volume changes." },
  { t:"ex", label:"Applying the first law", q:"A system absorbs 450 J of heat and does 200 J of work on its surroundings. Find ΔE.",
    steps:[
      { do:"Assign the sign to q. Heat absorbed means energy in.", math:"q = +450 J" },
      { do:"Assign the sign to w. Work done BY the system means energy out.", math:"w = -200 J" },
      { do:"Apply the first law.", math:"\\Delta E = 450 + (-200)" },
      { do:"Compute.", math:"= +250 J" },
      { do:"The system gained 250 J overall.", why:"It took in more than it gave out." }
    ], ans:"\\Delta E = +250 J" },
  { t:"ex", label:"ΔH from ΔE", q:"For 2[[NO2]](g) → [[N2O4]](g) at 25 °C, ΔE = −54.7 kJ. Find ΔH.",
    steps:[
      { do:"Count gas moles: 1 − 2.", math:"\\Delta n = -1" },
      { do:"Apply ΔH = ΔE + ΔnRT, with R in kJ.", math:"\\Delta H = -54.7 + (-1)(0.008314)(298)" },
      { do:"Compute.", math:"= -54.7 - 2.48 = -57.2 kJ" }
    ], ans:"\\Delta H = -57.2 kJ" },
  { t:"ex", label:"Bomb calorimeter", q:"3.125 g of [[NH4NO3]] (80.04 g/mol) decomposes in a bomb calorimeter (C = 4.116 kJ/°C); T rises 24.15 → 25.35 °C. Find ΔE per mole.",
    steps:[
      { do:"Heat absorbed by the calorimeter.", math:"q_{cal} = (4.116)(1.20) = 4.94 kJ" },
      { do:"The reaction released that heat, so q_rxn is negative. At constant V, ΔE = q.", math:"\\Delta E = -4.94 kJ" },
      { do:"Moles of sample.", math:"3.125/80.04 = 0.03904 mol" },
      { do:"Per mole.", math:"-4.94/0.03904 = -126.5 kJ/mol" }
    ], ans:"\\Delta E = -126.5 kJ/mol" },
  { t:"p", x:"You have already used state functions extensively. **Hess's law** in Chapter 5 works precisely because enthalpy is a state function — the path does not matter, so you can build any convenient route. The same logic will apply to entropy and free energy in the sections ahead." }
],
cards:[
  { front:"State the first law of thermodynamics", back:"ΔE = q + w. Energy is conserved — it can only be transferred as heat or work." },
  { front:"What is internal energy E?", back:"The total kinetic and potential energy of a system's particles. Only ΔE can be measured, never absolute E." },
  { front:"State function vs path function", back:"**State function**: depends only on current state (E, H, S, G, T, P, V). **Path function**: depends on how you got there (q and w)." },
  { front:"Are q and w state functions?", back:"No — both depend on the path. But their SUM, ΔE, is a state function." },
  { front:"When does ΔE equal q?", back:"At constant volume, where w = 0. This is q_v, measured by a bomb calorimeter." },
  { front:"When does ΔH equal q?", back:"At constant pressure. This is q_p, measured by a coffee-cup calorimeter." },
  { front:"Relationship between ΔH and ΔE", back:"ΔH = ΔE + PΔV = ΔE + Δn_gas·RT. They differ only by PV work, so they are close unless gas moles change." },
  { front:"Why does Hess's law work?", back:"Because enthalpy is a state function — the path taken does not affect ΔH." }
],
quiz:[
  { q:"A system releases 300 J of heat and has 150 J of work done on it. ΔE equals", choices:["+450 J","−450 J","−150 J","+150 J"], a:2, why:"q = −300 (released), w = +150 (done on the system). ΔE = −300 + 150 = −150 J." },
  { q:"Which is NOT a state function?", choices:["enthalpy","internal energy","heat","entropy"], a:2, why:"Heat depends on the path taken between two states. Enthalpy, internal energy, and entropy are all state functions." },
  { q:"The first law of thermodynamics is a statement of", choices:[
    "entropy increase",
    "energy conservation",
    "spontaneity",
    "the direction of heat flow"
  ], a:1, why:"ΔE = q + w says energy is neither created nor destroyed, only transferred." },
  { q:"At constant volume, ΔE equals", choices:["q","w","q + w only","zero"], a:0, why:"No volume change means w = 0, so ΔE = q. This is what a bomb calorimeter measures." },
  { q:"ΔH and ΔE differ most for reactions where", choices:[
    "temperature is constant",
    "the number of moles of gas changes significantly",
    "only liquids are involved",
    "the reaction is exothermic"
  ], a:1, why:"ΔH = ΔE + Δn_gas·RT, so the gap depends on the change in gas moles." },
  { q:"Which reaction does work ON the surroundings (system expands)?", choices:["H₂(g) + Cl₂(g) → 2HCl(g)","2N₂(g) + O₂(g) → 2N₂O(g)","NH₄NO₃(s) → N₂O(g) + 2H₂O(g)","AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq)"], a:2, why:"Gas moles increase from 0 to 3, so the system expands and w < 0. Option 1 has Δn = 0, option 2 has Δn < 0, and option 4 has no gas." }
],
problems:[
  { q:"A system absorbs 850 J of heat while doing 320 J of work on the surroundings. What is **ΔE** in joules?",
    answer:530, unit:"J", tol:0.02,
    hint:"Heat absorbed is positive; work done BY the system is negative.",
    solution:[
      { do:"Assign signs.", math:"q = +850 J,  w = -320 J" },
      { do:"Apply the first law.", math:"\\Delta E = 850 - 320 = +530 J" }
    ] },
  { q:"Calculate **ΔH** (kJ) at 25 °C for 2[[NO2]](g) → [[N2O4]](g) with ΔE = −54.7 kJ. Use R = 8.314 J/mol·K.",
    answer:-57.2, unit:"kJ", tol:0.02,
    hint:"ΔH = ΔE + ΔnRT. Δn = −1. Convert RT to kJ.",
    solution:[
      { do:"Δn = 1 − 2 = −1.", math:"\\Delta n = -1" },
      { do:"Apply the equation.", math:"\\Delta H = -54.7 + (-1)(0.008314)(298.15) = -57.2 kJ" }
    ] }
]
},

/* ---------------- 17.3 ---------------- */
{
id:"17.3", title:"Entropy and Spontaneity",
objectives:["Define entropy","State the second and third laws","Predict the sign of ΔS","Calculate ΔS° from standard entropies"],
blocks:[
  { t:"defs", items:[
    ["Entropy (S)","A measure of the number of ways energy and matter can be arranged in a system. Often described loosely as disorder, but *number of accessible arrangements* is the more accurate idea."],
    ["Spontaneous process","One that occurs without continuous outside intervention. Says nothing about speed."]
  ]},
  { t:"warn", x:"**Spontaneous does not mean fast.** Diamond converting to graphite is spontaneous and takes geological time. Spontaneity is thermodynamics; speed is kinetics. This distinction is tested repeatedly." },
  { t:"eq", hero:true, eq:"\\Delta S_{universe} = \\Delta S_{system} + \\Delta S_{surroundings} > 0",
    cap:"**The second law.** For any spontaneous process, the entropy of the *universe* increases." },
  { t:"idea", title:"Why the system's entropy can decrease", x:"Water freezing has ΔS_system < 0 — the solid is more ordered. It happens anyway below 0 °C because freezing releases heat to the surroundings, and that heat increases **their** entropy by more than the system's decreased. The *total* still rises. Only the universe's entropy must increase." },
  { t:"eq", eq:"S = 0  for a perfect crystal at 0 K",
    cap:"**The third law.** This gives entropy an absolute zero point, which is why S° values are absolute rather than relative like ΔHf°." },
  { t:"fig", v:"entropyStates", cap:"Entropy increases with freedom of arrangement: solid < liquid < gas, with the gas step by far the largest." },
  { t:"steps", title:"Predicting the sign of ΔS", items:[
    { do:"**Phase change toward gas** → ΔS positive, and this dominates everything else.", math:"solid -> liquid -> gas" },
    { do:"**More moles of gas produced** → ΔS positive.", why:"Count gas moles on each side; this is the most reliable single indicator." },
    { do:"**Dissolving a solid** → usually ΔS positive.", why:"Ordered lattice becomes dispersed ions." },
    { do:"**Increasing temperature** → ΔS positive.", why:"More energy levels become accessible." },
    { do:"**More complex molecules** → higher S.", why:"More atoms means more vibrational modes." }
  ]},
  { t:"tip", title:"The one check that resolves most questions", x:"**Count moles of gas on each side.** If gas moles increase, ΔS is positive. If they decrease, ΔS is negative. If gas moles are unchanged, look at phase changes and complexity. This single check answers the large majority of sign-prediction questions." },
  { t:"eq", hero:true, eq:"\\Delta S^\\circ_{rxn} = \\Sigma n S^\\circ(products) - \\Sigma n S^\\circ(reactants)",
    cap:"Products minus reactants, same structure as the enthalpy calculation. Units are J/mol·K — note **joules**, not kilojoules." },
  { t:"warn", title:"The unit mismatch that ruins answers", x:"**ΔH is tabulated in kJ/mol but S° is in J/mol·K.** When you combine them in ΔG = ΔH − TΔS you must convert one of them. Forgetting this makes your TΔS term 1000 times too large and gives a nonsensical answer. Convert S to kJ, or convert ΔH to J — just be consistent." },
  { t:"ex", label:"Calculating ΔS°", q:"Calculate ΔS° for [[N2]](g) + 3[[H2]](g) → 2[[NH3]](g). S°: N₂ = 191.6, H₂ = 130.7, NH₃ = 192.8 J/mol·K.",
    steps:[
      { do:"Sum the products, weighted by coefficients.", math:"2(192.8) = 385.6" },
      { do:"Sum the reactants.", math:"191.6 + 3(130.7) = 191.6 + 392.1 = 583.7" },
      { do:"Products minus reactants.", math:"385.6 - 583.7 = -198.1 J/mol\\cdot K" },
      { do:"Check the sign against intuition: 4 moles of gas become 2.", why:"Fewer gas molecules means less entropy — negative ΔS is exactly what you would predict." }
    ], ans:"\\Delta S^\\circ = -198.1 J/mol\\cdot K" },
  { t:"eq", hero:true, eq:"\\Delta S_{surr} = -\\Delta H_{sys}/T",
    cap:"Heat released by the system (ΔH < 0) raises the surroundings' entropy. T in kelvin; ΔH in **joules** to match S." },
  { t:"ex", label:"ΔS of the universe", q:"A reaction has ΔH = −92.0 kJ and ΔS_sys = −199 J/K at 298 K. Is it spontaneous by the second law?",
    steps:[
      { do:"Surroundings, ΔH in J.", math:"\\Delta S_{surr} = -(-92{,}000)/298 = +309 J/K" },
      { do:"Add the system.", math:"\\Delta S_{univ} = -199 + 309 = +110 J/K" },
      { do:"Positive, so spontaneous.", why:"Matches ΔG = −32.7 kJ (ΔG = −TΔS_univ)." }
    ], ans:"\\Delta S_{univ} = +110 J/K, spontaneous" },
  { t:"warn", x:"Unlike ΔHf°, **elements do not have S° = 0**. Every substance above 0 K has positive absolute entropy. Nitrogen gas has S° = 191.6 J/mol·K even though its ΔHf° is zero. Do not carry the Chapter 5 habit over." }
],
cards:[
  { front:"Define **entropy**", back:"A measure of the number of ways energy and matter can be arranged. Loosely, disorder — but 'accessible arrangements' is more accurate." },
  { front:"State the second law of thermodynamics", back:"ΔS_universe = ΔS_system + ΔS_surroundings > 0 for any spontaneous process." },
  { front:"Can a system's entropy decrease spontaneously?", back:"Yes, if the surroundings gain more entropy than the system loses. Only the UNIVERSE's total must increase — water freezing is the standard example." },
  { front:"State the third law", back:"The entropy of a perfect crystal at 0 K is zero. This gives entropy an absolute scale." },
  { front:"Entropy order of the three states", back:"solid < liquid < gas, with the liquid-to-gas step by far the largest." },
  { front:"Most reliable way to predict the sign of ΔS", back:"Count moles of gas on each side. More gas moles means positive ΔS." },
  { front:"Formula for ΔS°rxn", back:"ΔS° = Σn·S°(products) − Σn·S°(reactants), in J/mol·K." },
  { front:"Do elements have S° = 0?", back:"No — unlike ΔHf°. Every substance above 0 K has positive absolute entropy. N₂ has S° = 191.6 J/mol·K." },
  { front:"The critical unit trap in thermodynamics", back:"ΔH is in kJ/mol but S° is in J/mol·K. Convert one before combining them in ΔG = ΔH − TΔS." },
  { front:"Does spontaneous mean fast?", back:"No. Diamond to graphite is spontaneous but takes geological time. Spontaneity is thermodynamics; speed is kinetics." }
],
quiz:[
  { q:"Which process has a **positive** ΔS?", choices:[
    "H₂O(g) → H₂O(l)",
    "2NO₂(g) → N₂O₄(g)",
    "CaCO₃(s) → CaO(s) + CO₂(g)",
    "N₂(g) + 3H₂(g) → 2NH₃(g)"
  ], a:2, why:"A solid produces a gas, increasing gas moles from 0 to 1. The other three all decrease disorder or gas moles." },
  { q:"The second law states that for a spontaneous process", choices:[
    "ΔS_system > 0 always",
    "ΔS_universe > 0",
    "ΔH < 0",
    "ΔS_surroundings = 0"
  ], a:1, why:"The system's entropy may decrease as long as the surroundings gain more, so the total rises." },
  { q:"Which substance has the **highest** standard entropy?", choices:["H₂O(s)","H₂O(l)","H₂O(g)","all equal"], a:2, why:"Gases have far more accessible arrangements than liquids or solids." },
  { q:"The standard entropy of [[O2]](g) is", choices:["zero, because it is an element","205.2 J/mol·K","negative","undefined"], a:1, why:"Unlike ΔHf°, elements have nonzero absolute entropy. Only a perfect crystal at 0 K has S = 0." },
  { q:"Water freezing at −10 °C is spontaneous even though ΔS_system is negative because", choices:[
    "the second law does not apply",
    "the heat released increases the entropy of the surroundings by more",
    "ΔS_system is actually positive",
    "freezing is endothermic"
  ], a:1, why:"The released heat of fusion raises the surroundings' entropy enough to make ΔS_universe positive." },
  { q:"A reaction has ΔH = −50.0 kJ at 300. K. ΔS_surroundings is", choices:["−167 J/K","+167 J/K","+50.0 J/K","−50.0 J/K"], a:1, why:"ΔS_surr = −ΔH/T = 50,000/300 = +167 J/K." },
  { q:"Which change would you expect to have ΔS closest to zero?", choices:[
    "H₂(g) + Cl₂(g) → 2HCl(g)",
    "ice melting",
    "salt dissolving",
    "a gas expanding"
  ], a:0, why:"Two moles of gas become two moles of gas, with no phase change — so entropy barely shifts." }
],
problems:[
  { q:"Calculate ΔS° (J/mol·K) for 2[[H2]](g) + [[O2]](g) → 2[[H2O]](l). S°: H₂ = 130.7, O₂ = 205.2, H₂O(l) = 69.9 J/mol·K.",
    answer:-326.8, unit:"J/mol·K", tol:0.02,
    hint:"Products minus reactants, weighted by coefficients.",
    solution:[
      { do:"Sum the products.", math:"2(69.9) = 139.8" },
      { do:"Sum the reactants.", math:"2(130.7) + 205.2 = 261.4 + 205.2 = 466.6" },
      { do:"Subtract.", math:"139.8 - 466.6 = -326.8 J/mol\\cdot K" },
      { do:"Strongly negative — three moles of gas become a liquid.", why:"Exactly what the gas-mole check predicts." }
    ] },
  { q:"A reaction has ΔH = −92.0 kJ and ΔS_sys = −199 J/K at 298 K. Calculate **ΔS_univ** (J/K).",
    answer:110, unit:"J/K", tol:0.03,
    hint:"ΔS_surr = −ΔH/T, with ΔH in joules.",
    solution:[
      { do:"Surroundings.", math:"92{,}000/298 = +308.7 J/K" },
      { do:"Sum.", math:"-199 + 308.7 = +110 J/K" }
    ] },
  { q:"For [[CaCO3]](s) → [[CaO]](s) + [[CO2]](g), is ΔS positive or negative? Answer **positive** or **negative**.",
    answer:["positive"], kind:"text",
    hint:"Count moles of gas on each side.",
    solution:"Zero moles of gas on the left, one on the right. Producing a gas from a solid greatly increases the number of accessible arrangements, so ΔS is strongly positive (about +160 J/mol·K)." }
]
},

/* ---------------- 17.4 ---------------- */
{
id:"17.4", title:"Gibbs Free Energy",
objectives:["Define Gibbs free energy","Use ΔG to predict spontaneity","Analyze the four sign combinations","Calculate crossover temperature"],
blocks:[
  { t:"eq", hero:true, eq:"\\Delta G = \\Delta H - T\\Delta S",
    vars:[["\\Delta G","Gibbs free energy change"],["T","temperature in **kelvin**"]],
    cap:"The single criterion for spontaneity at constant temperature and pressure." },
  { t:"idea", title:"What ΔG accomplishes", x:"The second law requires you to evaluate the entropy of the **entire universe** — which is impractical. Gibbs free energy repackages that requirement into quantities you can measure for the **system alone**. A negative ΔG for the system is mathematically equivalent to a positive ΔS for the universe. That is why ΔG is the criterion chemists actually use." },
  { t:"table", cap:"Interpreting ΔG", center:true, head:["ΔG","Meaning"], rows:[
    ["**negative**","**spontaneous** in the forward direction"],
    ["**zero**","**at equilibrium** — no net change"],
    ["**positive**","nonspontaneous forward; the **reverse** is spontaneous"]
  ]},
  { t:"fig", v:"gibbsSigns", cap:"The four sign combinations. Two are decided outright; two depend on temperature." },
  { t:"steps", title:"The four cases", items:[
    { do:"**ΔH negative, ΔS positive** → ΔG always negative. **Spontaneous at all temperatures.**", why:"Both terms help. Nothing can make this unfavorable." },
    { do:"**ΔH positive, ΔS negative** → ΔG always positive. **Never spontaneous.**", why:"Both terms hurt at every temperature." },
    { do:"**ΔH negative, ΔS negative** → **spontaneous at LOW temperature.**", why:"Enthalpy favors it; a small T keeps the unfavorable −TΔS term small. Freezing is the example." },
    { do:"**ΔH positive, ΔS positive** → **spontaneous at HIGH temperature.**", why:"Entropy favors it; a large T makes −TΔS large and negative enough to win. Melting is the example." }
  ]},
  { t:"fig", v:"gibbsVsT", cap:"ΔG versus temperature is a straight line with slope −ΔS and intercept ΔH. The two temperature-dependent cases cross zero." },
  { t:"eq", hero:true, eq:"T_{crossover} = \\Delta H / \\Delta S",
    cap:"Set ΔG = 0 and solve. This is the temperature at which spontaneity flips." },
  { t:"warn", x:"**Watch your units.** ΔH is in kJ/mol and ΔS in J/mol·K. Convert before dividing, or your crossover temperature will be off by a factor of 1000. A T of 0.373 K should tell you immediately that you skipped the conversion." },
  { t:"ex", label:"Crossover temperature", q:"For [[CaCO3]](s) → [[CaO]](s) + [[CO2]](g), ΔH° = +178.3 kJ/mol and ΔS° = +160.6 J/mol·K. Above what temperature is this spontaneous?",
    steps:[
      { do:"Identify the case: ΔH positive and ΔS positive.", why:"Spontaneous only at high temperature." },
      { do:"Set ΔG = 0 and solve for T.", math:"T = \\Delta H/\\Delta S" },
      { do:"**Convert units** — put ΔH into J/mol.", math:"178{,}300 J/mol" },
      { do:"Divide.", math:"T = 178{,}300/160.6 = 1110 K" },
      { do:"So limestone decomposes above about 1110 K (837 °C).", why:"Which matches real industrial lime kilns, run around 900 to 1000 °C." }
    ], ans:"T > 1110 K (about 837 degC)" },
  { t:"ex", label:"ΔG° at a different temperature", q:"N₂ + 3H₂ → 2NH₃: ΔH° = −92 kJ, ΔS° = −201 J/K. Find ΔG° at 1000 K and the temperature where ΔG° = 0.",
    steps:[
      { do:"Convert ΔS to kJ.", math:"-0.201 kJ/K" },
      { do:"ΔG° at 1000 K.", math:"-92 - (1000)(-0.201) = +109 kJ" },
      { do:"Nonspontaneous at 1000 K (ΔH<0, ΔS<0: favored only at LOW T). Crossover:", math:"T = -92{,}000/-201 = 458 K" }
    ], ans:"\\Delta G^\\circ = +109 kJ; crossover 458 K" },
  { t:"eq", eq:"\\Delta G^\\circ = \\Sigma n \\Delta G_f^\\circ(products) - \\Sigma n \\Delta G_f^\\circ(reactants)",
    cap:"An alternative route using tabulated free energies of formation. As with ΔHf°, elements in their standard states have ΔGf° = 0." },
  { t:"tip", title:"Two routes to ΔG°", x:"You can compute **ΔG° = ΔH° − TΔS°** from enthalpy and entropy data, or **directly from ΔGf° values** if they are tabulated. The first route works at any temperature; the second is only valid at 298 K, since ΔGf° values are tabulated for that temperature. Choose based on what data you are given and what temperature is asked about." }
],
cards:[
  { front:"The Gibbs free energy equation", back:"ΔG = ΔH − TΔS, with T in kelvin." },
  { front:"What do negative, zero, and positive ΔG mean?", back:"**Negative**: spontaneous forward. **Zero**: at equilibrium. **Positive**: nonspontaneous forward, reverse is spontaneous." },
  { front:"Why use ΔG instead of the second law directly?", back:"The second law needs the entropy of the whole universe. ΔG repackages that into system-only quantities you can actually measure." },
  { front:"ΔH negative, ΔS positive — when is it spontaneous?", back:"At ALL temperatures. Both terms favor the reaction." },
  { front:"ΔH positive, ΔS negative — when is it spontaneous?", back:"NEVER. Both terms oppose the reaction at every temperature." },
  { front:"ΔH negative, ΔS negative — when is it spontaneous?", back:"At LOW temperature, where the unfavorable −TΔS term stays small. Freezing is the example." },
  { front:"ΔH positive, ΔS positive — when is it spontaneous?", back:"At HIGH temperature, where −TΔS becomes large and negative. Melting is the example." },
  { front:"Crossover temperature formula", back:"T = ΔH/ΔS, found by setting ΔG = 0. Convert units first — ΔH in kJ, ΔS in J." },
  { front:"Two ways to calculate ΔG°", back:"ΔG° = ΔH° − TΔS° (works at any T), or Σn·ΔGf°(products) − Σn·ΔGf°(reactants) (valid at 298 K only)." }
],
quiz:[
  { q:"A reaction is spontaneous when", choices:["ΔH < 0","ΔS > 0","ΔG < 0","ΔG > 0"], a:2, why:"ΔG is the single criterion. Negative ΔH or positive ΔS each help but neither alone guarantees spontaneity." },
  { q:"A reaction with ΔH > 0 and ΔS > 0 is spontaneous", choices:["at all temperatures","at no temperature","at high temperature","at low temperature"], a:2, why:"A large T makes −TΔS sufficiently negative to overcome the positive ΔH." },
  { q:"A reaction with ΔH < 0 and ΔS < 0 is spontaneous", choices:["at all temperatures","at no temperature","at high temperature","at low temperature"], a:3, why:"Enthalpy favors it, so a small T keeps the unfavorable entropy term from dominating." },
  { q:"When ΔG = 0, the system is", choices:["spontaneous","nonspontaneous","at equilibrium","at absolute zero"], a:2, why:"No driving force in either direction means the system is at equilibrium." },
  { q:"The crossover temperature is calculated as", choices:["ΔS/ΔH","ΔH/ΔS","ΔH × ΔS","ΔH − ΔS"], a:1, why:"Setting ΔG = ΔH − TΔS = 0 gives T = ΔH/ΔS." },
  { q:"For ΔH° = −175.9 kJ and ΔS° = −284.6 J/K, the reaction is spontaneous", choices:["above 618 K","below 618 K","at all T","at no T"], a:1, why:"Both negative: spontaneous at low T. T = −175,900/−284.6 = 618 K (345 °C); below that ΔG < 0." },
  { q:"Melting ice at 25 °C has ΔH > 0 and ΔS > 0. It is spontaneous because", choices:[
    "ΔH dominates",
    "at 298 K the TΔS term outweighs ΔH",
    "ΔG is positive",
    "it is exothermic"
  ], a:1, why:"Above 273 K the entropy term wins, making ΔG negative. Below 273 K it does not, which is why ice is stable there." }
],
problems:[
  { q:"A reaction has ΔH = −92.0 kJ/mol and ΔS = −199 J/mol·K. Calculate **ΔG** (kJ/mol) at 298 K.",
    answer:-32.7, unit:"kJ/mol", tol:0.03,
    hint:"Convert ΔS to kJ/mol·K before multiplying by T.",
    solution:[
      { do:"Convert entropy units.", math:"-199 J/mol\\cdot K = -0.199 kJ/mol\\cdot K" },
      { do:"Compute the TΔS term.", math:"(298)(-0.199) = -59.3 kJ/mol" },
      { do:"Apply ΔG = ΔH − TΔS.", math:"\\Delta G = -92.0 - (-59.3) = -92.0 + 59.3" },
      { do:"Result.", math:"= -32.7 kJ/mol, spontaneous at 298 K" }
    ] },
  { q:"A reaction has ΔH = −175.9 kJ and ΔS = −284.6 J/K (assume constant). At what **temperature** (°C) does ΔG = 0?",
    answer:345, unit:"°C", tol:0.02,
    hint:"T = ΔH/ΔS in kelvin, then subtract 273.15.",
    solution:[
      { do:"Divide in joules.", math:"T = -175{,}900/-284.6 = 618 K" },
      { do:"Convert.", math:"618 - 273.15 = 345 °C" }
    ] },
  { q:"A reaction has ΔH = +58.0 kJ/mol and ΔS = +176 J/mol·K. Above what **temperature** (K) does it become spontaneous?",
    answer:330, unit:"K", tol:0.03,
    hint:"T = ΔH/ΔS. Convert ΔH to J/mol first.",
    solution:[
      { do:"Convert enthalpy.", math:"58.0 kJ/mol = 58{,}000 J/mol" },
      { do:"Divide.", math:"T = 58{,}000/176" },
      { do:"Compute.", math:"= 330 K" },
      { do:"Both signs positive, so spontaneous ABOVE this temperature.", why:"This is close to the boiling point of N₂O₄ decomposition systems." }
    ] }
]
},

/* ---------------- 17.5 ---------------- */
{
id:"17.5", title:"Free Energy and the Equilibrium Constant",
objectives:["Relate ΔG° to K","Calculate K from ΔG° and vice versa","Distinguish ΔG from ΔG°","Use ΔG = ΔG° + RT ln Q"],
blocks:[
  { t:"eq", hero:true, eq:"\\Delta G^\\circ = -RT \\ln K",
    vars:[["R","8.314 J/mol·K"],["T","kelvin"],["K","equilibrium constant"]],
    cap:"The bridge between thermodynamics and equilibrium. Note R is in **joules**." },
  { t:"fig", v:"gibbsK", cap:"The three cases. A more negative ΔG° means a larger K and a more product-favored equilibrium." },
  { t:"table", cap:"How ΔG° and K correspond", center:true, head:["ΔG°","K","At equilibrium"], rows:[
    ["**negative**","**K > 1**","products favored"],
    ["**zero**","**K = 1**","roughly equal amounts"],
    ["**positive**","**K < 1**","reactants favored"]
  ]},
  { t:"warn", title:"ΔG versus ΔG° — a distinction that matters", x:"**ΔG°** is the free energy change under **standard conditions** (all species at 1 M or 1 atm). It is one fixed number for a reaction at a given temperature, and it determines K. **ΔG** is the free energy change under the **actual current conditions** and changes continuously as the reaction proceeds, reaching zero at equilibrium. A reaction with positive ΔG° can still proceed forward if the current conditions make ΔG negative." },
  { t:"eq", hero:true, eq:"\\Delta G = \\Delta G^\\circ + RT \\ln Q",
    cap:"The general relationship. At equilibrium, Q = K and ΔG = 0, which recovers ΔG° = −RT ln K." },
  { t:"ex", label:"K from ΔG°", q:"A reaction has ΔG° = −25.0 kJ/mol at 298 K. Calculate K.",
    steps:[
      { do:"Rearrange the equation.", math:"\\ln K = -\\Delta G^\\circ/(RT)" },
      { do:"**Convert ΔG° to joules.**", math:"-25{,}000 J/mol" },
      { do:"Substitute.", math:"\\ln K = -(-25{,}000)/((8.314)(298))" },
      { do:"Evaluate the denominator.", math:"(8.314)(298) = 2478" },
      { do:"Divide.", math:"\\ln K = 25{,}000/2478 = 10.09" },
      { do:"Exponentiate.", math:"K = e^{10.09} = 2.4\\times10^4" },
      { do:"Large K, matching the negative ΔG°.", why:"Products are strongly favored." }
    ], ans:"K = 2.4 \\times 10^4" },
  { t:"ex", label:"Non-standard ΔG", q:"2[[NO2]](g) → [[N2O4]](g). ΔGf°: NO₂ = 51, N₂O₄ = 98 kJ/mol. Find ΔG at 298 K when P(N₂O₄) = 0.50 atm and P(NO₂) = 1.5 atm.",
    steps:[
      { do:"ΔG° from formation values.", math:"98 - 2(51) = -4 kJ" },
      { do:"Reaction quotient.", math:"Q = 0.50/(1.5)^2 = 0.222" },
      { do:"RT ln Q in kJ.", math:"(0.008314)(298)\\ln(0.222) = -3.73 kJ" },
      { do:"Add.", math:"\\Delta G = -4 + (-3.73) = -7.7 kJ" },
      { do:"Also K from ΔG°.", math:"K = e^{4000/2477.6} = 5.0" }
    ], ans:"\\Delta G = -7.7 kJ (spontaneous forward)" },
  { t:"tip", title:"A useful shortcut at 298 K", x:"At 25 °C the relationship simplifies to **ΔG° ≈ −5.71 log K** in kJ/mol. So every factor of 10 in K corresponds to about 5.7 kJ/mol of free energy. That gives you a fast sanity check: a ΔG° of −30 kJ/mol should give K around 10⁵." },
  { t:"idea", title:"How temperature changes K", x:"Combining ΔG° = −RT ln K with ΔG° = ΔH° − TΔS° gives **ln K = −ΔH°/(RT) + ΔS°/R**. This is the **van't Hoff equation**, and it explains quantitatively what Le Châtelier told you qualitatively: for an exothermic reaction (ΔH° negative), raising T decreases K; for an endothermic one, raising T increases K." },
  { t:"eq", eq:"\\ln\\left(\\frac{K_2}{K_1}\\right) = -\\frac{\\Delta H^\\circ}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right)",
    cap:"The two-point van't Hoff equation. Note the structural similarity to Arrhenius from Chapter 13." },
  { t:"p", x:"That parallel is worth noticing: **Arrhenius** relates the rate constant k to temperature through the activation energy, while **van't Hoff** relates the equilibrium constant K to temperature through the enthalpy. Same mathematical form, entirely different physical content — one is kinetics, the other thermodynamics." }
],
cards:[
  { front:"Relationship between ΔG° and K", back:"ΔG° = −RT ln K, with R = 8.314 J/mol·K and T in kelvin." },
  { front:"What do negative, zero, and positive ΔG° imply about K?", back:"Negative ΔG° gives K > 1 (products favored) · zero gives K = 1 · positive gives K < 1 (reactants favored)." },
  { front:"ΔG vs ΔG° — what is the difference?", back:"**ΔG°**: standard conditions, one fixed value, determines K. **ΔG**: actual current conditions, changes as the reaction proceeds, reaches zero at equilibrium." },
  { front:"The general free energy relationship", back:"ΔG = ΔG° + RT ln Q. At equilibrium Q = K and ΔG = 0, recovering ΔG° = −RT ln K." },
  { front:"Shortcut at 298 K", back:"ΔG° ≈ −5.71 log K in kJ/mol. Each factor of 10 in K is worth about 5.7 kJ/mol." },
  { front:"The van't Hoff equation", back:"ln(K₂/K₁) = −(ΔH°/R)(1/T₂ − 1/T₁). It quantifies how K changes with temperature." },
  { front:"How does raising T affect K for an exothermic reaction?", back:"K decreases. This is Le Châtelier's temperature rule made quantitative by van't Hoff." },
  { front:"How do Arrhenius and van't Hoff compare?", back:"Same mathematical form. Arrhenius relates k to T through Ea (kinetics); van't Hoff relates K to T through ΔH° (thermodynamics)." },
  { front:"Can a reaction with positive ΔG° proceed forward?", back:"Yes, if current conditions make ΔG negative — for example if products are continuously removed, keeping Q below K." }
],
quiz:[
  { q:"If ΔG° is negative, then", choices:["K < 1","K = 1","K > 1","K = 0"], a:2, why:"From ΔG° = −RT ln K, a negative ΔG° requires ln K positive, so K > 1 and products are favored." },
  { q:"At equilibrium, ΔG equals", choices:["ΔG°","zero","−RT ln K","positive"], a:1, why:"Equilibrium means no net driving force, so ΔG = 0. Note ΔG° is generally not zero." },
  { q:"Which R value belongs in ΔG° = −RT ln K?", choices:["0.08206 L·atm/mol·K","8.314 J/mol·K","96485 C/mol","62.36 L·torr/mol·K"], a:1, why:"ΔG° is an energy, so R must be in joules." },
  { q:"For an **exothermic** reaction, increasing temperature causes K to", choices:["increase","decrease","stay constant","become negative"], a:1, why:"Van't Hoff and Le Châtelier agree: heat is a product, so adding heat shifts left and lowers K." },
  { q:"A reaction has ΔG° = +15 kJ/mol. This means", choices:[
    "the reaction can never proceed forward",
    "K < 1, but the reaction can still proceed forward if Q < K",
    "K > 1",
    "the reaction is at equilibrium"
  ], a:1, why:"Positive ΔG° means reactants are favored at standard conditions, but non-standard conditions can still give a negative ΔG." },
  { q:"At 298 K, ΔG° = −4 kJ for 2NO₂ → N₂O₄. K is about", choices:["0.2","1","5","50"], a:2, why:"K = e^(4000/(8.314×298)) = e^1.61 = 5.0." },
  { q:"The equation ΔG = ΔG° + RT ln Q reduces to ΔG° = −RT ln K when", choices:[
    "T = 0",
    "Q = K and ΔG = 0",
    "Q = 1",
    "ΔG° = 0"
  ], a:1, why:"At equilibrium those two substitutions give 0 = ΔG° + RT ln K, which rearranges to the standard relationship." }
],
problems:[
  { q:"A reaction has K = 1.0 × 10⁵ at 298 K. Calculate **ΔG°** in kJ/mol.",
    answer:-28.5, unit:"kJ/mol", tol:0.04,
    hint:"ΔG° = −RT ln K. Use R = 8.314 and convert the answer to kJ.",
    solution:[
      { do:"Compute ln K.", math:"\\ln(1.0\\times10^5) = 11.51" },
      { do:"Apply the equation.", math:"\\Delta G^\\circ = -(8.314)(298)(11.51)" },
      { do:"Compute in joules.", math:"= -28{,}520 J/mol" },
      { do:"Convert.", math:"= -28.5 kJ/mol" }
    ] },
  { q:"2[[NO2]](g) → [[N2O4]](g), ΔG° = −4.0 kJ. Calculate **ΔG** (kJ) at 298 K when Q = 0.222.",
    answer:-7.7, unit:"kJ", tol:0.03,
    hint:"ΔG = ΔG° + RT ln Q, with R in kJ.",
    solution:[
      { do:"RT ln Q.", math:"(0.008314)(298)\\ln(0.222) = -3.73 kJ" },
      { do:"Add.", math:"\\Delta G = -4.0 - 3.73 = -7.7 kJ" }
    ] },
  { q:"A reaction has ΔG° = +12.0 kJ/mol at 298 K. Calculate **K**.",
    answer:0.00787, tol:0.06,
    hint:"Rearrange to ln K = −ΔG°/(RT), then exponentiate.",
    solution:[
      { do:"Convert to joules and substitute.", math:"\\ln K = -12{,}000/((8.314)(298)) = -4.844" },
      { do:"Exponentiate.", math:"K = e^{-4.844} = 7.87\\times10^{-3}" },
      { do:"K < 1, matching the positive ΔG°.", why:"Reactants are favored." }
    ] }
]
}

]});
