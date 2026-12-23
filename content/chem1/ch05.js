/* Chapter 5 — Thermochemistry */
CT.chapter({
id: 5, course: 1,
title: "Thermochemistry",
blurb: "Heat, enthalpy, and where reaction energy comes from. Get the sign conventions right at the start and this chapter is mostly bookkeeping.",
sections: [

/* ---------------- 5.1 ---------------- */
{
id:"5.1", title:"Energy and Heat",
objectives:["Define kinetic energy, heat, potential energy, and chemical energy","Distinguish system from surroundings","Identify processes as exothermic or endothermic"],
blocks:[
  { t:"p", x:"**Thermochemistry** studies the relationship between heat and chemical reactions. Everything in this chapter rests on tracking where energy goes, and the hardest part is honestly just the plus and minus signs." },
  { t:"defs", cap:"Forms of energy", items:[
    ["Kinetic energy","Energy of motion."],
    ["Thermal energy","The random motion of particles in a sample. Higher temperature means more thermal energy."],
    ["Heat (q)","Energy **transferred** because of a temperature difference. Heat is a process, not a thing a substance contains."],
    ["Potential energy","Energy stored by position or condition."],
    ["Chemical energy","Potential energy stored in the forces holding atoms together in compounds."]
  ]},
  { t:"warn", x:"Temperature and heat are not the same. **Temperature** measures the *average* kinetic energy per particle. **Heat** is total energy transferred. A bathtub of warm water is at a lower temperature than a spark, but contains far more thermal energy." },

  { t:"h", x:"System and surroundings" },
  { t:"p", x:"The **system** is whatever you have decided to focus on — usually the atoms doing the reacting. The **surroundings** are everything else: the solvent, the beaker, the air, you. Thermochemistry is the accounting of energy moving across that boundary." },
  { t:"idea", title:"The sign convention, from the system's point of view", x:"All signs are written from the **system's** perspective. Energy entering the system is **positive**; energy leaving the system is **negative**. If you always ask *what did the system gain or lose?* you will never get a sign wrong." },
  { t:"table", cap:"Exothermic vs endothermic", center:true, head:["","Exothermic","Endothermic"], rows:[
    ["Heat flows","OUT of the system","INTO the system"],
    ["Sign of q or ΔH","**negative**","**positive**"],
    ["Surroundings feel","**warmer**","**colder**"],
    ["Stored chemical energy","decreases","increases"],
    ["Examples","combustion, neutralization, freezing","melting, boiling, most instant cold packs, photosynthesis"]
  ]},
  { t:"analogy", x:"Think of the system as your bank account. Exothermic is a withdrawal — money leaves, the balance goes negative on the ledger, but whoever received it is better off. Endothermic is a deposit into the system, paid for by the surroundings." },
  { t:"p", x:"An instant cold pack is an easy way to remember: it feels cold precisely because the dissolving process is **endothermic**, pulling heat out of your hand and into the pack. Your hand is the surroundings, and it loses energy." }
],
cards:[
  { front:"Define **heat**", back:"Energy transferred because of a temperature difference. It is a process, not something a substance stores." },
  { front:"Heat vs temperature", back:"**Temperature** = average kinetic energy per particle. **Heat** = total energy transferred. A large warm object can hold more heat than a small very hot one." },
  { front:"**System** vs **surroundings**", back:"**System** = what you focus on (usually the reacting substances). **Surroundings** = everything else." },
  { front:"Sign convention for q", back:"Positive q means energy flows INTO the system (endothermic). Negative q means energy flows OUT (exothermic). Always from the system's viewpoint." },
  { front:"**Exothermic**: sign, direction, feel", back:"q or ΔH is negative, heat leaves the system, surroundings get WARMER. Combustion, freezing, neutralization." },
  { front:"**Endothermic**: sign, direction, feel", back:"q or ΔH is positive, heat enters the system, surroundings get COLDER. Melting, boiling, cold packs." },
  { front:"Why does a cold pack feel cold?", back:"The dissolving process is endothermic — it absorbs heat from your hand (the surroundings), so your hand loses energy." }
],
quiz:[
  { q:"A reaction causes the beaker to feel warm. The reaction is", choices:["endothermic with positive ΔH","exothermic with negative ΔH","endothermic with negative ΔH","exothermic with positive ΔH"], a:1, why:"Warm beaker means the surroundings gained heat, so the system lost heat. That is exothermic, with a negative ΔH." },
  { q:"Which process is **endothermic**?", choices:["Water freezing","Methane burning","Ice melting","Steam condensing"], a:2, why:"Melting requires energy input to overcome intermolecular attractions. Freezing and condensing release energy; combustion definitely releases energy." },
  { q:"A negative value of q for the system means", choices:[
    "the system absorbed energy",
    "the system released energy to the surroundings",
    "the temperature of the system increased",
    "no energy was transferred"
  ], a:1, why:"Negative means energy left the system. The surroundings correspondingly warmed up." },
  { q:"Which statement about heat and temperature is correct?", choices:[
    "They are two words for the same quantity.",
    "Temperature measures average kinetic energy per particle; heat is transferred energy.",
    "A hotter object always contains more heat than a cooler one.",
    "Heat is measured in degrees Celsius."
  ], a:1, why:"A spark is hotter than a bathtub but transfers far less energy. Temperature is intensive; total thermal energy is extensive." }
],
problems:[]
},

/* ---------------- 5.2 ---------------- */
{
id:"5.2", title:"Enthalpy and Thermochemical Equations",
objectives:["Define enthalpy","Interpret and use thermochemical equations","Relate ΔH to amounts of substance"],
blocks:[
  { t:"p", x:"**Enthalpy (H)** is the heat content of a system at constant pressure. Since almost all lab chemistry happens in open containers at atmospheric pressure, **ΔH = q at constant pressure** — and that is why enthalpy is the quantity chemists actually use." },
  { t:"eq", hero:true, eq:"\\Delta H = H_{products} - H_{reactants}",
    cap:"Negative when the products sit lower in energy — an exothermic reaction." },
  { t:"fig", v:"enthalpyDiagram", opts:{exo:true}, cap:"Exothermic: products are lower in enthalpy, so the difference is negative and the excess energy is released as heat." },
  { t:"fig", v:"enthalpyDiagram", opts:{exo:false}, cap:"Endothermic: products are higher in enthalpy, so energy had to be absorbed to get there." },
  { t:"idea", x:"Enthalpy is a **state function** — it depends only on where you start and where you finish, never on the route between. This is the single property that makes Hess's law work, and it is one of the most useful ideas in the course." },
  { t:"analogy", x:"Altitude is a state function. Whether you take the switchbacks or scramble straight up, the **change** in altitude between base and summit is identical. Distance walked is not a state function; altitude change is." },

  { t:"h", x:"Thermochemical equations" },
  { t:"p", x:"A thermochemical equation includes the enthalpy change for the reaction **exactly as written**, with those exact coefficients and those exact physical states." },
  { t:"eq", eq:"CH_4(g) + 2O_2(g) -> CO_2(g) + 2H_2O(l)     \\Delta H = -890 kJ",
    cap:"Read this as: burning **one mole** of methane releases 890 kJ." },
  { t:"steps", title:"Three rules for manipulating ΔH", items:[
    { do:"**Scale** the equation and ΔH scales with it.", math:"2CH_4 + 4O_2 -> 2CO_2 + 4H_2O   \\Delta H = -1780 kJ", why:"ΔH is an extensive property — double the reaction, double the heat." },
    { do:"**Reverse** the equation and ΔH flips sign.", math:"CO_2 + 2H_2O -> CH_4 + 2O_2   \\Delta H = +890 kJ", why:"Running it backward costs exactly what running it forward released." },
    { do:"**States matter.** Different states give different ΔH values.", math:"H_2O(l) vs H_2O(g) differ by 44 kJ/mol", why:"That 44 kJ is the heat of vaporization. Always check the state symbols." }
  ]},
  { t:"p", x:"Because ΔH is proportional to the amount reacting, it becomes another conversion factor in stoichiometry: *−890 kJ per 1 mol CH₄*." },
  { t:"ex", label:"ΔH as a conversion factor", q:"How much heat is released when 25.0 g of [[CH4]] (16.04 g/mol) burns? ΔH = −890 kJ per mole of CH₄.",
    steps:[
      { do:"Convert grams to moles.", math:"25.0 / 16.04 = 1.559 mol" },
      { do:"Multiply by the enthalpy per mole.", math:"1.559 \\times (-890 kJ/mol)" },
      { do:"Compute.", math:"= -1390 kJ" },
      { do:"Interpretation: 1390 kJ is released to the surroundings.", why:"The negative sign means release. State the magnitude when asked how much heat is released." }
    ], ans:"-1.39 \\times 10^3 kJ (1390 kJ released)" }
],
cards:[
  { front:"Define **enthalpy**", back:"Heat content at constant pressure. ΔH = q when pressure is constant — which covers essentially all open-beaker chemistry." },
  { front:"ΔH formula", back:"ΔH = H(products) − H(reactants). Negative = exothermic." },
  { front:"What is a **state function**?", back:"A property that depends only on the initial and final states, not the path taken. Enthalpy, internal energy, and entropy are all state functions." },
  { front:"What happens to ΔH when you double an equation?", back:"ΔH doubles. It is an extensive property proportional to the amount reacting." },
  { front:"What happens to ΔH when you reverse an equation?", back:"The sign flips. Same magnitude, opposite sign." },
  { front:"Why do state symbols matter in thermochemical equations?", back:"Producing H₂O(l) versus H₂O(g) differs by about 44 kJ/mol — the heat of vaporization." },
  { front:"How is ΔH used in stoichiometry?", back:"As a conversion factor: kJ per mole of the substance the equation is written for." }
],
quiz:[
  { q:"For [[N2]] + 3[[H2]] → 2[[NH3]], ΔH = −92 kJ. What is ΔH for 2[[NH3]] → [[N2]] + 3[[H2]]?", choices:["−92 kJ","+92 kJ","−184 kJ","+46 kJ"], a:1, why:"Reversing an equation flips the sign of ΔH; the magnitude is unchanged." },
  { q:"For [[N2]] + 3[[H2]] → 2[[NH3]], ΔH = −92 kJ. What is ΔH for 2[[N2]] + 6[[H2]] → 4[[NH3]]?", choices:["−92 kJ","−46 kJ","−184 kJ","+184 kJ"], a:2, why:"Doubling the equation doubles ΔH: 2 × (−92) = −184 kJ." },
  { q:"Enthalpy is a state function, which means", choices:[
    "it can never be negative",
    "ΔH depends only on the initial and final states, not the path",
    "it is the same for all reactions",
    "it depends on how fast the reaction goes"
  ], a:1, why:"Path independence is the defining feature, and it is what makes Hess's law valid." },
  { q:"Burning 1 mol of propane releases 2220 kJ. Burning 0.500 mol releases", choices:["2220 kJ","1110 kJ","4440 kJ","555 kJ"], a:1, why:"ΔH scales with amount: 0.500 × 2220 = 1110 kJ." },
  { q:"A reaction has ΔH = +178 kJ. This reaction", choices:[
    "releases 178 kJ and warms the surroundings",
    "absorbs 178 kJ and cools the surroundings",
    "is spontaneous at all temperatures",
    "produces no temperature change"
  ], a:1, why:"A positive ΔH is endothermic — the system absorbs energy, so the surroundings lose it and cool down." }
],
problems:[
  { q:"For 2[[H2]](g) + [[O2]](g) → 2[[H2O]](l), ΔH = −572 kJ. How much heat (in kJ) is released when 4.00 g of [[H2]] (2.016 g/mol) burns? Give the **magnitude**.",
    answer:567, unit:"kJ", tol:0.03,
    hint:"Convert to moles, then use the ratio: 572 kJ per 2 mol H₂.",
    solution:[
      { do:"Grams to moles.", math:"4.00 / 2.016 = 1.984 mol H_2" },
      { do:"The equation gives 572 kJ per 2 mol H₂.", math:"1.984 \\times (572 / 2)" },
      { do:"Compute.", math:"= 1.984 \\times 286 = 567 kJ released" }
    ] },
  { q:"Decomposing 1 mol of [[CaCO3]] requires +178 kJ. How much heat (kJ) is needed to decompose 50.0 g of [[CaCO3]] (100.09 g/mol)?",
    answer:88.9, unit:"kJ", tol:0.03,
    hint:"Convert grams to moles and multiply by 178 kJ/mol.",
    solution:[
      { do:"Grams to moles.", math:"50.0 / 100.09 = 0.4996 mol" },
      { do:"Multiply by the molar enthalpy.", math:"0.4996 \\times 178 = 88.9 kJ" }
    ] }
]
},

/* ---------------- 5.3 ---------------- */
{
id:"5.3", title:"Calorimetry",
objectives:["Use q = mcΔT","Perform coffee-cup calorimetry calculations","Distinguish specific heat from heat capacity","Handle bomb calorimetry"],
blocks:[
  { t:"fig", v:"calorimeter", cap:"A coffee-cup calorimeter measures heat at constant pressure, so the heat it measures IS the enthalpy change." },
  { t:"eq", hero:true, eq:"q = m c \\Delta T",
    vars:[["q","heat, J"],["m","mass, g"],["c","specific heat, J/g·°C"],["\\Delta T","T_final − T_initial"]],
    cap:"The workhorse equation of this chapter." },
  { t:"defs", items:[
    ["Specific heat (c)","Energy needed to raise **1 gram** by 1 °C. Units J/g·°C. An **intensive** property — a fingerprint of the substance."],
    ["Heat capacity (C)","Energy needed to raise the **whole object** by 1 °C. Units J/°C. An **extensive** property — depends on how much you have."],
    ["Molar heat capacity","Energy to raise **1 mole** by 1 °C. Units J/mol·°C."]
  ]},
  { t:"idea", title:"Why water is special", x:"Water's specific heat, **4.184 J/g·°C**, is unusually high. That is why coastal climates are mild, why your body can regulate temperature, and why water is the standard coolant. Hydrogen bonding is the reason — you will see why in Chapter 11. Memorize this number." },
  { t:"warn", x:"ΔT is always **final minus initial**. If the temperature drops, ΔT is negative and so is q. Do not take absolute values to make things look tidier — the sign is carrying real information about direction." },
  { t:"ex", label:"Basic q = mcΔT", q:"How much heat is required to raise 150.0 g of water from 22.0 °C to 85.0 °C? (c = 4.184 J/g·°C)",
    steps:[
      { do:"Compute ΔT.", math:"\\Delta T = 85.0 - 22.0 = 63.0 degC" },
      { do:"Apply q = mcΔT.", math:"q = (150.0)(4.184)(63.0)" },
      { do:"Multiply.", math:"= 39{,}539 J" },
      { do:"Convert to kJ.", math:"= 39.5 kJ" }
    ], ans:"39.5 kJ absorbed" },

  { t:"h", x:"Coffee-cup calorimetry" },
  { t:"eq", hero:true, eq:"q_{reaction} = - q_{solution}",
    cap:"The calorimeter is insulated, so all the heat the reaction releases is absorbed by the solution. Whatever one gains, the other lost." },
  { t:"steps", title:"Solving a calorimetry problem", items:[
    { do:"Find q for the **solution** using q = mcΔT.", why:"You measure the solution's temperature change, not the reaction's." },
    { do:"Flip the sign to get q for the **reaction**.", math:"q_{rxn} = -q_{soln}" },
    { do:"Divide by moles of the limiting reactant to get ΔH per mole.", math:"\\Delta H = q_{rxn} / mol" },
    { do:"Report with the correct sign and units, usually kJ/mol.", why:"Negative for exothermic." }
  ]},
  { t:"ex", label:"Coffee-cup calorimetry", q:"50.0 mL of 1.00 M [[HCl]] is mixed with 50.0 mL of 1.00 M [[NaOH]] in a coffee-cup calorimeter. The temperature rises from 21.0 °C to 27.5 °C. Assume the solution has a density of 1.00 g/mL and c = 4.18 J/g·°C. Find ΔH per mole of water formed.",
    steps:[
      { do:"Find the total mass of solution.", math:"100.0 mL \\times 1.00 g/mL = 100.0 g" },
      { do:"Compute ΔT and the heat gained by the solution.", math:"\\Delta T = 6.5 degC \\\\ q_{soln} = (100.0)(4.18)(6.5) = 2717 J" },
      { do:"The reaction released that heat.", math:"q_{rxn} = -2717 J = -2.717 kJ" },
      { do:"Find moles of water formed. Both reactants give 0.0500 mol, so 0.0500 mol of water.", math:"0.0500 L \\times 1.00 M = 0.0500 mol" },
      { do:"Divide.", math:"\\Delta H = -2.717 / 0.0500 = -54.3 kJ/mol" }
    ], ans:"\\Delta H = -54.3 kJ/mol" },
  { t:"warn", x:"Two traps in every coffee-cup problem: (1) use the mass of the **whole solution**, not just one reactant; (2) the specific heat given is for the **solution**, usually approximated as water's. The reacting substance's own specific heat is not what you use." },

  { t:"h", x:"Bomb calorimetry" },
  { t:"p", x:"A bomb calorimeter is a rigid sealed steel vessel, so the volume is constant instead of the pressure. It measures **q at constant volume**, which is ΔE (internal energy) rather than ΔH. In practice the two are close, and intro courses often treat them interchangeably." },
  { t:"eq", eq:"q_{rxn} = - C_{cal} \\times \\Delta T",
    cap:"Here **C_cal** is the calorimeter's total heat capacity in J/°C or kJ/°C — no mass term, because the whole apparatus is calibrated as a unit." }
],
cards:[
  { front:"The calorimetry equation", back:"q = mcΔT, where m is mass (g), c is specific heat (J/g·°C), ΔT = T_final − T_initial." },
  { front:"Specific heat of water", back:"4.184 J/g·°C — unusually high, because of hydrogen bonding." },
  { front:"Specific heat vs heat capacity", back:"**Specific heat (c)**: per gram, J/g·°C, intensive. **Heat capacity (C)**: for the whole object, J/°C, extensive." },
  { front:"Key relation in coffee-cup calorimetry", back:"q_reaction = −q_solution. The insulated cup means all heat lost by one is gained by the other." },
  { front:"What mass do you use in a coffee-cup calculation?", back:"The mass of the ENTIRE solution (all liquids combined), not just one reactant." },
  { front:"Coffee-cup vs bomb calorimeter", back:"**Coffee cup**: constant pressure, measures ΔH. **Bomb**: constant volume (rigid), measures ΔE, uses q = −C_cal ΔT." },
  { front:"Sign of ΔT if temperature drops", back:"Negative, since ΔT = final − initial. That makes q negative too, which is correct — do not take absolute values." }
],
quiz:[
  { q:"How much heat is needed to warm 25.0 g of water by 10.0 °C? (c = 4.184 J/g·°C)", choices:["104.6 J","1046 J","10.46 J","2500 J"], a:1, why:"q = (25.0)(4.184)(10.0) = 1046 J." },
  { q:"In a coffee-cup calorimeter the solution temperature RISES. The reaction is", choices:["endothermic, positive ΔH","exothermic, negative ΔH","exothermic, positive ΔH","at equilibrium"], a:1, why:"The solution (surroundings) gained heat, so the reaction (system) lost it. Exothermic, negative ΔH." },
  { q:"Metal A has c = 0.90 J/g·°C and metal B has c = 0.13 J/g·°C. Equal masses receive equal heat. Which warms more?", choices:["Metal A","Metal B","They warm equally","Cannot be determined"], a:1, why:"A lower specific heat means less energy is needed per degree, so metal B's temperature rises more for the same heat input." },
  { q:"Which quantity is **extensive**?", choices:["specific heat","density","heat capacity of an object","melting point"], a:2, why:"Heat capacity depends on how much material is present. Specific heat, density, and melting point are all intensive." },
  { q:"Water's high specific heat means", choices:[
    "it heats up very quickly",
    "it resists temperature change, needing a lot of energy per degree",
    "it has a low boiling point",
    "it cannot store thermal energy"
  ], a:1, why:"High c means a lot of energy per gram per degree, so water is thermally stable — the basis of coastal climate moderation." }
],
problems:[
  { q:"How much heat (in J) is required to raise the temperature of 45.0 g of aluminium (c = 0.897 J/g·°C) from 20.0 °C to 75.0 °C?",
    answer:2220, unit:"J", tol:0.02,
    hint:"q = mcΔT, and ΔT = 75.0 − 20.0.",
    solution:[
      { do:"Find ΔT.", math:"75.0 - 20.0 = 55.0 degC" },
      { do:"Apply the equation.", math:"q = (45.0)(0.897)(55.0)" },
      { do:"Multiply.", math:"= 2220 J" }
    ] },
  { q:"A 32.5 g piece of metal at 95.0 °C is dropped into 100.0 g of water at 22.0 °C. The final temperature is 25.4 °C. What is the **specific heat of the metal** in J/g·°C? (c of water = 4.184 J/g·°C)",
    answer:0.629, unit:"J/g·degC", tol:0.04,
    hint:"Heat lost by the metal equals heat gained by the water. Set q_metal = −q_water.",
    solution:[
      { do:"Heat gained by the water.", math:"q_w = (100.0)(4.184)(25.4 - 22.0) = 1422 J" },
      { do:"The metal lost that heat.", math:"q_m = -1422 J" },
      { do:"ΔT for the metal.", math:"25.4 - 95.0 = -69.6 degC" },
      { do:"Solve for c.", math:"c = -1422 / ((32.5)(-69.6)) = 0.629 J/g\\cdot degC" }
    ] },
  { q:"Dissolving 5.00 g of a salt in 100.0 g of water causes the temperature to fall from 24.0 °C to 19.2 °C. How much heat (in J) did the **solution** lose? Give the magnitude.",
    answer:2109, unit:"J", tol:0.03,
    hint:"Use the total mass of 105.0 g and c = 4.184 J/g·°C.",
    solution:[
      { do:"Total mass of solution.", math:"100.0 + 5.00 = 105.0 g" },
      { do:"Compute ΔT.", math:"19.2 - 24.0 = -4.8 degC" },
      { do:"Apply q = mcΔT.", math:"q = (105.0)(4.184)(-4.8) = -2109 J" },
      { do:"The solution lost about 2.1 kJ; the dissolving process is endothermic.", why:"That is why the temperature dropped." }
    ] }
]
},

/* ---------------- 5.4 ---------------- */
{
id:"5.4", title:"Hess's Law",
objectives:["State Hess's law","Manipulate thermochemical equations correctly","Calculate ΔH for a reaction from a set of known reactions"],
blocks:[
  { t:"idea", title:"Hess's law", x:"If a reaction can be written as the sum of two or more steps, then **ΔH for the overall reaction is the sum of the ΔH values for the steps** — no matter whether the reaction actually proceeds that way. This works only because enthalpy is a state function." },
  { t:"fig", v:"hessLaw", cap:"Two routes from C + O₂ to CO₂. Whether you go direct or via CO, the total enthalpy change is identical." },
  { t:"p", x:"This is genuinely useful. Some reactions are impossible to run cleanly in a calorimeter — they go too fast, produce side products, or cannot be started at all. Hess's law lets you assemble their ΔH from reactions you *can* measure." },
  { t:"fig", v:"hessRules", cap:"The three legal manipulations. Everything you do to an equation must be done to its ΔH as well." },
  { t:"steps", title:"How to solve any Hess's law problem", items:[
    { do:"Write your **target equation** at the top of the page and box it.", why:"Everything you do is aimed at reproducing exactly this." },
    { do:"Look at each given equation and ask: does my target need this substance on the same side?", why:"If it is on the wrong side, reverse that equation and flip its ΔH sign." },
    { do:"Does my target need a different coefficient? Multiply the whole equation and its ΔH.", why:"Scaling is proportional." },
    { do:"Stack the adjusted equations and cancel anything appearing on both sides.", why:"Intermediates must cancel completely." },
    { do:"Verify that what remains is exactly your target, then add all the adjusted ΔH values.", why:"If leftovers remain, an adjustment was wrong." }
  ]},
  { t:"ex", label:"A full Hess's law problem",
    q:"Find ΔH for [[C]](s) + ½[[O2]](g) → [[CO]](g), given:  (1) [[C]](s) + [[O2]](g) → [[CO2]](g), ΔH = −393.5 kJ   (2) [[CO]](g) + ½[[O2]](g) → [[CO2]](g), ΔH = −283.0 kJ",
    steps:[
      { do:"Target has C(s) on the left. Equation (1) already has it there — keep it as is.", math:"C(s) + O_2(g) -> CO_2(g)    \\Delta H = -393.5 kJ" },
      { do:"Target has CO on the RIGHT, but equation (2) has it on the left. **Reverse equation (2)** and flip its sign.", math:"CO_2(g) -> CO(g) + \\frac{1}{2}O_2(g)    \\Delta H = +283.0 kJ" },
      { do:"Stack them and cancel. CO₂ appears on the right of the first and left of the second — it cancels.", math:"C(s) + O_2 + CO_2 -> CO_2 + CO + \\frac{1}{2}O_2" },
      { do:"Simplify the oxygen: 1 O₂ on the left minus ½ O₂ on the right leaves ½ O₂ on the left.", math:"C(s) + \\frac{1}{2}O_2(g) -> CO(g)" },
      { do:"That matches the target. Add the adjusted enthalpies.", math:"\\Delta H = -393.5 + 283.0 = -110.5 kJ" }
    ], ans:"\\Delta H = -110.5 kJ" },
  { t:"tip", x:"Work from the **substances that appear in only one given equation**. Those are unambiguous — you know exactly which equation must supply them and on which side. Substances appearing in several equations are usually intermediates that will cancel, so handle them last." },
  { t:"warn", x:"When you reverse an equation you must flip the ΔH sign. When you multiply an equation you must multiply ΔH. Doing one and forgetting the other is the most common Hess's law error, and it produces an answer that looks plausible." }
],
cards:[
  { front:"State Hess's law", back:"ΔH for an overall reaction equals the sum of the ΔH values for any set of steps that add up to it. Valid because enthalpy is a state function." },
  { front:"Reversing an equation does what to ΔH?", back:"Flips the sign. Same magnitude." },
  { front:"Multiplying an equation by n does what to ΔH?", back:"Multiplies ΔH by n as well." },
  { front:"Where should you start in a Hess's law problem?", back:"With substances that appear in only one given equation — those tell you unambiguously how to orient that equation." },
  { front:"Why is Hess's law useful?", back:"Many reactions cannot be measured directly (too fast, side products, won't start). Hess's law builds their ΔH from measurable reactions." },
  { front:"What must cancel in a correct Hess's law setup?", back:"All intermediates. If something is left over that is not in the target equation, an adjustment was wrong." }
],
quiz:[
  { q:"Given A → B, ΔH = +50 kJ, what is ΔH for 2B → 2A?", choices:["+50 kJ","−50 kJ","+100 kJ","−100 kJ"], a:3, why:"Reverse (flip sign to −50) and double (multiply by 2): −100 kJ. Both operations apply." },
  { q:"Hess's law works because enthalpy is", choices:["always negative","a state function","independent of temperature","conserved in all reactions"], a:1, why:"State function means ΔH depends only on initial and final states. That is exactly what allows you to build any path you like." },
  { q:"If you multiply a thermochemical equation by ½, its ΔH", choices:["is unchanged","is halved","is doubled","changes sign"], a:1, why:"ΔH is extensive and scales directly with the amount of substance." },
  { q:"In a Hess's law setup, a substance that appears on the left of one adjusted equation and the right of another will", choices:["cancel out","double","change the sign of ΔH","remain in the final equation"], a:0, why:"Identical species on opposite sides cancel — that is how intermediates disappear." }
],
problems:[
  { q:"Given: (1) [[N2]] + [[O2]] → 2[[NO]], ΔH = +180 kJ; (2) 2[[NO]] + [[O2]] → 2[[NO2]], ΔH = −112 kJ. Find ΔH (in kJ) for [[N2]] + 2[[O2]] → 2[[NO2]].",
    answer:68, unit:"kJ", tol:0.02,
    hint:"Both equations are already oriented correctly. Just add them and cancel the NO.",
    solution:[
      { do:"Check orientation: the target has N₂ on the left and NO₂ on the right. Both given equations are already correct.", why:"No reversals or scaling needed." },
      { do:"Add them; 2 NO appears on the right of (1) and the left of (2), so it cancels.", math:"N_2 + O_2 + O_2 -> 2NO_2" },
      { do:"Sum the enthalpies.", math:"180 + (-112) = +68 kJ" }
    ] },
  { q:"Given: (1) [[H2]] + ½[[O2]] → [[H2O]](l), ΔH = −286 kJ; (2) 2[[H2O]](l) → 2[[H2]] + [[O2]], ΔH = +572 kJ. Are these consistent? Find ΔH (kJ) for [[H2O]](l) → [[H2]] + ½[[O2]].",
    answer:286, unit:"kJ", tol:0.02,
    hint:"Reverse equation (1) — that alone gives the target.",
    solution:[
      { do:"Reverse equation (1) and flip its sign.", math:"H_2O(l) -> H_2 + \\frac{1}{2}O_2   \\Delta H = +286 kJ" },
      { do:"Cross-check against equation (2), which is twice this.", math:"2 \\times 286 = 572 kJ" },
      { do:"They agree, so the answer is +286 kJ.", why:"Consistency checks like this are worth doing." }
    ] }
]
},

/* ---------------- 5.5 ---------------- */
{
id:"5.5", title:"Standard Enthalpy of Formation",
objectives:["Define standard enthalpy of formation","Recognize when ΔHf° is zero","Calculate ΔH°rxn from formation enthalpies"],
blocks:[
  { t:"defs", items:[
    ["Standard enthalpy of formation, ΔHf°","The enthalpy change when **exactly 1 mole** of a compound forms from its constituent **elements in their standard states**."],
    ["Standard state","The most stable form of an element at 1 atm and (conventionally) 25 °C."],
    ["The degree symbol °","Signals standard conditions: 1 atm, 1 M for solutions, 25 °C."]
  ]},
  { t:"idea", title:"The rule that makes the whole method work", x:"**ΔHf° of any element in its standard state is exactly zero.** Forming an element from itself takes no energy. This gives every substance a common baseline, so formation enthalpies can be tabulated and combined." },
  { t:"table", cap:"Standard states you need to recognize", center:true, head:["Element","Standard state","ΔHf°"], rows:[
    ["Oxygen","[[O2]](g), not O(g) or [[O3]](g)","0"],
    ["Nitrogen","[[N2]](g)","0"],
    ["Hydrogen","[[H2]](g)","0"],
    ["Carbon","[[C]](s, graphite), not diamond","0"],
    ["Bromine","[[Br2]](l) — a liquid at 25 °C","0"],
    ["Mercury","[[Hg]](l)","0"],
    ["Iron","[[Fe]](s)","0"]
  ]},
  { t:"warn", x:"Diamond is **not** the standard state of carbon; graphite is. So ΔHf° of C(diamond) is +1.9 kJ/mol, not zero. Similarly ozone [[O3]] has a nonzero ΔHf°. Exams love these two." },
  { t:"p", x:"A correct formation equation always makes **exactly one mole** of the product, which often forces fractional coefficients on the reactant side. That is expected and correct here." },
  { t:"eq", eq:"H_2(g) + \\frac{1}{2}O_2(g) -> H_2O(l)    \\Delta H_f^\\circ = -285.8 kJ/mol",
    cap:"Note the ½ — you need exactly one mole of water on the right." },

  { t:"h", x:"Calculating reaction enthalpy" },
  { t:"eq", hero:true, eq:"\\Delta H^\\circ_{rxn} = \\Sigma n \\Delta H_f^\\circ (products) - \\Sigma n \\Delta H_f^\\circ (reactants)",
    cap:"**Products minus reactants**, each weighted by its coefficient n from the balanced equation." },
  { t:"tip", title:"Mnemonic", x:"**\"Products minus reactants\"** — same order as ΔH = H(products) − H(reactants). If you accidentally do reactants minus products, your answer comes out with exactly the wrong sign, which is easy to spot if you sanity-check against whether the reaction should be exothermic." },
  { t:"ex", label:"Using formation enthalpies", q:"Calculate ΔH°rxn for [[CH4]](g) + 2[[O2]](g) → [[CO2]](g) + 2[[H2O]](l). Given ΔHf°: CH₄ = −74.6, CO₂ = −393.5, H₂O(l) = −285.8 kJ/mol.",
    steps:[
      { do:"Note that O₂ is an element in its standard state.", math:"\\Delta H_f^\\circ (O_2) = 0" },
      { do:"Sum the products, each times its coefficient.", math:"(1)(-393.5) + (2)(-285.8) = -393.5 - 571.6 = -965.1" },
      { do:"Sum the reactants.", math:"(1)(-74.6) + (2)(0) = -74.6" },
      { do:"Subtract: products minus reactants.", math:"-965.1 - (-74.6) = -965.1 + 74.6" },
      { do:"Compute.", math:"= -890.5 kJ" },
      { do:"Sanity check: combustion should be strongly exothermic.", why:"A large negative value is exactly what you expect." }
    ], ans:"\\Delta H^\\circ_{rxn} = -890.5 kJ" },
  { t:"exam", x:"Double-negative arithmetic is where most points are lost here. Write out `− (−74.6)` explicitly as `+ 74.6` on your paper rather than doing it mentally. It costs three seconds and saves the question." }
],
cards:[
  { front:"Define **standard enthalpy of formation**", back:"The enthalpy change when exactly 1 mole of a compound forms from its elements in their standard states." },
  { front:"What is ΔHf° of an element in its standard state?", back:"Exactly zero. Forming an element from itself requires no energy change." },
  { front:"Standard state of carbon, oxygen, bromine, mercury", back:"C(s, graphite) · O₂(g) · Br₂(l) · Hg(l). Note bromine and mercury are liquids at 25 °C." },
  { front:"Is ΔHf° of diamond zero?", back:"No — graphite is carbon's standard state. Diamond is +1.9 kJ/mol." },
  { front:"Formula for ΔH°rxn from formation enthalpies", back:"ΔH°rxn = Σn·ΔHf°(products) − Σn·ΔHf°(reactants). Products minus reactants, weighted by coefficients." },
  { front:"Why must a formation equation produce exactly 1 mole?", back:"Because ΔHf° is defined per mole of product. This often forces fractional coefficients on the reactant side, which is fine." },
  { front:"What does the ° superscript mean?", back:"Standard conditions: 1 atm pressure, 1 M concentration for solutions, conventionally 25 °C." }
],
quiz:[
  { q:"Which substance has ΔHf° = 0?", choices:["H₂O(l)","O₃(g)","Br₂(l)","CO₂(g)"], a:2, why:"Br₂(l) is bromine's standard state — a liquid at 25 °C. Ozone is not oxygen's standard state, and water and CO₂ are compounds." },
  { q:"The correct formation equation for [[NH3]](g) is", choices:[
    "N₂(g) + 3H₂(g) → 2NH₃(g)",
    "½N₂(g) + 3/2 H₂(g) → NH₃(g)",
    "N(g) + 3H(g) → NH₃(g)",
    "NH₃(g) → ½N₂(g) + 3/2 H₂(g)"
  ], a:1, why:"It must form exactly one mole of NH₃ from elements in their standard states (N₂ and H₂ gases), which requires the fractional coefficients." },
  { q:"For a reaction, Σ ΔHf°(products) = −500 kJ and Σ ΔHf°(reactants) = −200 kJ. ΔH°rxn is", choices:["−700 kJ","−300 kJ","+300 kJ","+700 kJ"], a:1, why:"Products minus reactants: −500 − (−200) = −500 + 200 = −300 kJ. Exothermic." },
  { q:"ΔHf° of C(s, diamond) is", choices:["exactly 0","+1.9 kJ/mol","−393.5 kJ/mol","undefined"], a:1, why:"Graphite is the standard state, so diamond has a small positive formation enthalpy relative to it." },
  { q:"Why is ΔHf° of an element in its standard state defined as zero?", choices:[
    "Elements contain no energy",
    "It provides a common reference baseline for all compounds",
    "Elements do not react",
    "Their enthalpy cannot be measured"
  ], a:1, why:"Absolute enthalpy cannot be measured, only changes. Setting elements to zero establishes a consistent baseline so tabulated values can be combined." }
],
problems:[
  { q:"Calculate ΔH°rxn (kJ) for 2[[H2]](g) + [[O2]](g) → 2[[H2O]](l), given ΔHf° of H₂O(l) = −285.8 kJ/mol.",
    answer:-571.6, unit:"kJ", tol:0.01,
    hint:"H₂ and O₂ are both elements in their standard states, so both contribute zero.",
    solution:[
      { do:"Products: 2 mol of water.", math:"2(-285.8) = -571.6" },
      { do:"Reactants: both are elements in standard states.", math:"2(0) + 1(0) = 0" },
      { do:"Products minus reactants.", math:"-571.6 - 0 = -571.6 kJ" }
    ] },
  { q:"Calculate ΔH°rxn (kJ) for [[CaCO3]](s) → [[CaO]](s) + [[CO2]](g). Given ΔHf°: CaCO₃ = −1207.6, CaO = −634.9, CO₂ = −393.5 kJ/mol.",
    answer:179.2, unit:"kJ", tol:0.01,
    hint:"Sum the two products, then subtract the single reactant. Watch the double negative.",
    solution:[
      { do:"Sum the products.", math:"(-634.9) + (-393.5) = -1028.4" },
      { do:"The reactant.", math:"-1207.6" },
      { do:"Products minus reactants.", math:"-1028.4 - (-1207.6) = -1028.4 + 1207.6" },
      { do:"Compute.", math:"= +179.2 kJ" },
      { do:"Endothermic, which makes sense — you must heat limestone hard to decompose it.", why:"This is the industrial lime kiln reaction." }
    ] }
]
}

]});
