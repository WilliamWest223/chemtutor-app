/* Chapter 6 — The Gaseous State */
CT.chapter({
id: 6, course: 1,
title: "The Gaseous State",
blurb: "Gases are the one state of matter with a single equation that describes essentially all of them. Learn PV = nRT properly and this chapter is the most mechanical in Chem 1.",
sections: [

/* ---------------- 6.1 ---------------- */
{
id:"6.1", title:"Properties and Measurements of Gases",
objectives:["Describe the characteristics of solids, liquids, and gases","Define pressure and the units used to measure it","Convert among pressure units"],
blocks:[
  { t:"table", cap:"The three states compared", center:true,
    head:["","Solid","Liquid","Gas"], rows:[
    ["Shape","definite","takes the container","takes the container"],
    ["Volume","definite","definite","fills the container"],
    ["Density units","g/cm³","g/mL","**g/L**"],
    ["Compressible?","barely","barely","**yes, easily**"],
    ["Particle spacing","touching, ordered","touching, disordered","**far apart**"]
  ]},
  { t:"idea", x:"The reason gases behave so uniformly is that the particles are so far apart that **what they are made of barely matters**. Helium and carbon dioxide follow the same equation because in both cases the molecules are mostly ignoring each other. That is why one law covers all gases — and it is also why the law breaks down when you squeeze them together (section 6.8)." },

  { t:"h", x:"Pressure" },
  { t:"eq", hero:true, eq:"P = F / A", vars:[["P","pressure"],["F","force"],["A","area"]],
    cap:"Gas pressure comes from countless molecules colliding with the container walls." },
  { t:"p", x:"A **barometer** measures atmospheric pressure. The atmosphere pushes down on a pool of mercury, forcing it up a sealed tube. At normal atmospheric pressure the column stands **760 mm** high — which is where the unit *millimeters of mercury* comes from." },
  { t:"table", cap:"Pressure units — memorize this row of equalities", center:true,
    head:["Unit","Value at 1 atm"], rows:[
    ["atmosphere","**1 atm**"],
    ["millimeters of mercury","**760 mmHg**"],
    ["torr","**760 torr** (identical to mmHg)"],
    ["kilopascal","**101.325 kPa**"],
    ["pascal (SI)","101 325 Pa"],
    ["bar","1.01325 bar"],
    ["pounds per square inch","14.7 psi"]
  ]},
  { t:"tip", x:"These are all **exact definitions**, so they never limit your significant figures. Treat them like any conversion factor: `750. torr × (1 atm / 760 torr) = 0.987 atm`." },
  { t:"warn", x:"**STP** means Standard Temperature and Pressure: **0 °C (273.15 K) and 1 atm**. Do not confuse it with the 25 °C used for standard *thermodynamic* conditions in Chapter 5. Two different standards, and problems will use both." }
],
cards:[
  { front:"Density units for solids, liquids, and gases", back:"Solids g/cm³ · liquids g/mL · gases **g/L** (gases are roughly 1000× less dense)." },
  { front:"Why do all gases follow the same law?", back:"The particles are so far apart that their individual identity and interactions barely matter." },
  { front:"Pressure equals what?", back:"P = F/A, force per unit area. Gas pressure comes from molecular collisions with the walls." },
  { front:"1 atm equals how many mmHg, torr, and kPa?", back:"760 mmHg = 760 torr = 101.325 kPa. All exact definitions." },
  { front:"What is STP?", back:"Standard Temperature and Pressure: 0 °C (273.15 K) and 1 atm. At STP one mole of ideal gas occupies 22.4 L." },
  { front:"What does a barometer measure and how?", back:"Atmospheric pressure. The atmosphere pushes mercury up a sealed tube; the column height (760 mm at 1 atm) gives the pressure." }
],
quiz:[
  { q:"Convert 0.850 atm to torr.", choices:["646 torr","760 torr","894 torr","0.00112 torr"], a:0, why:"0.850 atm × 760 torr/atm = 646 torr." },
  { q:"Which property distinguishes gases from both liquids and solids?", choices:["definite mass","easily compressible","occupies space","has density"], a:1, why:"Gas particles are far apart, so there is empty space to squeeze out. Liquids and solids are nearly incompressible because their particles already touch." },
  { q:"STP is defined as", choices:["25 °C and 1 atm","0 °C and 1 atm","0 K and 1 bar","25 °C and 760 kPa"], a:1, why:"Standard Temperature and Pressure is 0 °C (273.15 K) and 1 atm." },
  { q:"A pressure of 202.65 kPa equals", choices:["1.00 atm","2.00 atm","0.500 atm","20.0 atm"], a:1, why:"202.65 / 101.325 = 2.00 atm." }
],
problems:[
  { q:"Convert **725 mmHg** to atmospheres.",
    answer:0.954, unit:"atm", tol:0.02,
    hint:"1 atm = 760 mmHg exactly.",
    solution:"725 mmHg × (1 atm / 760 mmHg) = 0.954 atm." },
  { q:"A tire is inflated to 32.0 psi. Convert this to **kPa**. (1 atm = 14.7 psi = 101.325 kPa)",
    answer:221, unit:"kPa", tol:0.02,
    hint:"Go psi to atm first, then atm to kPa.",
    solution:[
      { do:"Convert psi to atm.", math:"32.0 / 14.7 = 2.177 atm" },
      { do:"Convert atm to kPa.", math:"2.177 \\times 101.325 = 221 kPa" }
    ] }
]
},

/* ---------------- 6.2 ---------------- */
{
id:"6.2", title:"The Gas Laws",
objectives:["State Boyle's, Charles's, Gay-Lussac's, and Avogadro's laws","Apply the combined gas law","Recognize which variables are held constant"],
blocks:[
  { t:"fig", v:"gasLawTrio", cap:"Three relationships, each holding two variables constant. Notice which one is the inverse relationship." },
  { t:"table", cap:"The four simple gas laws", head:["Law","Relationship","Held constant","Equation"], rows:[
    ["**Boyle's**","P ∝ 1/V (inverse)","n, T","P₁V₁ = P₂V₂"],
    ["**Charles's**","V ∝ T (direct)","n, P","V₁/T₁ = V₂/T₂"],
    ["**Gay-Lussac's**","P ∝ T (direct)","n, V","P₁/T₁ = P₂/T₂"],
    ["**Avogadro's**","V ∝ n (direct)","P, T","V₁/n₁ = V₂/n₂"]
  ]},
  { t:"idea", title:"You do not need to memorize four laws", x:"Every one of them is a special case of the **combined gas law**. Write that down, then cross out whichever variable stays constant. If temperature is fixed, the T's cancel and you are left with Boyle's law." },
  { t:"eq", hero:true, eq:"P_1V_1 / T_1 = P_2V_2 / T_2",
    cap:"The combined gas law. Cancel any variable that does not change." },
  { t:"warn", title:"The mistake that costs the most points in this chapter", x:"**Temperature must be in KELVIN.** Always. These laws use ratios of temperature, and a ratio like 40 °C / 20 °C is meaningless — it is not twice as hot in any physical sense. Convert first: K = °C + 273.15. Pressure and volume units only need to match on both sides." },
  { t:"ex", label:"Combined gas law", q:"A gas occupies 2.50 L at 1.20 atm and 25.0 °C. What volume will it occupy at 0.80 atm and 75.0 °C?",
    steps:[
      { do:"Convert both temperatures to Kelvin **first**.", math:"T_1 = 25.0 + 273.15 = 298.2 K \\\\ T_2 = 75.0 + 273.15 = 348.2 K" },
      { do:"Write the combined gas law and solve for V₂.", math:"V_2 = V_1 \\times (P_1/P_2) \\times (T_2/T_1)" },
      { do:"Substitute.", math:"V_2 = 2.50 \\times (1.20/0.80) \\times (348.2/298.2)" },
      { do:"Compute.", math:"= 2.50 \\times 1.50 \\times 1.168 = 4.38 L" },
      { do:"Sanity check: pressure dropped and temperature rose, so volume must increase.", why:"Both changes push the same way. An answer below 2.50 L would signal an inverted ratio." }
    ], ans:"4.38 L" },
  { t:"tip", title:"How to never invert a ratio", x:"Instead of memorizing rearrangements, reason physically. *Lower pressure means bigger volume, so the pressure ratio must be greater than 1: put the bigger pressure on top.* Do this for each factor and you will get the setup right every time." },
  { t:"p", x:"**Avogadro's law** deserves its own note: equal volumes of any gases at the same temperature and pressure contain equal numbers of molecules. This is why gas stoichiometry can use volume ratios directly, and it leads to the molar volume of **22.4 L/mol at STP**." }
],
cards:[
  { front:"Boyle's law", back:"P ∝ 1/V at constant n and T. P₁V₁ = P₂V₂. The only INVERSE relationship among the gas laws." },
  { front:"Charles's law", back:"V ∝ T at constant n and P. V₁/T₁ = V₂/T₂. Direct." },
  { front:"Gay-Lussac's law", back:"P ∝ T at constant n and V. P₁/T₁ = P₂/T₂. Direct." },
  { front:"Avogadro's law", back:"V ∝ n at constant P and T. Equal volumes of any gas at the same T and P hold equal numbers of molecules." },
  { front:"The combined gas law", back:"P₁V₁/T₁ = P₂V₂/T₂. All four simple laws are special cases — cancel whatever is constant." },
  { front:"What unit must temperature be in for gas laws?", back:"KELVIN, always. Gas laws use temperature ratios, which are only physically meaningful on an absolute scale." },
  { front:"Molar volume of an ideal gas at STP", back:"22.4 L/mol (at 0 °C and 1 atm)." }
],
quiz:[
  { q:"A gas at 2.0 atm occupies 6.0 L. At constant temperature, what volume will it occupy at 3.0 atm?", choices:["9.0 L","4.0 L","2.0 L","18 L"], a:1, why:"Boyle's law: P₁V₁ = P₂V₂, so V₂ = (2.0)(6.0)/3.0 = 4.0 L. Higher pressure means smaller volume." },
  { q:"A balloon at 27 °C has a volume of 3.0 L. Heated to 327 °C at constant pressure, its volume becomes", choices:["3.0 L","6.0 L","36 L","1.5 L"], a:1, why:"Convert first: 300 K and 600 K. Charles's law gives V₂ = 3.0 × (600/300) = 6.0 L. Note that using Celsius would have given a wildly wrong 36 L." },
  { q:"Which gas law describes an INVERSE relationship?", choices:["Charles's","Boyle's","Gay-Lussac's","Avogadro's"], a:1, why:"Boyle's law alone is inverse: squeeze the volume and the pressure rises. The other three are direct proportions." },
  { q:"Equal volumes of H₂ and O₂ at the same T and P contain", choices:["equal masses","equal numbers of molecules","equal densities","equal numbers of atoms"], a:1, why:"That is Avogadro's law. The masses differ because O₂ molecules are 16 times heavier." },
  { q:"A sealed rigid container of gas is heated. Which happens?", choices:["Volume increases","Pressure increases","Both increase","Neither changes"], a:1, why:"Rigid means constant volume, so Gay-Lussac's law applies: pressure rises with temperature. This is why aerosol cans warn against heating." }
],
problems:[
  { q:"A gas occupies 500. mL at 760 torr. What **volume** (mL) will it occupy at 950 torr, at constant temperature?",
    answer:400, unit:"mL", tol:0.02,
    hint:"Boyle's law. Higher pressure means smaller volume, so the answer must be below 500 mL.",
    solution:[
      { do:"Apply P₁V₁ = P₂V₂.", math:"V_2 = P_1V_1 / P_2" },
      { do:"Substitute.", math:"V_2 = (760)(500.)/950" },
      { do:"Compute.", math:"= 400. mL" }
    ] },
  { q:"A 2.00 L sample of gas at 20.0 °C is cooled to −40.0 °C at constant pressure. What is the new **volume** in L?",
    answer:1.59, unit:"L", tol:0.02,
    hint:"Convert both temperatures to Kelvin, then use Charles's law.",
    solution:[
      { do:"Convert to Kelvin.", math:"T_1 = 293.2 K,  T_2 = 233.2 K" },
      { do:"Charles's law.", math:"V_2 = V_1 \\times (T_2/T_1) = 2.00 \\times (233.2/293.2)" },
      { do:"Compute.", math:"= 1.59 L" }
    ] },
  { q:"A gas at 1.50 atm and 300. K occupies 4.00 L. What is the **pressure** (atm) if it is compressed to 2.00 L and heated to 400. K?",
    answer:4.00, unit:"atm", tol:0.02,
    hint:"Combined gas law. Both changes raise the pressure, so expect a large increase.",
    solution:[
      { do:"Solve the combined gas law for P₂.", math:"P_2 = P_1 \\times (V_1/V_2) \\times (T_2/T_1)" },
      { do:"Substitute.", math:"P_2 = 1.50 \\times (4.00/2.00) \\times (400./300.)" },
      { do:"Compute.", math:"= 1.50 \\times 2.00 \\times 1.333 = 4.00 atm" }
    ] }
]
},

/* ---------------- 6.3 ---------------- */
{
id:"6.3", title:"The Ideal Gas Law",
objectives:["Use PV = nRT","Select the correct value of R","Calculate molar mass and density of a gas"],
blocks:[
  { t:"eq", hero:true, eq:"PV = nRT",
    vars:[["P","pressure (atm)"],["V","volume (L)"],["n","moles"],["R","gas constant"],["T","temperature (K)"]],
    cap:"The single most useful equation in this chapter. It describes one gas sample in one state." },
  { t:"table", cap:"Choosing R — the units must match your other quantities", center:true,
    head:["Value of R","Use when"], rows:[
    ["**0.08206 L·atm/mol·K**","P in atm, V in L — the default for gas law problems"],
    ["**8.314 J/mol·K**","Energy calculations: kinetic energy, Arrhenius, thermodynamics"],
    ["62.36 L·torr/mol·K","P given in torr and you do not want to convert"]
  ]},
  { t:"warn", x:"Mixing up R values is the most common error here. If your problem has **atm and liters**, use 0.08206. If it involves **joules** (Chapter 13 and 17), use 8.314. When in doubt, convert everything to atm/L/mol/K and use 0.08206." },
  { t:"idea", title:"When do I use PV = nRT vs the combined gas law?", x:"Use **PV = nRT** when the problem describes **one state** of a gas and asks for a missing variable, or involves moles or mass. Use the **combined gas law** when a gas **changes** from one set of conditions to another and no moles are mentioned. That distinction resolves nearly every 'which equation?' moment." },
  { t:"ex", label:"Standard ideal gas problem", q:"What volume does 3.50 mol of gas occupy at 1.25 atm and 35.0 °C?",
    steps:[
      { do:"Convert temperature to Kelvin.", math:"T = 35.0 + 273.15 = 308.2 K" },
      { do:"Solve PV = nRT for V.", math:"V = nRT / P" },
      { do:"Substitute with R = 0.08206.", math:"V = (3.50)(0.08206)(308.2) / 1.25" },
      { do:"Compute.", math:"= 88.52 / 1.25 = 70.8 L" }
    ], ans:"70.8 L" },

  { t:"h", x:"Molar mass and density from the ideal gas law" },
  { t:"p", x:"Two useful rearrangements come from substituting **n = m/M** (moles equals mass over molar mass)." },
  { t:"eq", eq:"M = mRT / PV", cap:"**Molar mass** of a gas from a measured mass and volume." },
  { t:"eq", eq:"d = PM / RT", cap:"**Density** of a gas. Note that density rises with pressure and molar mass, and falls with temperature." },
  { t:"tip", x:"You do not need to memorize both — derive them in one line from PV = nRT by writing n = m/M. Deriving is safer than half-remembering." },
  { t:"ex", label:"Finding molar mass", q:"A 0.500 g sample of gas occupies 265 mL at 745 torr and 25.0 °C. What is its molar mass?",
    steps:[
      { do:"Convert every unit to match R = 0.08206.", math:"P = 745/760 = 0.9803 atm \\\\ V = 0.265 L \\\\ T = 298.2 K" },
      { do:"Find moles from PV = nRT.", math:"n = PV/RT = (0.9803)(0.265)/((0.08206)(298.2))" },
      { do:"Compute moles.", math:"n = 0.2598 / 24.47 = 0.01062 mol" },
      { do:"Divide mass by moles.", math:"M = 0.500 / 0.01062 = 47.1 g/mol" }
    ], ans:"47.1 g/mol" },
  { t:"p", x:"At **STP** (0 °C, 1 atm) the ideal gas law gives a memorable shortcut: one mole of any ideal gas occupies **22.4 L**. You can verify it: V = (1)(0.08206)(273.15)/1 = 22.41 L. This is only valid at STP — do not apply it at room temperature." }
],
cards:[
  { front:"The ideal gas law", back:"PV = nRT. P in atm, V in L, n in mol, T in K, R = 0.08206 L·atm/mol·K." },
  { front:"Two values of R and when to use each", back:"**0.08206 L·atm/mol·K** for pressure-volume problems. **8.314 J/mol·K** for energy calculations (kinetics, thermodynamics)." },
  { front:"When to use PV = nRT vs the combined gas law", back:"**PV = nRT**: one state, or moles/mass involved. **Combined**: a gas changing between two states with no moles mentioned." },
  { front:"Molar mass of a gas from PV = nRT", back:"M = mRT/PV — substitute n = m/M into the ideal gas law." },
  { front:"Density of a gas", back:"d = PM/RT. Density increases with pressure and molar mass, decreases with temperature." },
  { front:"Molar volume at STP", back:"22.4 L/mol. Only valid at 0 °C and 1 atm — not at room temperature." }
],
quiz:[
  { q:"How many moles of gas occupy 44.8 L at STP?", choices:["1.00 mol","2.00 mol","4.00 mol","22.4 mol"], a:1, why:"At STP the molar volume is 22.4 L/mol, so 44.8 / 22.4 = 2.00 mol." },
  { q:"Which value of R should you use for P in atm and V in L?", choices:["8.314 J/mol·K","0.08206 L·atm/mol·K","62.36 L·torr/mol·K","1.987 cal/mol·K"], a:1, why:"The units of R must match the units of your other quantities. Atm and liters call for 0.08206." },
  { q:"At constant temperature and pressure, which gas is **densest**?", choices:["H₂","He","N₂","CO₂"], a:3, why:"d = PM/RT, so at fixed P and T density is directly proportional to molar mass. CO₂ at 44 g/mol is the heaviest listed." },
  { q:"A sample of gas is heated at constant pressure. Its density", choices:["increases","decreases","stays the same","becomes zero"], a:1, why:"From d = PM/RT, density is inversely proportional to temperature. The gas expands, so the same mass spreads over more volume." },
  { q:"You know P, V, and T for a gas sample and want the mass. What else do you need?", choices:["the density","the molar mass","the value of R only","nothing else"], a:1, why:"PV = nRT gives you moles. Converting moles to grams requires the molar mass." }
],
problems:[
  { q:"What **pressure** (atm) is exerted by 0.750 mol of gas in a 12.0 L container at 300. K?",
    answer:1.54, unit:"atm", tol:0.02,
    hint:"P = nRT/V with R = 0.08206.",
    solution:[
      { do:"Rearrange PV = nRT.", math:"P = nRT/V" },
      { do:"Substitute.", math:"P = (0.750)(0.08206)(300.)/12.0" },
      { do:"Compute.", math:"= 18.46/12.0 = 1.54 atm" }
    ] },
  { q:"A 1.25 g sample of a gas occupies 1.00 L at 1.00 atm and 273 K. What is its **molar mass** in g/mol?",
    answer:28.0, unit:"g/mol", tol:0.03,
    hint:"Find moles with PV = nRT, then divide the mass by the moles.",
    solution:[
      { do:"Find moles.", math:"n = PV/RT = (1.00)(1.00)/((0.08206)(273)) = 0.04464 mol" },
      { do:"Divide mass by moles.", math:"M = 1.25 / 0.04464 = 28.0 g/mol" },
      { do:"That is nitrogen, N₂.", why:"Sanity check against a real gas whenever you can." }
    ] },
  { q:"What is the **density** (g/L) of oxygen gas (32.00 g/mol) at 1.00 atm and 298 K?",
    answer:1.31, unit:"g/L", tol:0.03,
    hint:"Use d = PM/RT.",
    solution:[
      { do:"Apply the density form.", math:"d = PM/RT" },
      { do:"Substitute.", math:"d = (1.00)(32.00)/((0.08206)(298))" },
      { do:"Compute.", math:"= 32.00/24.45 = 1.31 g/L" }
    ] },
  { q:"What **volume** (L) does 8.00 g of [[He]] (4.003 g/mol) occupy at STP?",
    answer:44.8, unit:"L", tol:0.02,
    hint:"Convert to moles, then use the 22.4 L/mol molar volume at STP.",
    solution:[
      { do:"Grams to moles.", math:"8.00/4.003 = 1.999 mol" },
      { do:"Apply the STP molar volume.", math:"1.999 \\times 22.4 = 44.8 L" }
    ] }
]
},

/* ---------------- 6.4 ---------------- */
{
id:"6.4", title:"Stoichiometry with Gases",
objectives:["Use gas volumes in stoichiometry problems","Apply the molar volume at STP","Combine PV = nRT with mole ratios"],
blocks:[
  { t:"p", x:"Gas stoichiometry is ordinary stoichiometry with a new entry and exit point. Instead of grams and molar mass, you can now enter or leave through **volume, pressure, and temperature**." },
  { t:"fig", v:"moleMap", cap:"The mole map again. Gases add the top branch — either 22.4 L/mol at STP, or the full ideal gas law at any other conditions." },
  { t:"steps", title:"The decision that determines your method", items:[
    { do:"**At STP?** Use the shortcut: 22.4 L/mol.", why:"Only valid at exactly 0 °C and 1 atm." },
    { do:"**Not at STP?** Use PV = nRT to convert between volume and moles.", why:"Works at any conditions, so when in doubt use this." },
    { do:"The middle step never changes — the **mole ratio** from the balanced equation.", why:"Gases do not get special treatment there." }
  ]},
  { t:"ex", label:"Gas volume from a mass", q:"What volume of [[O2]] at STP is needed to burn 15.0 g of [[CH4]] (16.04 g/mol)?  [[CH4]] + 2[[O2]] → [[CO2]] + 2[[H2O]]",
    steps:[
      { do:"Convert grams of methane to moles.", math:"15.0/16.04 = 0.9352 mol CH_4" },
      { do:"Apply the mole ratio 1 CH₄ : 2 O₂.", math:"0.9352 \\times 2 = 1.870 mol O_2" },
      { do:"Convert moles of gas to volume at STP.", math:"1.870 \\times 22.4 = 41.9 L" }
    ], ans:"41.9 L O_2" },
  { t:"ex", label:"Not at STP", q:"How many grams of [[CaCO3]] (100.09 g/mol) must decompose to produce 5.00 L of [[CO2]] at 1.10 atm and 35.0 °C?  [[CaCO3]] → [[CaO]] + [[CO2]]",
    steps:[
      { do:"These are not STP conditions, so use PV = nRT.", math:"T = 35.0 + 273.15 = 308.2 K" },
      { do:"Find moles of CO₂.", math:"n = PV/RT = (1.10)(5.00)/((0.08206)(308.2))" },
      { do:"Compute.", math:"n = 5.50/25.29 = 0.2175 mol CO_2" },
      { do:"Mole ratio is 1:1.", math:"0.2175 mol CaCO_3" },
      { do:"Convert to grams.", math:"0.2175 \\times 100.09 = 21.8 g" }
    ], ans:"21.8 g CaCO_3" },
  { t:"tip", title:"A shortcut worth knowing", x:"When **both** substances are gases at the **same temperature and pressure**, Avogadro's law lets you use the coefficients as a direct **volume ratio** — no need to convert to moles at all. In [[N2]] + 3[[H2]] → 2[[NH3]], 10 L of N₂ reacts with 30 L of H₂ to give 20 L of NH₃. This only works gas-to-gas at identical conditions." }
],
cards:[
  { front:"How does gas stoichiometry differ from mass stoichiometry?", back:"Only the entry and exit steps. Use 22.4 L/mol at STP, or PV = nRT otherwise. The mole ratio step is unchanged." },
  { front:"When can you use 22.4 L/mol?", back:"Only at STP — exactly 0 °C and 1 atm. At any other conditions use PV = nRT." },
  { front:"The gas-to-gas volume shortcut", back:"If all species are gases at the same T and P, coefficients give volume ratios directly (Avogadro's law). No mole conversion needed." },
  { front:"How many moles of gas are in 11.2 L at STP?", back:"0.500 mol. 11.2 / 22.4 = 0.500." }
],
quiz:[
  { q:"How many liters of [[CO2]] at STP form from 2.00 mol of [[CaCO3]] decomposing? ([[CaCO3]] → [[CaO]] + [[CO2]])", choices:["11.2 L","22.4 L","44.8 L","2.00 L"], a:2, why:"1:1 ratio gives 2.00 mol CO₂. At STP, 2.00 × 22.4 = 44.8 L." },
  { q:"For 2[[H2]](g) + [[O2]](g) → 2[[H2O]](g), 10.0 L of O₂ reacts with what volume of H₂ at the same T and P?", choices:["5.00 L","10.0 L","20.0 L","40.0 L"], a:2, why:"All gases at the same conditions, so coefficients are volume ratios. The 1:2 ratio of O₂ to H₂ gives 20.0 L." },
  { q:"A reaction produces 3.00 L of gas at 2.00 atm and 400. K. How many moles is that?", choices:["0.183 mol","0.0914 mol","1.83 mol","6.00 mol"], a:0, why:"n = PV/RT = (2.00)(3.00)/((0.08206)(400.)) = 6.00/32.82 = 0.183 mol." },
  { q:"Why can you NOT use 22.4 L/mol for a gas at 25 °C and 1 atm?", choices:[
    "Because the gas is not ideal",
    "Because 22.4 L/mol only applies at STP (0 °C, 1 atm)",
    "Because you need the molar mass first",
    "You can — it works at any temperature"
  ], a:1, why:"Molar volume depends on temperature. At 25 °C it is about 24.5 L/mol. Use PV = nRT for anything other than STP." }
],
problems:[
  { q:"How many **liters of H₂** at STP are produced when 5.00 g of [[Zn]] (65.38 g/mol) reacts with excess HCl?  [[Zn]] + 2[[HCl]] → [[ZnCl2]] + [[H2]]",
    answer:1.71, unit:"L", tol:0.02,
    hint:"Zinc to moles, 1:1 ratio to H₂, then 22.4 L/mol.",
    solution:[
      { do:"Grams of zinc to moles.", math:"5.00/65.38 = 0.07648 mol" },
      { do:"Mole ratio 1 Zn : 1 H₂.", math:"0.07648 mol H_2" },
      { do:"Volume at STP.", math:"0.07648 \\times 22.4 = 1.71 L" }
    ] },
  { q:"What **mass** (g) of [[KClO3]] (122.55 g/mol) is needed to produce 2.50 L of [[O2]] at 1.00 atm and 298 K?  2[[KClO3]] → 2[[KCl]] + 3[[O2]]",
    answer:8.35, unit:"g", tol:0.03,
    hint:"Not STP, so use PV = nRT. Then apply the 2:3 ratio.",
    solution:[
      { do:"Find moles of O₂.", math:"n = (1.00)(2.50)/((0.08206)(298)) = 0.1022 mol" },
      { do:"Mole ratio 3 O₂ : 2 KClO₃.", math:"0.1022 \\times (2/3) = 0.06815 mol KClO_3" },
      { do:"Convert to grams.", math:"0.06815 \\times 122.55 = 8.35 g" }
    ] }
]
},

/* ---------------- 6.5 ---------------- */
{
id:"6.5", title:"Dalton's Law of Partial Pressures",
objectives:["State Dalton's law","Calculate partial pressures from mole fractions","Correct for water vapor when collecting gas over water"],
blocks:[
  { t:"fig", v:"partialPressure", cap:"Each gas contributes pressure independently, as if the others were not there. The total is simply the sum." },
  { t:"eq", hero:true, eq:"P_{total} = P_1 + P_2 + P_3 + ...",
    cap:"**Dalton's law.** Gas molecules essentially ignore each other, so their pressures just add." },
  { t:"eq", eq:"P_i = X_i \\times P_{total}", vars:[["X_i","mole fraction of gas i"]],
    cap:"A gas's share of the pressure equals its share of the molecules." },
  { t:"eq", eq:"X_i = n_i / n_{total}", cap:"Mole fraction is unitless and all the fractions sum to exactly 1." },
  { t:"idea", x:"This is a direct consequence of gases being mostly empty space. A nitrogen molecule does not know whether the other molecules in the flask are nitrogen or oxygen — it just bounces off the walls at a rate set by its own count and the temperature." },
  { t:"ex", label:"Partial pressures from moles", q:"A container holds 2.00 mol [[N2]], 1.00 mol [[O2]], and 1.00 mol [[He]] at a total pressure of 3.20 atm. Find the partial pressure of each gas.",
    steps:[
      { do:"Find total moles.", math:"2.00 + 1.00 + 1.00 = 4.00 mol" },
      { do:"Compute each mole fraction.", math:"X_{N_2} = 0.500,  X_{O_2} = 0.250,  X_{He} = 0.250" },
      { do:"Multiply each fraction by the total pressure.", math:"P_{N_2} = 0.500 \\times 3.20 = 1.60 atm \\\\ P_{O_2} = 0.250 \\times 3.20 = 0.800 atm \\\\ P_{He} = 0.800 atm" },
      { do:"Check that they sum to the total.", math:"1.60 + 0.800 + 0.800 = 3.20 atm  \\checkmark" }
    ], ans:"P_{N2} = 1.60 atm, P_{O2} = P_{He} = 0.800 atm" },

  { t:"h", x:"Collecting gas over water" },
  { t:"p", x:"A very common lab technique bubbles a gas up through water into an inverted collection tube. The problem is that the collected gas is not pure — it is saturated with **water vapor**, which contributes its own partial pressure." },
  { t:"eq", hero:true, eq:"P_{gas} = P_{total} - P_{H_2O}",
    cap:"Subtract the water's vapor pressure to get the pressure of the gas you actually care about." },
  { t:"warn", x:"The vapor pressure of water depends only on **temperature** and is looked up in a table — it is not something you calculate. At 25 °C it is 23.8 torr. Forgetting to subtract it is one of the most common lab-report errors, and it makes your calculated moles too high." },
  { t:"ex", label:"Gas collected over water", q:"Hydrogen is collected over water at 25 °C. The total pressure is 755 torr and the volume is 350. mL. How many moles of [[H2]] were collected? (Vapor pressure of water at 25 °C = 23.8 torr)",
    steps:[
      { do:"Subtract the water vapor pressure.", math:"P_{H_2} = 755 - 23.8 = 731 torr" },
      { do:"Convert to atm.", math:"731/760 = 0.9622 atm" },
      { do:"Convert volume and temperature.", math:"V = 0.350 L,  T = 298 K" },
      { do:"Apply PV = nRT.", math:"n = (0.9622)(0.350)/((0.08206)(298))" },
      { do:"Compute.", math:"n = 0.3368/24.45 = 0.0138 mol H_2" }
    ], ans:"0.0138 mol H_2" }
],
cards:[
  { front:"Dalton's law of partial pressures", back:"P_total = P₁ + P₂ + P₃ + … Each gas contributes independently." },
  { front:"Partial pressure from mole fraction", back:"Pᵢ = Xᵢ × P_total, where Xᵢ = nᵢ/n_total." },
  { front:"Why do partial pressures simply add?", back:"Gas molecules are far apart and barely interact, so each behaves as though the others were not present." },
  { front:"Correcting for gas collected over water", back:"P_gas = P_total − P_H₂O. The water vapor pressure depends only on temperature and is looked up in a table." },
  { front:"Vapor pressure of water at 25 °C", back:"23.8 torr." },
  { front:"What happens if you forget to subtract water vapor pressure?", back:"Your calculated pressure — and therefore moles — of the collected gas comes out too high." }
],
quiz:[
  { q:"A mixture contains 0.30 mol He and 0.70 mol Ne at a total pressure of 2.0 atm. The partial pressure of He is", choices:["0.30 atm","0.60 atm","1.4 atm","2.0 atm"], a:1, why:"X_He = 0.30/1.00 = 0.30. P_He = 0.30 × 2.0 = 0.60 atm." },
  { q:"Gas is collected over water at 20 °C where the water vapor pressure is 17.5 torr. If the total pressure is 748 torr, the pressure of the dry gas is", choices:["748 torr","765.5 torr","730.5 torr","17.5 torr"], a:2, why:"748 − 17.5 = 730.5 torr. Always subtract, never add." },
  { q:"The mole fractions of all gases in a mixture must sum to", choices:["0","1","100","the total pressure"], a:1, why:"Mole fraction is each gas's share of the total, so the shares add to exactly 1." },
  { q:"Adding an inert gas to a rigid container at constant temperature", choices:[
    "increases the total pressure but not the partial pressures of the original gases",
    "increases all partial pressures",
    "decreases the total pressure",
    "has no effect on total pressure"
  ], a:0, why:"Each original gas still has the same number of moles in the same volume, so its partial pressure is unchanged. Only the total goes up. This idea returns in Le Châtelier's principle." }
],
problems:[
  { q:"A gas mixture contains 4.00 g [[He]] (4.003 g/mol) and 28.0 g [[N2]] (28.02 g/mol) at a total pressure of 3.00 atm. What is the **partial pressure of He** in atm?",
    answer:1.50, unit:"atm", tol:0.02,
    hint:"Convert both to moles, find the mole fraction of He, then multiply by the total.",
    solution:[
      { do:"Moles of each gas.", math:"He: 4.00/4.003 = 0.999 mol \\\\ N_2: 28.0/28.02 = 0.999 mol" },
      { do:"Mole fraction of helium.", math:"X = 0.999/1.998 = 0.500" },
      { do:"Multiply by total pressure.", math:"0.500 \\times 3.00 = 1.50 atm" }
    ] },
  { q:"Oxygen is collected over water at 22 °C (water vapor pressure 19.8 torr) with a total pressure of 745 torr in a 250. mL container. How many **moles of O₂** were collected?",
    answer:0.00988, unit:"mol", tol:0.04,
    hint:"Subtract the vapor pressure first, convert to atm, then use PV = nRT.",
    solution:[
      { do:"Correct for water vapor.", math:"745 - 19.8 = 725 torr" },
      { do:"Convert to atm.", math:"725/760 = 0.9542 atm" },
      { do:"Apply the ideal gas law with T = 295 K.", math:"n = (0.9542)(0.250)/((0.08206)(295))" },
      { do:"Compute.", math:"n = 0.2386/24.21 = 0.00986 mol" }
    ] }
]
},

/* ---------------- 6.6 ---------------- */
{
id:"6.6", title:"Kinetic Molecular Theory",
objectives:["State the postulates of kinetic molecular theory","Relate temperature to average kinetic energy","Relate molecular speed to molar mass and temperature"],
blocks:[
  { t:"p", x:"Kinetic molecular theory is the *explanation* behind the gas laws. The laws describe what gases do; KMT explains why." },
  { t:"steps", title:"The five postulates", items:[
    { do:"Gases consist of particles in **constant, random motion**.", why:"Explains why gases fill their container." },
    { do:"The **volume of the particles is negligible** compared with the container volume.", why:"Gases are mostly empty space — this is why they compress." },
    { do:"There are **no attractive or repulsive forces** between particles.", why:"Explains Dalton's law: gases ignore each other." },
    { do:"Collisions are **perfectly elastic** — no kinetic energy is lost.", why:"Otherwise a gas would slow down and settle at the bottom." },
    { do:"**Average kinetic energy is proportional to absolute temperature** — and is the same for all gases at the same T.", why:"This is the postulate that connects the microscopic to the macroscopic." }
  ]},
  { t:"eq", hero:true, eq:"KE_{avg} = \\frac{3}{2} R T",
    cap:"Average kinetic energy per mole. It depends on **temperature only** — never on the identity of the gas." },
  { t:"idea", title:"The subtle point that gets tested", x:"At the same temperature, [[H2]] and [[O2]] have the **same average kinetic energy**. But KE = ½mv², so if hydrogen molecules are 16× lighter, they must be moving **4× faster** to have the same energy. Equal energy does not mean equal speed." },
  { t:"eq", hero:true, eq:"u_{rms} = \\sqrt{3RT / M}",
    vars:[["u_{rms}","root-mean-square speed, m/s"],["R","8.314 J/mol·K"],["T","kelvin"],["M","molar mass in **kg/mol**"]],
    cap:"Root-mean-square speed. Note two traps: use **8.314** for R, and convert molar mass to **kilograms** per mole." },
  { t:"warn", x:"For u_rms you must use **R = 8.314 J/mol·K** (because it is an energy relationship) and **M in kg/mol** (because the joule is built from kilograms). Using 0.08206 or g/mol gives an answer that is wrong by orders of magnitude. If your speed comes out around 5 m/s or 15 000 m/s, check these two things first." },
  { t:"fig", v:"maxwellBoltzmann", cap:"Not every molecule moves at the same speed — there is a whole distribution. Raising the temperature flattens and broadens the curve, shifting it right." },
  { t:"p", x:"Read the Maxwell–Boltzmann distribution carefully, because it returns in Chapter 13 for kinetics. Three things to notice: the peak is the **most probable** speed; the curve is **asymmetric** with a long tail to the right; and the **area under each curve is the same**, because the number of molecules has not changed." },
  { t:"ex", label:"Calculating u_rms", q:"Calculate the root-mean-square speed of [[N2]] (28.02 g/mol) at 298 K.",
    steps:[
      { do:"Convert molar mass to kg/mol.", math:"28.02 g/mol = 0.02802 kg/mol" },
      { do:"Use R = 8.314 J/mol·K.", math:"u = \\sqrt{3(8.314)(298)/0.02802}" },
      { do:"Evaluate the numerator.", math:"3(8.314)(298) = 7433" },
      { do:"Divide and take the square root.", math:"\\sqrt{7433/0.02802} = \\sqrt{265{,}300}" },
      { do:"Compute.", math:"= 515 m/s" },
      { do:"Sanity check: gas molecules at room temperature move at roughly the speed of sound.", why:"A few hundred m/s is the right ballpark." }
    ], ans:"515 m/s" }
],
cards:[
  { front:"The five KMT postulates", back:"1) Constant random motion. 2) Particle volume negligible. 3) No intermolecular forces. 4) Elastic collisions. 5) Average KE proportional to absolute T." },
  { front:"Average kinetic energy formula", back:"KE_avg = (3/2)RT per mole. Depends ONLY on temperature, not on the gas's identity." },
  { front:"Do H₂ and O₂ at the same temperature have the same KE? The same speed?", back:"Same average KE, yes. Same speed, no — H₂ is 16× lighter so it moves 4× faster." },
  { front:"Root-mean-square speed formula", back:"u_rms = √(3RT/M), with R = 8.314 J/mol·K and M in kg/mol." },
  { front:"Two unit traps in the u_rms formula", back:"Use R = 8.314 (not 0.08206), and convert molar mass to kg/mol (not g/mol)." },
  { front:"What happens to the Maxwell–Boltzmann curve as T increases?", back:"It flattens, broadens, and shifts right. The area underneath stays the same because the molecule count is unchanged." },
  { front:"Why must collisions be elastic in KMT?", back:"If kinetic energy were lost in collisions, the gas would gradually slow down and settle — which does not happen." }
],
quiz:[
  { q:"At the same temperature, which gas has the highest average kinetic energy?", choices:["H₂","O₂","CO₂","They are all equal"], a:3, why:"Average kinetic energy depends only on temperature: KE = (3/2)RT. The identity of the gas is irrelevant." },
  { q:"At the same temperature, which gas has the highest average **speed**?", choices:["H₂","O₂","CO₂","They are all equal"], a:0, why:"u_rms = √(3RT/M), so speed is inversely related to molar mass. The lightest gas moves fastest." },
  { q:"Doubling the absolute temperature of a gas changes u_rms by a factor of", choices:["2","4","√2","½"], a:2, why:"u_rms ∝ √T, so doubling T multiplies the speed by √2 ≈ 1.41, not by 2." },
  { q:"Which KMT postulate explains why gases are easily compressed?", choices:[
    "Collisions are elastic",
    "Particle volume is negligible compared with container volume",
    "Average KE is proportional to T",
    "Motion is random"
  ], a:1, why:"Most of a gas's volume is empty space, so squeezing it just removes that space." },
  { q:"As temperature increases, the Maxwell–Boltzmann distribution", choices:[
    "gets taller and narrower",
    "shifts left",
    "flattens, broadens, and shifts right",
    "does not change shape"
  ], a:2, why:"More molecules reach high speeds, so the peak drops and the distribution spreads toward higher speeds. Total area is conserved." }
],
problems:[
  { q:"Calculate the **root-mean-square speed** (m/s) of [[He]] (4.003 g/mol) at 300. K.",
    answer:1368, unit:"m/s", tol:0.03,
    hint:"Convert to kg/mol: 0.004003. Use R = 8.314.",
    solution:[
      { do:"Convert molar mass.", math:"4.003 g/mol = 0.004003 kg/mol" },
      { do:"Substitute into u = √(3RT/M).", math:"u = \\sqrt{3(8.314)(300.)/0.004003}" },
      { do:"Numerator.", math:"3(8.314)(300.) = 7483" },
      { do:"Divide and take the root.", math:"\\sqrt{1{,}869{,}600} = 1368 m/s" }
    ] },
  { q:"What is the **average kinetic energy** (J/mol) of any ideal gas at 298 K?",
    answer:3716, unit:"J/mol", tol:0.02,
    hint:"KE = (3/2)RT with R = 8.314.",
    solution:[
      { do:"Apply the formula.", math:"KE = (3/2)(8.314)(298)" },
      { do:"Compute.", math:"= 1.5 \\times 2477.6 = 3716 J/mol" },
      { do:"Note this is the same for every gas at this temperature.", why:"KE depends only on T." }
    ] }
]
},

/* ---------------- 6.7 ---------------- */
{
id:"6.7", title:"Diffusion and Effusion",
objectives:["Distinguish diffusion from effusion","Apply Graham's law","Relate rates to molar masses"],
blocks:[
  { t:"defs", items:[
    ["Diffusion","The gradual **mixing** of one gas through another. Why you smell perfume from across a room."],
    ["Effusion","Escape of gas through a **tiny hole** into a vacuum. Why a helium balloon deflates faster than an air-filled one."]
  ]},
  { t:"eq", hero:true, eq:"rate_1 / rate_2 = \\sqrt{M_2 / M_1}",
    cap:"**Graham's law.** Note that the molar masses are **inverted** relative to the rates — the lighter gas is faster." },
  { t:"warn", title:"The inversion is the whole trick", x:"Rate₁ over rate₂ equals the square root of **M₂ over M₁**. The subscripts flip. If you write them the same way round, you will conclude that heavy gases move faster, which is exactly backwards. Sanity check every answer: **lighter gas must come out faster**." },
  { t:"p", x:"Graham's law follows directly from u_rms = √(3RT/M). At the same temperature the 3RT is identical for both gases, so speeds compare purely by √(1/M)." },
  { t:"ex", label:"Comparing effusion rates", q:"How much faster does [[He]] (4.003 g/mol) effuse than [[O2]] (32.00 g/mol)?",
    steps:[
      { do:"Set up Graham's law with helium as gas 1.", math:"rate_{He}/rate_{O_2} = \\sqrt{M_{O_2}/M_{He}}" },
      { do:"Substitute — note the masses are inverted.", math:"= \\sqrt{32.00/4.003}" },
      { do:"Compute.", math:"= \\sqrt{7.994} = 2.83" },
      { do:"Sanity check: helium is much lighter, so it should be faster.", why:"A result above 1 confirms the setup." }
    ], ans:"He effuses 2.83 times faster" },
  { t:"ex", label:"Finding an unknown molar mass", q:"An unknown gas effuses 0.500 times as fast as [[H2]] (2.016 g/mol). What is its molar mass?",
    steps:[
      { do:"Write Graham's law with the unknown as gas 1.", math:"rate_x/rate_{H_2} = \\sqrt{M_{H_2}/M_x} = 0.500" },
      { do:"Square both sides.", math:"M_{H_2}/M_x = 0.250" },
      { do:"Solve for the unknown molar mass.", math:"M_x = 2.016/0.250" },
      { do:"Compute.", math:"= 8.06 g/mol" }
    ], ans:"8.06 g/mol" },
  { t:"tip", x:"Effusion rate, molecular speed, and *inverse* of effusion **time** all follow the same square-root relationship. If a problem gives you times instead of rates, remember that a slower gas takes **longer** — so rate₁/rate₂ = time₂/time₁." }
],
cards:[
  { front:"Diffusion vs effusion", back:"**Diffusion**: gases gradually mixing through one another. **Effusion**: gas escaping through a tiny hole into a vacuum." },
  { front:"Graham's law", back:"rate₁/rate₂ = √(M₂/M₁). The molar masses are INVERTED relative to the rates." },
  { front:"Which gas effuses faster, and why?", back:"The lighter one. From u_rms = √(3RT/M), lower molar mass means higher speed at the same temperature." },
  { front:"How do rate and time relate in effusion problems?", back:"They are inverses: rate₁/rate₂ = time₂/time₁. A slower gas takes longer." },
  { front:"Why does a helium balloon deflate faster than an air-filled one?", back:"Helium is much lighter, so it effuses through the tiny pores in the balloon roughly 2.7× faster than nitrogen and oxygen." }
],
quiz:[
  { q:"Which gas effuses fastest at a given temperature?", choices:["Cl₂","O₂","N₂","CH₄"], a:3, why:"CH₄ has the smallest molar mass (16.04 g/mol), so by Graham's law it is the fastest." },
  { q:"Gas A effuses 4 times faster than gas B. The ratio M_B/M_A is", choices:["2","4","8","16"], a:3, why:"rate ratio = √(M_B/M_A) = 4, so squaring gives M_B/M_A = 16." },
  { q:"Effusion differs from diffusion in that effusion involves", choices:[
    "gases mixing together",
    "escape through a small opening",
    "a change in temperature",
    "a chemical reaction"
  ], a:1, why:"Effusion is passage through a tiny hole; diffusion is bulk mixing." },
  { q:"[[SO2]] (64.07) and [[O2]] (32.00) are compared. The rate ratio rate(O₂)/rate(SO₂) is closest to", choices:["0.707","1.41","2.00","4.00"], a:1, why:"√(64.07/32.00) = √2.002 = 1.41. Oxygen, being lighter, is about 1.4× faster." }
],
problems:[
  { q:"How many times faster does [[H2]] (2.016 g/mol) effuse than [[N2]] (28.02 g/mol)?",
    answer:3.73, unit:"×", tol:0.03,
    hint:"Graham's law with H₂ as gas 1 — invert the molar masses.",
    solution:[
      { do:"Apply Graham's law.", math:"rate_{H_2}/rate_{N_2} = \\sqrt{28.02/2.016}" },
      { do:"Divide.", math:"= \\sqrt{13.90}" },
      { do:"Take the root.", math:"= 3.73" }
    ] },
  { q:"An unknown gas effuses at 1/3 the rate of [[He]] (4.003 g/mol). What is its **molar mass** in g/mol?",
    answer:36.0, unit:"g/mol", tol:0.04,
    hint:"Set rate_x/rate_He = 1/3 = √(M_He/M_x), then square.",
    solution:[
      { do:"Write Graham's law.", math:"1/3 = \\sqrt{4.003/M_x}" },
      { do:"Square both sides.", math:"1/9 = 4.003/M_x" },
      { do:"Solve.", math:"M_x = 9 \\times 4.003 = 36.0 g/mol" }
    ] }
]
},

/* ---------------- 6.8 ---------------- */
{
id:"6.8", title:"Deviations from Ideal Behavior",
objectives:["Explain why real gases deviate from ideal behavior","Identify conditions where deviations are largest","Interpret the van der Waals equation"],
blocks:[
  { t:"p", x:"Two KMT postulates are convenient fictions: that molecules have **no volume**, and that they exert **no forces** on each other. Both are close enough to true under ordinary conditions. Both fail when you push a gas hard." },
  { t:"fig", v:"realVsIdeal", cap:"For an ideal gas PV/nRT is exactly 1 at all pressures. Real gases dip below (attractions dominate) then rise above (molecular volume dominates)." },
  { t:"table", cap:"The two failures and what each does", head:["Assumption that fails","When it matters","Effect on PV/nRT"], rows:[
    ["Molecules **attract** each other","**High pressure**, **low temperature** — molecules are close and slow","Attractions pull molecules back from the walls, so measured P is **too low** → ratio dips **below 1**"],
    ["Molecules **occupy volume**","**Very high pressure** — molecules take up a real fraction of the container","Free volume is less than V, so the ratio rises **above 1**"]
  ]},
  { t:"idea", title:"When does a gas behave ideally?", x:"**Low pressure and high temperature.** Low pressure keeps molecules far apart, so both their volume and their attractions are negligible. High temperature gives them enough kinetic energy to blow past any attraction. Conversely, deviations are worst at **high pressure and low temperature** — which is exactly the region where gases liquefy." },
  { t:"p", x:"Which gases deviate most? Those with **strong intermolecular forces** and **large molecular size**. [[H2]] and [[He]] are nearly ideal — small, light, and barely attracted to anything. [[CO2]], [[NH3]], and [[H2O]] deviate substantially because they are larger and strongly attracting." },
  { t:"eq", hero:true, eq:"(P + a n^2/V^2)(V - nb) = nRT",
    vars:[["a","corrects for intermolecular attraction"],["b","corrects for molecular volume"]],
    cap:"The **van der Waals equation** — the ideal gas law with a patch for each failed assumption." },
  { t:"steps", title:"Reading the van der Waals corrections", items:[
    { do:"The **a** term is **added to P**.", why:"Attractions make the measured pressure lower than ideal, so you add a correction back on. Larger a means stronger intermolecular forces." },
    { do:"The **b** term is **subtracted from V**.", why:"Molecules occupy space, so the free volume available is less than the container volume. Larger b means bigger molecules." },
    { do:"As pressure drops toward zero, both corrections vanish.", why:"The equation collapses back to PV = nRT, as it should." }
  ]},
  { t:"exam", x:"A frequent exam question asks which of several gases behaves *most* ideally. Look for the smallest, lightest, least polar molecule — usually helium or hydrogen. The *least* ideal is the largest or most polar, often water, ammonia, or CO₂." }
],
cards:[
  { front:"Which two KMT assumptions fail for real gases?", back:"That molecules have no volume, and that there are no intermolecular attractions." },
  { front:"When do gases behave most ideally?", back:"Low pressure and high temperature — molecules are far apart and moving fast enough to ignore attractions." },
  { front:"When do gases deviate most?", back:"High pressure and low temperature — close together and slow, which is the region approaching liquefaction." },
  { front:"Why does PV/nRT dip below 1?", back:"Intermolecular attractions pull molecules away from the walls, lowering the measured pressure below the ideal prediction." },
  { front:"Why does PV/nRT rise above 1 at very high pressure?", back:"The molecules' own volume becomes significant, so the free space is less than the container volume." },
  { front:"The van der Waals equation", back:"(P + an²/V²)(V − nb) = nRT. The **a** term corrects for attraction (added to P); the **b** term corrects for molecular volume (subtracted from V)." },
  { front:"Which gases are nearly ideal, and which deviate most?", back:"Nearly ideal: He, H₂ (small, light, weak forces). Most deviant: H₂O, NH₃, CO₂ (large or strongly attracting)." }
],
quiz:[
  { q:"Real gases behave most like ideal gases at", choices:["high P and low T","low P and high T","high P and high T","low P and low T"], a:1, why:"Low pressure keeps molecules far apart (volume and attractions negligible); high temperature gives them energy to overcome attractions." },
  { q:"In the van der Waals equation, the constant **a** corrects for", choices:["molecular volume","intermolecular attractions","temperature error","the number of moles"], a:1, why:"The a term is added to pressure because attractions reduce the measured pressure below ideal. The b term handles volume." },
  { q:"Which gas would you expect to behave **least** ideally?", choices:["He","Ne","H₂","NH₃"], a:3, why:"Ammonia is polar and hydrogen-bonds strongly, so intermolecular attractions are large. The noble gases and H₂ are nearly ideal." },
  { q:"At moderately high pressure, PV/nRT for CO₂ drops below 1 because", choices:[
    "the molecules occupy significant volume",
    "attractions between molecules reduce the pressure exerted on the walls",
    "the temperature has fallen",
    "CO₂ decomposes"
  ], a:1, why:"A molecule about to hit the wall is tugged back by its neighbors, so it strikes with less force than ideal theory predicts." },
  { q:"The **b** constant in the van der Waals equation is subtracted from V because", choices:[
    "gases contract when cooled",
    "the molecules themselves occupy space, reducing the free volume",
    "pressure reduces volume",
    "moles are conserved"
  ], a:1, why:"V in the ideal gas law is meant to be the free space available for motion, which is the container volume minus the space the molecules occupy." }
],
problems:[]
}

]});
