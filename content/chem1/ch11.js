/* Chapter 11 — Liquids and Solids */
CT.chapter({
id: 11, course: 1,
title: "Liquids and Solids",
blurb: "Intermolecular forces explain boiling points, viscosity, surface tension, and why water behaves so strangely. This chapter closes Chem 1 and sets up solutions in Chem 2.",
sections: [

/* ---------------- 11.1 ---------------- */
{
id:"11.1", title:"Kinetic Molecular Theory and Intermolecular Forces",
objectives:["Relate physical state to the strength of intermolecular forces","Identify the types of intermolecular forces","Rank IMF strength"],
blocks:[
  { t:"table", cap:"What determines physical state", center:true,
    head:["State","Kinetic energy vs attraction","Volume and shape","Compressibility"], rows:[
    ["**solid**","KE ≪ attraction","definite both","nearly none"],
    ["**liquid**","KE ≈ attraction","definite volume, takes shape","nearly none"],
    ["**gas**","KE ≫ attraction","takes both from container","easily compressed"]
  ]},
  { t:"idea", title:"State is a tug of war", x:"Every substance is a contest between **kinetic energy** (which scatters particles) and **intermolecular attraction** (which holds them together). Heating adds kinetic energy; strong IMFs strengthen the attraction. Whichever wins determines the state. This one framing explains every phase change in the chapter." },
  { t:"warn", title:"Intramolecular vs intermolecular", x:"**Intra**molecular forces are the covalent bonds *inside* a molecule (~400 kJ/mol). **Inter**molecular forces act *between* separate molecules (~0.05–40 kJ/mol) — roughly ten to a hundred times weaker. Boiling water breaks **intermolecular** forces only; every [[H2O]] molecule stays intact. Getting these two confused is the most consequential error in the chapter." },
  { t:"fig", v:"imfLadder", cap:"The intermolecular forces, strongest to weakest. Every molecule has dispersion forces; only some have the others." },
  { t:"defs", cap:"The four forces in detail", items:[
    ["London dispersion forces (LDF)","Present in **every** molecule. Electrons momentarily bunch to one side, creating a temporary dipole that induces one in a neighbor. Strength grows with the number of electrons — so with molar mass and molecular size."],
    ["Dipole–dipole","Between **permanent dipoles** in polar molecules. The δ+ of one aligns with the δ− of another."],
    ["Hydrogen bonding","A specially strong dipole–dipole interaction. Requires **H bonded directly to N, O, or F** on one molecule and a lone pair on N, O, or F on the other."],
    ["Ion–dipole","Between an ion and a polar molecule. The strongest of the group — this is what dissolves salts in water."]
  ]},
  { t:"warn", title:"The hydrogen bonding rule is strict", x:"Hydrogen bonding requires H bonded to **N, O, or F** — nothing else. [[CH4]] has hydrogens but no H-bonding, because carbon is not electronegative enough. [[HCl]] has no H-bonding either, despite being polar; chlorine does not qualify. Only N, O, F." },
  { t:"steps", title:"Identifying the forces in a substance", items:[
    { do:"**Is it ionic?** If so, ion–ion forces dominate (very strong, high melting point).", why:"Handled by lattice energy in Chapter 9." },
    { do:"**Does it have H bonded to N, O, or F?** If yes, hydrogen bonding.", why:"Check the actual bond, not just the presence of those elements." },
    { do:"**Is the molecule polar?** If yes, dipole–dipole.", why:"Use the Chapter 10 shape-and-cancellation test." },
    { do:"**Always add London dispersion.** Every substance has it.", why:"For large nonpolar molecules it can be the dominant force." }
  ]},
  { t:"tip", title:"When dispersion beats hydrogen bonding", x:"Do not assume H-bonding always wins. [[I2]] is nonpolar with only dispersion forces, yet it is a **solid** at room temperature while water is a liquid — because iodine has so many electrons that its dispersion forces are enormous. Compare total IMF strength, not just the strongest category present." }
],
cards:[
  { front:"What determines whether a substance is solid, liquid, or gas?", back:"The balance between kinetic energy and intermolecular attraction. Solid: KE ≪ attraction. Liquid: KE ≈ attraction. Gas: KE ≫ attraction." },
  { front:"Intramolecular vs intermolecular forces", back:"**Intra**: covalent bonds inside a molecule (~400 kJ/mol). **Inter**: forces between molecules (~0.05–40 kJ/mol). Boiling breaks only intermolecular forces." },
  { front:"Rank the intermolecular forces strongest to weakest", back:"Ion–dipole > hydrogen bonding > dipole–dipole > London dispersion." },
  { front:"Which force does every molecule have?", back:"London dispersion. It arises from momentary electron imbalances and is present universally." },
  { front:"What determines London dispersion strength?", back:"The number of electrons — so it grows with molar mass and molecular size. Larger, heavier molecules have stronger dispersion." },
  { front:"What are the exact requirements for hydrogen bonding?", back:"H bonded directly to N, O, or F, plus a lone pair on N, O, or F nearby. No other elements qualify." },
  { front:"Does CH₄ hydrogen bond? Does HCl?", back:"Neither. CH₄ has H on carbon (not electronegative enough); HCl has H on chlorine, which does not qualify. Only N, O, F." },
  { front:"Why is I₂ a solid while H₂O is a liquid?", back:"Iodine has enough electrons that its dispersion forces exceed water's hydrogen bonding. Compare total IMF strength, not just the category." }
],
quiz:[
  { q:"Which substance exhibits **hydrogen bonding**?", choices:["CH₄","HCl","NH₃","CO₂"], a:2, why:"Ammonia has H bonded directly to nitrogen. HCl is polar but chlorine does not qualify; CH₄ and CO₂ have neither the right bond nor a permanent dipole." },
  { q:"Boiling water breaks", choices:[
    "the covalent O–H bonds",
    "the hydrogen bonds between molecules",
    "both covalent and hydrogen bonds",
    "the oxygen nucleus"
  ], a:1, why:"Only intermolecular forces are overcome. Each H₂O molecule remains chemically intact in the vapor." },
  { q:"Which force is present in **all** substances?", choices:["hydrogen bonding","dipole–dipole","London dispersion","ion–dipole"], a:2, why:"Momentary electron fluctuations occur in every atom and molecule, so dispersion is universal." },
  { q:"London dispersion forces increase with", choices:["decreasing molar mass","increasing number of electrons","increasing polarity only","decreasing size"], a:1, why:"More electrons means a more polarizable electron cloud and larger temporary dipoles." },
  { q:"The strongest intermolecular force listed is", choices:["London dispersion","dipole–dipole","hydrogen bonding","ion–dipole"], a:3, why:"Ion–dipole involves a full charge interacting with a partial charge, making it the strongest — it is what dissolves ionic salts in water." },
  { q:"[[CCl4]] is nonpolar. Its only intermolecular force is", choices:["hydrogen bonding","dipole–dipole","London dispersion","ion–dipole"], a:2, why:"Nonpolar molecules have no permanent dipole, so dispersion is all that remains. CCl₄'s many electrons make those forces substantial." }
],
problems:[
  { q:"Which has the higher boiling point, [[CH4]] or [[H2O]]? Answer with the **formula**.",
    answer:["H2O","h2o","water"], kind:"text",
    hint:"Compare the intermolecular forces present in each.",
    solution:"Water hydrogen bonds (H bonded to O); methane has only weak dispersion forces and few electrons. Water boils at 100 °C while methane boils at −162 °C — a difference of over 260 degrees despite similar molar masses." },
  { q:"Rank by increasing boiling point: [[He]], [[Ne]], [[Ar]]. Which has the **highest** boiling point?",
    answer:["Ar","argon"], kind:"text",
    hint:"All are nonpolar noble gases, so only dispersion forces matter.",
    solution:"All three have only London dispersion forces, so the one with the most electrons wins. Argon (18 e⁻) > neon (10 e⁻) > helium (2 e⁻). Boiling points: He −269 °C, Ne −246 °C, Ar −186 °C." }
]
},

/* ---------------- 11.2 ---------------- */
{
id:"11.2", title:"Phase Changes",
objectives:["Name the phase transitions and their enthalpies","Interpret a heating curve","Calculate energy for heating and phase changes"],
blocks:[
  { t:"table", cap:"The six phase changes", center:true,
    head:["Change","Name","Energy","ΔH sign"], rows:[
    ["solid → liquid","**melting** (fusion)","absorbed","+"],
    ["liquid → gas","**vaporization**","absorbed","+"],
    ["solid → gas","**sublimation**","absorbed","+"],
    ["liquid → solid","**freezing**","released","−"],
    ["gas → liquid","**condensation**","released","−"],
    ["gas → solid","**deposition**","released","−"]
  ]},
  { t:"idea", x:"Anything moving **toward the gas phase** absorbs energy (you must pull molecules apart against their attractions). Anything moving **toward the solid phase** releases it. Forward and reverse have equal magnitude and opposite sign: ΔH_freezing = −ΔH_fusion." },
  { t:"fig", v:"heatingCurve", cap:"A heating curve. The sloped segments raise temperature; the flat plateaus change phase at constant temperature." },
  { t:"warn", title:"Why the plateaus are flat", x:"During a phase change the **temperature does not change**, even though you keep adding heat. All the energy goes into breaking intermolecular forces rather than speeding molecules up. This is why an ice-water mixture stays at exactly 0 °C until every last ice cube has melted." },
  { t:"h", x:"Calculating total energy" },
  { t:"table", cap:"Two different equations for two different segments", head:["Segment","Equation","What is happening"], rows:[
    ["**Sloped** (heating within one phase)","q = m c ΔT","temperature rises, phase constant"],
    ["**Flat** (phase change)","q = n ΔH_phase  or  q = m × (ΔH per gram)","phase changes, temperature constant"]
  ]},
  { t:"ex", label:"Multi-step heating problem", q:"How much energy is needed to convert 36.0 g of ice at −10.0 °C into water at 25.0 °C? (c_ice = 2.09, c_water = 4.184 J/g·°C; ΔH_fus = 6.01 kJ/mol; molar mass 18.02 g/mol)",
    steps:[
      { do:"Break the process into segments. There are three.", why:"Warm the ice, melt it, then warm the water." },
      { do:"**Step 1** — warm ice from −10.0 to 0 °C.", math:"q_1 = (36.0)(2.09)(10.0) = 752 J" },
      { do:"**Step 2** — melt the ice at 0 °C. Convert to moles first.", math:"n = 36.0/18.02 = 1.998 mol \\\\ q_2 = (1.998)(6010) = 12{,}010 J" },
      { do:"**Step 3** — warm the water from 0 to 25.0 °C.", math:"q_3 = (36.0)(4.184)(25.0) = 3766 J" },
      { do:"Add all three.", math:"752 + 12{,}010 + 3766 = 16{,}528 J" },
      { do:"Convert to kJ.", math:"= 16.5 kJ" },
      { do:"Notice that melting alone took about 73% of the total energy.", why:"Phase changes dominate these problems — that is the point of the exercise." }
    ], ans:"16.5 kJ" },
  { t:"tip", title:"How to avoid missing a step", x:"Sketch the heating curve before calculating and mark every segment you must cross. Each **slope** needs a q = mcΔT and each **plateau** needs a q = nΔH. Count the segments, then do that many calculations. Missing a segment is the most common error in these problems." },
  { t:"p", x:"**ΔH_vap is always much larger than ΔH_fus** for the same substance. For water: 40.7 kJ/mol to vaporize versus 6.01 kJ/mol to melt. Melting only loosens molecules enough to flow past one another; vaporizing separates them completely." }
],
cards:[
  { front:"Name all six phase changes", back:"Melting (fusion), vaporization, sublimation (all absorb energy) · freezing, condensation, deposition (all release it)." },
  { front:"Which phase changes absorb energy?", back:"Those moving toward the gas phase: melting, vaporization, sublimation. All have positive ΔH." },
  { front:"Why is temperature constant during a phase change?", back:"All added energy goes into breaking intermolecular forces rather than increasing molecular speed." },
  { front:"Which equation for sloped vs flat segments of a heating curve?", back:"**Sloped**: q = mcΔT (temperature changes). **Flat**: q = nΔH_phase (phase changes)." },
  { front:"Why is ΔH_vap much larger than ΔH_fus?", back:"Melting only loosens molecules enough to flow; vaporizing separates them completely. For water: 40.7 vs 6.01 kJ/mol." },
  { front:"Relationship between ΔH_fusion and ΔH_freezing", back:"Equal magnitude, opposite sign. ΔH_freezing = −ΔH_fusion." },
  { front:"How do you avoid missing steps in a heating curve problem?", back:"Sketch the curve and count the segments. Each slope needs a q = mcΔT, each plateau needs a q = nΔH." }
],
quiz:[
  { q:"Which process **releases** energy?", choices:["melting","vaporization","condensation","sublimation"], a:2, why:"Condensation moves gas to liquid — toward the more ordered state — so energy is released and ΔH is negative." },
  { q:"During melting, the temperature of an ice-water mixture", choices:["increases steadily","decreases","stays constant at 0 °C","fluctuates"], a:2, why:"All added heat goes into overcoming hydrogen bonds, not into raising kinetic energy, until the last ice melts." },
  { q:"For a given substance, which is generally larger?", choices:["ΔH_fusion","ΔH_vaporization","they are equal","depends on pressure"], a:1, why:"Vaporization requires fully separating molecules; melting only loosens them. Water: 40.7 vs 6.01 kJ/mol." },
  { q:"Dry ice going directly from solid to gas is called", choices:["melting","sublimation","deposition","condensation"], a:1, why:"Solid to gas without passing through liquid is sublimation. CO₂ does this at 1 atm because its triple point is above atmospheric pressure." },
  { q:"On a heating curve, a **flat plateau** represents", choices:[
    "heating within a single phase",
    "a phase change at constant temperature",
    "cooling",
    "a chemical reaction"
  ], a:1, why:"Flat means temperature constant while heat is still being added — the signature of a phase transition." },
  { q:"If ΔH_fusion of a substance is +8.0 kJ/mol, its ΔH_freezing is", choices:["+8.0 kJ/mol","−8.0 kJ/mol","+16.0 kJ/mol","0"], a:1, why:"Reverse processes have equal magnitude and opposite sign." }
],
problems:[
  { q:"How much energy (in kJ) is required to melt 50.0 g of ice at 0 °C? (ΔH_fus = 6.01 kJ/mol, molar mass 18.02 g/mol)",
    answer:16.7, unit:"kJ", tol:0.03,
    hint:"Convert grams to moles, then multiply by the molar enthalpy of fusion.",
    solution:[
      { do:"Convert to moles.", math:"50.0/18.02 = 2.775 mol" },
      { do:"Multiply by ΔH_fus.", math:"2.775 \\times 6.01 = 16.7 kJ" }
    ] },
  { q:"How much energy (in kJ) is needed to vaporize 25.0 g of water at 100 °C? (ΔH_vap = 40.7 kJ/mol, molar mass 18.02 g/mol)",
    answer:56.5, unit:"kJ", tol:0.03,
    hint:"Same approach — moles times the molar enthalpy of vaporization.",
    solution:[
      { do:"Convert to moles.", math:"25.0/18.02 = 1.387 mol" },
      { do:"Multiply.", math:"1.387 \\times 40.7 = 56.5 kJ" },
      { do:"Compare: melting the same mass would take only 8.3 kJ.", why:"Vaporization is far more expensive energetically." }
    ] },
  { q:"How much total energy (in kJ) converts 18.0 g of water at 100 °C into steam at 110 °C? (ΔH_vap = 40.7 kJ/mol, c_steam = 2.03 J/g·°C, molar mass 18.02 g/mol)",
    answer:41.0, unit:"kJ", tol:0.03,
    hint:"Two segments: vaporize at 100 °C, then heat the steam.",
    solution:[
      { do:"Step 1 — vaporize. Convert to moles.", math:"n = 18.0/18.02 = 0.9989 mol \\\\ q_1 = 0.9989 \\times 40.7 = 40.65 kJ" },
      { do:"Step 2 — heat the steam by 10.0 °C.", math:"q_2 = (18.0)(2.03)(10.0) = 365 J = 0.365 kJ" },
      { do:"Add.", math:"40.65 + 0.365 = 41.0 kJ" }
    ] }
]
},

/* ---------------- 11.3 ---------------- */
{
id:"11.3", title:"Phase Diagrams",
objectives:["Read a phase diagram","Identify triple point and critical point","Explain water's unusual phase diagram"],
blocks:[
  { t:"p", x:"A **phase diagram** maps which phase is stable at any combination of temperature and pressure. The lines are the conditions where two phases coexist in equilibrium." },
  { t:"fig", v:"phaseDiagram", opts:{which:"H2O"}, cap:"Water's phase diagram. Note the fusion line tilts to the LEFT — this is nearly unique." },
  { t:"defs", items:[
    ["Triple point","The single T and P where solid, liquid, and gas all coexist in equilibrium. For water: 0.0098 °C and 4.58 torr."],
    ["Critical point","Above this temperature and pressure the liquid and gas become indistinguishable, forming a **supercritical fluid**. No amount of pressure will liquefy a gas above its critical temperature."],
    ["Normal melting point","Where the fusion line crosses 1 atm."],
    ["Normal boiling point","Where the vaporization line crosses 1 atm."]
  ]},
  { t:"steps", title:"Reading a phase diagram", items:[
    { do:"Locate your (T, P) point.", why:"Temperature on the x-axis, pressure on the y." },
    { do:"See which region it falls in: solid (upper left), liquid (upper middle), gas (lower right).", why:"High pressure and low temperature favor solid; low pressure and high temperature favor gas." },
    { do:"Moving **across a line** means a phase change.", why:"Draw the path and note every line you cross." },
    { do:"Moving **along a line** means two phases coexist.", why:"That is an equilibrium condition." }
  ]},
  { t:"h", x:"Why water is the exception" },
  { t:"warn", title:"The negative slope of water's fusion line", x:"For almost every substance the solid–liquid line tilts **right** (positive slope), because the solid is denser than the liquid. Water's tilts **left** (negative slope) because **ice is LESS dense than liquid water** — hydrogen bonding forces an open hexagonal structure with empty space in it." },
  { t:"p", x:"The consequence: **increasing pressure on ice melts it**. This is why ice floats, why lakes freeze from the top down (allowing fish to survive winter), and why an ice skate glides — the pressure of the blade briefly melts a lubricating layer." },
  { t:"fig", v:"phaseDiagram", opts:{which:"CO2"}, cap:"Carbon dioxide for comparison. Its triple point is above 1 atm, so CO₂ sublimes rather than melting at ordinary pressure." },
  { t:"idea", title:"Why dry ice sublimes", x:"CO₂'s triple point is at **5.1 atm**. At 1 atm you are entirely below the triple point pressure, so there is no liquid region to pass through — the solid goes directly to gas. That is exactly what makes dry ice useful: it disappears without leaving a puddle." }
],
cards:[
  { front:"What does a phase diagram show?", back:"Which phase is stable at each combination of temperature and pressure. Lines mark where two phases coexist." },
  { front:"Define the **triple point**", back:"The unique T and P where solid, liquid, and gas coexist in equilibrium. For water: 0.0098 °C, 4.58 torr." },
  { front:"Define the **critical point**", back:"Above this T and P, liquid and gas become indistinguishable (supercritical fluid). Above the critical temperature no pressure will liquefy the gas." },
  { front:"Why does water's fusion line have a negative slope?", back:"Ice is LESS dense than liquid water, because hydrogen bonding forces an open hexagonal structure. So increasing pressure melts ice." },
  { front:"Consequences of ice being less dense than water", back:"Ice floats, lakes freeze from the top down (protecting aquatic life), and pressure can melt ice." },
  { front:"Why does dry ice sublime at 1 atm?", back:"CO₂'s triple point is at 5.1 atm. At 1 atm you are below it entirely, so there is no liquid region — solid goes straight to gas." },
  { front:"How do you find the normal boiling point on a phase diagram?", back:"Where the liquid–gas line crosses 1 atm." }
],
quiz:[
  { q:"At the **triple point**", choices:[
    "only solid and liquid coexist",
    "solid, liquid, and gas all coexist",
    "the substance becomes supercritical",
    "the substance decomposes"
  ], a:1, why:"The triple point is the unique condition where all three phases are simultaneously in equilibrium." },
  { q:"Water's solid–liquid line has a **negative** slope because", choices:[
    "water has a high boiling point",
    "ice is less dense than liquid water",
    "water is polar",
    "water has a low critical point"
  ], a:1, why:"The open hydrogen-bonded structure of ice makes it less dense, so pressure favors the liquid — giving the leftward tilt." },
  { q:"Above the **critical temperature**, a gas", choices:[
    "always liquefies",
    "cannot be liquefied by pressure alone",
    "becomes a solid",
    "decomposes"
  ], a:1, why:"Beyond the critical point liquid and gas are indistinguishable, so no amount of compression produces a distinct liquid phase." },
  { q:"Dry ice sublimes at room conditions because CO₂'s triple point pressure is", choices:[
    "below 1 atm",
    "above 1 atm, at 5.1 atm",
    "exactly 1 atm",
    "at 0 K"
  ], a:1, why:"At 1 atm you are below the triple point pressure entirely, so the liquid region is never accessible." },
  { q:"Increasing pressure on ice at −1 °C will", choices:["freeze it harder","melt it","sublime it","have no effect"], a:1, why:"Because of the negative slope of water's fusion line, crossing it by raising pressure takes you into the liquid region." }
],
problems:[]
},

/* ---------------- 11.4 ---------------- */
{
id:"11.4", title:"Attractions and Physical Properties",
objectives:["Relate IMF strength to boiling point, viscosity, and surface tension","Explain vapor pressure","Compare substances by their intermolecular forces"],
blocks:[
  { t:"table", cap:"How IMF strength shows up in measurable properties", center:true,
    head:["Property","Stronger IMFs mean…","Why"], rows:[
    ["Boiling point","**higher**","more energy needed to separate molecules"],
    ["Melting point","**higher**","more energy needed to disrupt the solid"],
    ["Viscosity","**higher**","molecules resist flowing past one another"],
    ["Surface tension","**higher**","surface molecules pulled inward more strongly"],
    ["Vapor pressure","**LOWER**","fewer molecules can escape into the gas phase"],
    ["Volatility","**LOWER**","evaporates less readily"]
  ]},
  { t:"warn", x:"**Vapor pressure runs opposite to every other property in that table.** Strong forces hold molecules in the liquid, so fewer escape and the vapor pressure is low. If you remember one thing, remember this inversion — exam questions target it." },
  { t:"fig", v:"vaporPressure", cap:"Vapor pressure rises with temperature. Boiling occurs where the curve crosses the external pressure." },
  { t:"defs", items:[
    ["Vapor pressure","The pressure of vapor above a liquid at equilibrium. Depends on temperature and on IMF strength — never on the amount of liquid."],
    ["Volatile","Having a high vapor pressure; evaporates readily. Weak IMFs."],
    ["Boiling point","The temperature where vapor pressure equals the external pressure."],
    ["Normal boiling point","The boiling point at exactly 1 atm."]
  ]},
  { t:"idea", title:"Why boiling point depends on altitude", x:"Boiling happens when vapor pressure **equals the external pressure**. In Denver the air pressure is about 0.83 atm, so water only needs to reach roughly 95 °C to boil. That is why cooking instructions call for longer times at altitude — the water is boiling but cooler." },
  { t:"fig", v:"hydrogenBond", cap:"The hydrogen bond in water. Two molecules, one δ+ hydrogen, one δ− oxygen lone pair." },
  { t:"h", x:"Water's anomalies, all from hydrogen bonding" },
  { t:"table", center:true, head:["Property","Water's value","What you would expect","Consequence"], rows:[
    ["boiling point","100 °C","about −80 °C for its molar mass","liquid at Earth's temperatures"],
    ["specific heat","4.184 J/g·°C","much lower","moderates climate, regulates body temperature"],
    ["ΔH_vap","40.7 kJ/mol","much lower","sweating cools you efficiently"],
    ["surface tension","very high","lower","capillary action moves water up plants"],
    ["density of solid","less than liquid","greater","ice floats; lakes freeze top-down"]
  ]},
  { t:"p", x:"Every one of those anomalies traces back to hydrogen bonding. Water is small enough that its molecules pack closely and each one can form up to **four** hydrogen bonds — two through its hydrogens and two through its lone pairs. That dense network is what makes water behave like a much heavier substance." },
  { t:"tip", title:"How to compare two substances", x:"Ask in order: (1) Is either ionic? Ionic wins on melting point by a wide margin. (2) Does either hydrogen bond? (3) Is either polar? (4) If they are in the same category, the one with **more electrons** (higher molar mass) has stronger dispersion and wins. Most comparison questions resolve at step 2 or 4." }
],
cards:[
  { front:"How do stronger IMFs affect boiling point, viscosity, and surface tension?", back:"All three increase. More energy or force is needed to separate or move molecules past each other." },
  { front:"How do stronger IMFs affect vapor pressure?", back:"They LOWER it — this is the one property that runs opposite. Fewer molecules can escape into the gas phase." },
  { front:"Define **vapor pressure**", back:"The equilibrium pressure of vapor above a liquid. Depends on temperature and IMF strength, never on the amount of liquid." },
  { front:"What is boiling, precisely?", back:"The point where a liquid's vapor pressure equals the external pressure. The normal boiling point is at 1 atm." },
  { front:"Why does water boil below 100 °C at altitude?", back:"Lower atmospheric pressure means the vapor pressure reaches it at a lower temperature. In Denver water boils near 95 °C." },
  { front:"What does **volatile** mean?", back:"High vapor pressure, evaporates readily. Volatile substances have weak intermolecular forces." },
  { front:"Name five anomalies of water caused by hydrogen bonding", back:"High boiling point, high specific heat, high ΔH_vap, high surface tension, and solid less dense than liquid." },
  { front:"How many hydrogen bonds can one water molecule form?", back:"Up to four — two through its hydrogens and two through its oxygen lone pairs. This dense network causes water's anomalies." },
  { front:"Order of questions when comparing two substances' boiling points", back:"1) Ionic? 2) Hydrogen bonding? 3) Polar? 4) If tied, more electrons wins on dispersion." }
],
quiz:[
  { q:"A liquid with **strong** intermolecular forces will have", choices:[
    "high vapor pressure and low boiling point",
    "low vapor pressure and high boiling point",
    "low vapor pressure and low boiling point",
    "high vapor pressure and high boiling point"
  ], a:1, why:"Strong forces hold molecules in the liquid: fewer escape (low vapor pressure) and more energy is needed to boil (high boiling point)." },
  { q:"Which substance is most **volatile**?", choices:["H₂O","C₂H₅OH (ethanol)","(C₂H₅)₂O (diethyl ether)","glycerol"], a:2, why:"Diethyl ether cannot hydrogen bond (no O–H), so it has the weakest IMFs of these and the highest vapor pressure." },
  { q:"Water boils at a **lower** temperature in Denver because", choices:[
    "the water is purer",
    "atmospheric pressure is lower there",
    "the air is drier",
    "gravity is weaker"
  ], a:1, why:"Boiling occurs when vapor pressure matches external pressure. Lower external pressure is reached at a lower temperature." },
  { q:"Ice floats because", choices:[
    "it is colder",
    "hydrogen bonding forces an open structure, making solid water less dense",
    "it contains air bubbles",
    "it has a lower molar mass"
  ], a:1, why:"The hexagonal hydrogen-bonded lattice of ice has empty space in it, making the solid about 9% less dense than liquid water." },
  { q:"Vapor pressure depends on", choices:[
    "the amount of liquid present",
    "the surface area of the liquid",
    "the temperature and the strength of the IMFs",
    "the container shape"
  ], a:2, why:"It is an intensive property. A drop and a bucket of the same liquid at the same temperature have identical vapor pressure." },
  { q:"Which has the **highest** boiling point?", choices:["CH₄","CH₃OH","C₂H₆","CF₄"], a:1, why:"Methanol has an O–H group and hydrogen bonds. The others are nonpolar or weakly polar with only dispersion forces." }
],
problems:[
  { q:"Which has a higher vapor pressure at 25 °C, [[H2O]] or [[CH3OCH3]] (dimethyl ether)? Answer with the **formula** of the higher one.",
    answer:["CH3OCH3","ch3och3","dimethyl ether","ether"], kind:"text",
    hint:"Which one can hydrogen bond?",
    solution:"Water hydrogen bonds strongly; dimethyl ether has no O–H bond so it cannot hydrogen bond with itself, only dipole–dipole and dispersion. Weaker IMFs mean more molecules escape, so dimethyl ether has the far higher vapor pressure — it is a gas at room temperature." }
]
},

/* ---------------- 11.5 ---------------- */
{
id:"11.5", title:"Properties of Liquids",
objectives:["Define surface tension, viscosity, and capillary action","Explain cohesive and adhesive forces","Relate these properties to IMFs"],
blocks:[
  { t:"defs", items:[
    ["Surface tension","The energy required to increase a liquid's surface area. Surface molecules have neighbors only below and beside them, so they are pulled inward — the liquid minimizes its surface."],
    ["Viscosity","Resistance to flow. Molecules that attract each other strongly resist sliding past one another."],
    ["Cohesive forces","Attractions between molecules of the **same** substance."],
    ["Adhesive forces","Attractions between the liquid and a **different** surface, like glass."],
    ["Capillary action","Rise of a liquid up a narrow tube, driven by adhesion competing against cohesion and gravity."]
  ]},
  { t:"p", x:"Surface tension is why water beads up on a waxed car and why some insects walk on ponds. Water's surface tension is unusually high — 72 mN/m at 20 °C, roughly three times ethanol's — because of hydrogen bonding." },
  { t:"h", x:"Meniscus shape reveals which force wins" },
  { t:"table", center:true, head:["","Adhesion > cohesion","Cohesion > adhesion"], rows:[
    ["Meniscus","**concave** (curves up at edges)","**convex** (bulges up in the middle)"],
    ["Example","water in glass","mercury in glass"],
    ["Wets the surface?","yes","no — beads up"],
    ["Capillary rise","liquid climbs","liquid is depressed"]
  ]},
  { t:"tip", title:"Reading a meniscus in lab", x:"Water in a burette forms a **concave** meniscus because water molecules adhere to the glass more strongly than they cohere to each other. Always read the volume at the **bottom** of that curve, at eye level. Mercury does the opposite and is read at the top." },
  { t:"p", x:"**Viscosity decreases as temperature increases.** Heating gives molecules enough kinetic energy to overcome their mutual attractions, so they slide past each other more easily. This is why engine oil thins when hot and why honey pours faster after warming." },
  { t:"idea", title:"Capillary action in plants", x:"Water climbs a tree partly through capillary action in narrow xylem tubes. Adhesion pulls water up the tube walls, cohesion (hydrogen bonding) drags the column along behind it, and the narrower the tube the higher the rise. Both halves depend on water's hydrogen bonding." }
],
cards:[
  { front:"Define **surface tension**", back:"Energy required to increase a liquid's surface area. Surface molecules are pulled inward because they lack neighbors above." },
  { front:"Define **viscosity** and how temperature affects it", back:"Resistance to flow. It DECREASES as temperature rises, because molecules gain energy to slide past one another." },
  { front:"Cohesive vs adhesive forces", back:"**Cohesive**: between molecules of the same substance. **Adhesive**: between the liquid and a different surface." },
  { front:"What causes a concave meniscus?", back:"Adhesion stronger than cohesion — water in glass. Read the volume at the bottom of the curve." },
  { front:"What causes a convex meniscus?", back:"Cohesion stronger than adhesion — mercury in glass. The liquid beads rather than wetting." },
  { front:"What is capillary action?", back:"A liquid rising in a narrow tube, driven by adhesion to the walls with cohesion pulling the column along. Narrower tubes give higher rise." },
  { front:"Why is water's surface tension so high?", back:"Hydrogen bonding. At 72 mN/m it is about three times ethanol's." }
],
quiz:[
  { q:"**Viscosity** generally decreases when", choices:["temperature decreases","temperature increases","pressure increases","IMFs strengthen"], a:1, why:"Higher temperature gives molecules enough kinetic energy to overcome attractions and flow past one another." },
  { q:"Water forms a **concave** meniscus in a glass tube because", choices:[
    "cohesive forces exceed adhesive forces",
    "adhesive forces to glass exceed cohesive forces",
    "water is dense",
    "glass is nonpolar"
  ], a:1, why:"Water adheres to the polar Si–O groups in glass more strongly than it coheres to itself, so it climbs the walls." },
  { q:"Mercury beads up rather than wetting glass because", choices:[
    "mercury is a metal",
    "its cohesive forces exceed its adhesion to glass",
    "mercury is nonpolar",
    "mercury has low density"
  ], a:1, why:"Metallic bonding within mercury is far stronger than any attraction to glass, so it minimizes contact and forms a convex meniscus." },
  { q:"Which liquid would you expect to have the **highest** surface tension?", choices:["hexane","diethyl ether","water","acetone"], a:2, why:"Water's extensive hydrogen bonding network pulls surface molecules inward strongly." },
  { q:"Surface tension exists because surface molecules", choices:[
    "have more neighbors than interior molecules",
    "have fewer neighbors and are pulled inward",
    "are hotter",
    "have no intermolecular forces"
  ], a:1, why:"With no molecules above them, the net attraction on surface molecules points inward, so the liquid minimizes surface area." }
],
problems:[]
},

/* ---------------- 11.6 ---------------- */
{
id:"11.6", title:"Properties of Solids",
objectives:["Classify solids by bonding type","Describe crystal lattices and unit cells","Calculate atoms per unit cell","Relate structure to properties"],
blocks:[
  { t:"table", cap:"The four types of crystalline solid", head:["Type","Particles","Held by","Properties","Examples"], rows:[
    ["**Ionic**","cations and anions","electrostatic attraction","hard, brittle, high mp, conducts only when molten or dissolved","[[NaCl]], [[MgO]]"],
    ["**Molecular**","molecules","IMFs (dispersion, dipole, H-bond)","soft, low mp, does not conduct","ice, [[CO2]](s), sugar"],
    ["**Covalent network**","atoms","covalent bonds throughout","**very hard, extremely high mp**, usually insulating","diamond, [[SiO2]], graphite"],
    ["**Metallic**","cations in an electron sea","delocalized electrons","malleable, ductile, **conducts well**, variable mp","[[Cu]], [[Fe]], [[Na]]"]
  ]},
  { t:"idea", title:"Why covalent network solids are so extreme", x:"In diamond, every carbon is covalently bonded to four others in a continuous three-dimensional network. Melting it means **breaking actual covalent bonds**, not just intermolecular forces. That is why diamond melts above 3500 °C and is the hardest natural substance. Compare with dry ice, where only weak dispersion forces hold the CO₂ molecules together — it sublimes at −78 °C." },
  { t:"p", x:"Graphite is instructive as a contrast. It is also pure carbon and also a network solid, but its bonding is **two-dimensional**: strong covalent sheets held together by weak dispersion forces. The sheets slide over each other easily, which is why graphite is a lubricant and why pencils work. Delocalized electrons within each sheet also make graphite conduct electricity, unlike diamond." },

  { t:"h", x:"Unit cells" },
  { t:"defs", items:[
    ["Crystal lattice","The repeating three-dimensional arrangement of particles in a crystalline solid."],
    ["Unit cell","The smallest repeating unit that reproduces the whole lattice when stacked."]
  ]},
  { t:"fig", v:"unitCells", cap:"The three cubic unit cells. Counting atoms requires accounting for how much of each atom is actually inside the box." },
  { t:"steps", title:"Counting atoms per unit cell", items:[
    { do:"A **corner** atom is shared by 8 cells, so it counts as **⅛**.", math:"8 corners \\times 1/8 = 1 atom" },
    { do:"A **face** atom is shared by 2 cells, so it counts as **½**.", math:"6 faces \\times 1/2 = 3 atoms" },
    { do:"A **body-center** atom belongs entirely to one cell, so it counts as **1**.", why:"It is fully enclosed." },
    { do:"An **edge** atom is shared by 4 cells, counting as **¼**.", why:"Less common but appears in some structures." }
  ]},
  { t:"table", cap:"The three cubic cells", center:true,
    head:["Cell","Atoms per cell","Packing efficiency"], rows:[
    ["Simple cubic","8 × ⅛ = **1**","52%"],
    ["Body-centered cubic (BCC)","8 × ⅛ + 1 = **2**","68%"],
    ["Face-centered cubic (FCC)","8 × ⅛ + 6 × ½ = **4**","74%"]
  ]},
  { t:"eq", hero:true, eq:"density = (atoms per cell \\times molar mass) / (N_A \\times cell volume)",
    cap:"Connects the microscopic unit cell to a measurable bulk property." },
  { t:"tip", title:"Why metals are malleable but ionic solids are brittle", x:"In a metal, the delocalized electron sea lets layers of cations slide past one another while staying bonded — so metals bend. In an ionic crystal, shifting a layer by one ion aligns **like charges** face to face, and the lattice violently repels itself apart. Same mechanical stress, opposite outcome, purely because of the bonding type." },
  { t:"exam", x:"A standard question gives a substance's properties (melting point, conductivity, hardness) and asks for its solid type. Conductivity is the sharpest discriminator: **conducts as a solid → metallic**; **conducts only when molten or dissolved → ionic**; **never conducts → molecular or covalent network** (distinguish those two by melting point, since network solids are extremely high)." }
],
cards:[
  { front:"Name the four types of crystalline solid", back:"Ionic, molecular, covalent network, and metallic." },
  { front:"Properties of a covalent network solid", back:"Very hard, extremely high melting point, usually insulating. Diamond and SiO₂ are examples — melting means breaking covalent bonds." },
  { front:"Why is graphite a lubricant while diamond is the hardest substance?", back:"Graphite has strong covalent sheets held together by weak dispersion forces, so the sheets slide. Diamond is a 3-D covalent network with no weak direction." },
  { front:"Properties of a metallic solid", back:"Malleable, ductile, conducts electricity as a solid (delocalized electron sea), variable melting point." },
  { front:"How much does a corner, face, and body-center atom count?", back:"Corner ⅛ (shared by 8 cells) · face ½ (shared by 2) · body-center 1 (fully enclosed) · edge ¼." },
  { front:"Atoms per unit cell for simple cubic, BCC, and FCC", back:"Simple cubic 1 · BCC 2 · FCC 4. Packing efficiency 52%, 68%, 74%." },
  { front:"Density from a unit cell", back:"density = (atoms per cell × molar mass) / (N_A × cell volume)." },
  { front:"Why are metals malleable but ionic solids brittle?", back:"Metals: the electron sea lets layers slide while staying bonded. Ionic: shifting a layer aligns like charges, and the lattice repels itself apart." },
  { front:"Which solid type conducts electricity as a solid?", back:"Metallic only. Ionic conducts when molten or dissolved; molecular and covalent network generally never conduct." }
],
quiz:[
  { q:"A solid is hard, melts at 2800 °C, and does not conduct electricity in any state. It is most likely", choices:["ionic","molecular","covalent network","metallic"], a:2, why:"Extremely high melting point plus no conductivity in any state points to a covalent network solid like SiO₂." },
  { q:"How many atoms are in a **face-centered cubic** unit cell?", choices:["1","2","4","6"], a:2, why:"8 corners × ⅛ = 1, plus 6 faces × ½ = 3, giving 4 atoms total." },
  { q:"Which solid type conducts electricity **as a solid**?", choices:["ionic","molecular","covalent network","metallic"], a:3, why:"Only metals have delocalized electrons free to move throughout the solid. Ionic solids need to be molten or dissolved." },
  { q:"A corner atom in a cubic unit cell contributes how much to that cell?", choices:["1","½","¼","⅛"], a:3, why:"Each corner is shared among 8 adjacent unit cells, so only ⅛ of it belongs to any one." },
  { q:"Dry ice ([[CO2]](s)) is which type of solid?", choices:["ionic","molecular","covalent network","metallic"], a:1, why:"Discrete CO₂ molecules held together by weak dispersion forces — which is why it sublimes at −78 °C." },
  { q:"Which unit cell has the highest packing efficiency?", choices:["simple cubic","body-centered cubic","face-centered cubic","all equal"], a:2, why:"FCC packs at 74%, versus 68% for BCC and only 52% for simple cubic." }
],
problems:[
  { q:"How many atoms are in a **body-centered cubic** unit cell?",
    answer:2, tol:0,
    hint:"Count the corners at ⅛ each, plus the body-center atom.",
    solution:[
      { do:"Eight corner atoms, each shared by 8 cells.", math:"8 \\times 1/8 = 1" },
      { do:"One body-center atom, fully enclosed.", math:"+ 1" },
      { do:"Total.", math:"= 2 atoms per cell" }
    ] },
  { q:"An element crystallizes in an FCC lattice with a unit cell edge of 4.05 × 10⁻⁸ cm and a molar mass of 26.98 g/mol. Calculate its **density** in g/cm³.",
    answer:2.70, unit:"g/cm^3", tol:0.04,
    hint:"FCC has 4 atoms per cell. Cell volume is the edge cubed.",
    solution:[
      { do:"Cell volume.", math:"V = (4.05\\times10^{-8})^3 = 6.64\\times10^{-23} cm^3" },
      { do:"Mass of the 4 atoms in the cell.", math:"m = 4 \\times 26.98 / (6.022\\times10^{23}) = 1.792\\times10^{-22} g" },
      { do:"Divide.", math:"d = 1.792\\times10^{-22} / 6.64\\times10^{-23} = 2.70 g/cm^3" },
      { do:"That is aluminium.", why:"Matching a computed density to a real element is a good check." }
    ] }
]
}

]});
