/* Chapter 12 — Solutions */
CT.chapter({
id: 12, course: 2,
title: "Solutions",
blurb: "Concentration units, why things dissolve, and colligative properties. The molarity-vs-molality distinction here causes more lost points than anything else in Chem 2.",
sections: [

/* ---------------- 12.1 ---------------- */
{
id:"12.1", title:"Solution Concentration",
objectives:["Express concentration in several different units","Convert between concentration units","Choose the right unit for a given situation"],
blocks:[
  { t:"defs", items:[
    ["Solution","A homogeneous mixture."],
    ["Solute","The substance being dissolved, or the one present in lesser amount. A solution can have several."],
    ["Solvent","The substance doing the dissolving, or the one in greater amount."],
    ["Aqueous solution","One in which water is the solvent."]
  ]},
  { t:"fig", v:"concUnits", cap:"Five ways to state concentration. Which one you use depends on what the problem needs." },
  { t:"table", cap:"The concentration units", head:["Unit","Definition","When you use it"], rows:[
    ["**Molarity (M)**","mol solute / **L of solution**","stoichiometry, titrations, equilibrium"],
    ["**molality (m)**","mol solute / **kg of solvent**","colligative properties"],
    ["**Mole fraction (X)**","mol i / total mol","partial pressures, Raoult's law"],
    ["**Mass percent**","(mass solute / mass solution) × 100","everyday concentrations"],
    ["**ppm / ppb**","mass ratio × 10⁶ or 10⁹","trace contaminants"]
  ]},
  { t:"warn", title:"The distinction the whole chapter hinges on", x:"**Molarity** uses litres of **solution**; **molality** uses kilograms of **solvent**. They are different denominators and different quantities. Molarity changes with temperature because volume expands; molality does not, because mass is temperature-independent. That is exactly why colligative properties use **molality**." },
  { t:"eq", eq:"M = n_{solute} / V_{solution}(L)", cap:"Molarity" },
  { t:"eq", eq:"m = n_{solute} / mass_{solvent}(kg)", cap:"molality — note the lowercase m" },
  { t:"eq", eq:"X_i = n_i / n_{total}", cap:"Mole fraction — unitless, and all fractions sum to 1" },
  { t:"ex", label:"Converting between units", q:"A solution is 2.50 m glucose (180.16 g/mol) in water. Its density is 1.05 g/mL. Find its molarity.",
    steps:[
      { do:"Start by assuming a convenient amount. 2.50 m means 2.50 mol per 1 kg of **solvent**.", math:"n = 2.50 mol,  mass_{solvent} = 1000 g" },
      { do:"Find the mass of the solute.", math:"2.50 \\times 180.16 = 450.4 g" },
      { do:"Total mass of solution is solute plus solvent.", math:"450.4 + 1000 = 1450.4 g" },
      { do:"Use density to convert to volume.", math:"V = 1450.4 / 1.05 = 1381 mL = 1.381 L" },
      { do:"Now compute molarity.", math:"M = 2.50 / 1.381 = 1.81 M" },
      { do:"Note that M < m here, because the solution volume exceeds 1 L.", why:"Sanity check — for dilute aqueous solutions M and m are nearly equal, but they diverge as concentration rises." }
    ], ans:"1.81 M" },
  { t:"tip", title:"The trick that makes conversions easy", x:"**Assume a convenient amount** based on the unit you are given. Given molality? Assume exactly 1 kg of solvent. Given molarity? Assume exactly 1 L of solution. Given mass percent? Assume 100 g of solution. The ratio is unchanged and the arithmetic becomes concrete." }
],
cards:[
  { front:"Molarity vs molality", back:"**Molarity (M)** = mol solute / L of SOLUTION. **molality (m)** = mol solute / kg of SOLVENT. Different denominators entirely." },
  { front:"Why do colligative properties use molality?", back:"Molality is based on mass, which does not change with temperature. Molarity changes because volume expands when heated." },
  { front:"Mole fraction formula", back:"Xᵢ = nᵢ / n_total. Unitless, and all mole fractions in a mixture sum to 1." },
  { front:"Mass percent formula", back:"(mass of solute / mass of SOLUTION) × 100. Note it is solution, not solvent." },
  { front:"What is the trick for concentration conversions?", back:"Assume a convenient amount: 1 kg solvent for molality, 1 L solution for molarity, 100 g solution for mass percent." },
  { front:"When are molarity and molality nearly equal?", back:"In dilute aqueous solutions, where the solution is mostly water (density ≈ 1 g/mL) and the solute adds little mass or volume." }
],
quiz:[
  { q:"Which concentration unit is **temperature independent**?", choices:["molarity","molality","both","neither"], a:1, why:"Molality uses mass of solvent, and mass does not change with temperature. Molarity uses volume, which expands when heated." },
  { q:"A solution contains 0.500 mol of solute in 2.00 kg of solvent. Its **molality** is", choices:["0.250 m","1.00 m","2.00 m","0.500 m"], a:0, why:"m = 0.500 mol / 2.00 kg = 0.250 m." },
  { q:"Mass percent is calculated using the mass of", choices:["solvent in the denominator","solution in the denominator","solute in the denominator","solvent in the numerator"], a:1, why:"Mass percent = (mass solute / mass SOLUTION) × 100, where solution means solute plus solvent." },
  { q:"A mixture contains 3.0 mol A and 2.0 mol B. The mole fraction of A is", choices:["0.40","0.60","1.5","3.0"], a:1, why:"X_A = 3.0 / (3.0 + 2.0) = 0.60. Note X_A + X_B = 1." },
  { q:"For a dilute aqueous solution, molarity and molality are", choices:["always identical","approximately equal","completely unrelated","inversely related"], a:1, why:"When the solution is mostly water, 1 L of solution weighs about 1 kg and the solute contributes little, so the two values nearly coincide." }
],
problems:[
  { q:"What is the **molality** of a solution made by dissolving 25.0 g of [[NaCl]] (58.44 g/mol) in 500.0 g of water?",
    answer:0.856, unit:"m", tol:0.02,
    hint:"Convert grams of solute to moles, and grams of solvent to kilograms.",
    solution:[
      { do:"Moles of solute.", math:"25.0/58.44 = 0.4278 mol" },
      { do:"Mass of solvent in kg.", math:"500.0 g = 0.5000 kg" },
      { do:"Divide.", math:"m = 0.4278/0.5000 = 0.856 m" }
    ] },
  { q:"A solution is 15.0% glucose by mass. How many **grams of glucose** are in 250. g of solution?",
    answer:37.5, unit:"g", tol:0.02,
    hint:"Mass percent applies to the solution mass, which is given directly.",
    solution:"0.150 × 250. g = 37.5 g of glucose (and 212.5 g of water)." },
  { q:"A solution contains 1.50 mol of ethanol and 8.50 mol of water. What is the **mole fraction of ethanol**?",
    answer:0.150, unit:"", tol:0.02,
    hint:"Divide moles of ethanol by total moles.",
    solution:"X = 1.50 / (1.50 + 8.50) = 1.50 / 10.00 = 0.150." }
]
},

/* ---------------- 12.2 ---------------- */
{
id:"12.2", title:"Principles of Solubility",
objectives:["Explain why substances dissolve","Apply the like-dissolves-like rule","Describe the energetics of solution formation"],
blocks:[
  { t:"idea", title:"Like dissolves like", x:"**Polar solvents dissolve polar and ionic solutes. Nonpolar solvents dissolve nonpolar solutes.** The reason is energetic: dissolving requires the solvent–solute attractions to be comparable to the attractions being broken. Water can pay for pulling [[NaCl]] apart because ion–dipole attractions are strong. It cannot pay for pulling oil apart, because water–oil attractions are only weak dispersion forces." },
  { t:"steps", title:"The three energy steps of dissolving", items:[
    { do:"**Separate the solute particles.** Endothermic — you break solute–solute attractions.", math:"\\Delta H_1 > 0" },
    { do:"**Separate the solvent particles** to make room. Endothermic.", math:"\\Delta H_2 > 0" },
    { do:"**Let solute and solvent attract each other.** Exothermic — new attractions form.", math:"\\Delta H_3 < 0" },
    { do:"Add them up for the overall enthalpy of solution.", math:"\\Delta H_{soln} = \\Delta H_1 + \\Delta H_2 + \\Delta H_3" }
  ]},
  { t:"p", x:"If step 3 releases more than steps 1 and 2 consume, dissolving is **exothermic** and the solution warms. If it releases less, dissolving is **endothermic** and the solution cools — which is exactly how an instant cold pack works, using [[NH4NO3]]." },
  { t:"warn", x:"Some substances dissolve even though ΔH_soln is positive. Dissolving also increases **entropy** — the mixed state is far more disordered than separate pure substances — and that entropy gain can outweigh an unfavorable enthalpy. You will make this rigorous in Chapter 17 with ΔG = ΔH − TΔS." },
  { t:"fig", v:"dissolution", cap:"Hydration of ions. Water's negative oxygen end surrounds cations; its positive hydrogens surround anions." },
  { t:"table", cap:"Predicting solubility", center:true, head:["Solute","Solvent","Dissolves?","Why"], rows:[
    ["[[NaCl]] (ionic)","water (polar)","yes","strong ion–dipole attractions"],
    ["[[NaCl]] (ionic)","hexane (nonpolar)","no","only weak dispersion available"],
    ["oil (nonpolar)","water (polar)","no","water prefers its own hydrogen bonds"],
    ["oil (nonpolar)","hexane (nonpolar)","yes","comparable dispersion forces both ways"],
    ["ethanol (polar, H-bonds)","water (polar)","yes, fully miscible","hydrogen bonds to water"]
  ]},
  { t:"tip", title:"The alcohol series is a nice illustration", x:"Methanol and ethanol are fully miscible with water — their O–H group hydrogen bonds and their carbon chain is short. As the chain lengthens the nonpolar part dominates: butanol is only partly soluble, and octanol is essentially insoluble. Same functional group, changing balance." },
  { t:"defs", cap:"Saturation terms", items:[
    ["Unsaturated","Less solute dissolved than the maximum. More will dissolve."],
    ["Saturated","At the maximum. Dissolved and undissolved solute are in dynamic equilibrium."],
    ["Supersaturated","More dissolved than the equilibrium maximum. Unstable — a seed crystal or a shock triggers rapid crystallization."]
  ]},
  { t:"p", x:"Supersaturated solutions are made by saturating a solution while hot, then cooling it slowly and undisturbed. Hand warmers use exactly this: a supersaturated sodium acetate solution that crystallizes on demand, releasing heat." }
],
cards:[
  { front:"State the like-dissolves-like rule", back:"Polar solvents dissolve polar and ionic solutes; nonpolar solvents dissolve nonpolar solutes. Solvent–solute attractions must be comparable to those being broken." },
  { front:"The three energy steps of dissolving", back:"1) Separate solute (endothermic). 2) Separate solvent (endothermic). 3) Solute–solvent attraction forms (exothermic). ΔH_soln is the sum." },
  { front:"Why can a substance dissolve endothermically?", back:"Dissolving increases entropy substantially, and that can outweigh an unfavorable enthalpy. Cold packs work this way." },
  { front:"Why doesn't oil dissolve in water?", back:"Water molecules hydrogen bond strongly to each other and gain little from interacting with nonpolar oil, so mixing is not energetically favorable." },
  { front:"Unsaturated, saturated, supersaturated", back:"**Unsaturated**: below maximum. **Saturated**: at maximum, in dynamic equilibrium with undissolved solute. **Supersaturated**: above maximum, unstable." },
  { front:"How do you make a supersaturated solution?", back:"Saturate it while hot, then cool slowly and undisturbed. Adding a seed crystal triggers rapid crystallization — the basis of hand warmers." }
],
quiz:[
  { q:"Which solute is most soluble in water?", choices:["hexane, C₆H₁₄","CCl₄","NaBr","I₂"], a:2, why:"NaBr is ionic and water is polar, giving strong ion–dipole attractions. The other three are nonpolar." },
  { q:"Dissolving [[NH4NO3]] in water makes the solution cold. This means", choices:[
    "ΔH_soln is negative",
    "ΔH_soln is positive and the process is entropy-driven",
    "the salt does not dissolve",
    "the reaction is a combustion"
  ], a:1, why:"A cooling solution means heat was absorbed from the surroundings, so ΔH_soln > 0. It dissolves anyway because of the large entropy increase." },
  { q:"A saturated solution is one in which", choices:[
    "no more solute can be added",
    "dissolved and undissolved solute are in dynamic equilibrium",
    "all solute has dissolved",
    "the solvent has evaporated"
  ], a:1, why:"At saturation the rates of dissolving and crystallizing are equal. Solute continues to exchange, but the concentration stays constant." },
  { q:"Why is ethanol miscible with water but octanol is not?", choices:[
    "Ethanol is ionic",
    "Ethanol's short carbon chain lets its O–H group dominate; octanol's long chain is mostly nonpolar",
    "Octanol has no oxygen",
    "Ethanol has a higher boiling point"
  ], a:1, why:"Both have an O–H group, but the balance between polar and nonpolar regions shifts as the chain lengthens." },
  { q:"Adding a seed crystal to a **supersaturated** solution causes", choices:[
    "more solute to dissolve",
    "rapid crystallization of the excess solute",
    "the solution to boil",
    "no change"
  ], a:1, why:"Supersaturated solutions are metastable. A nucleation site lets the excess solute crystallize out quickly, often releasing heat." }
],
problems:[]
},

/* ---------------- 12.3 ---------------- */
{
id:"12.3", title:"Effects of Pressure and Temperature on Solubility",
objectives:["Describe how temperature affects the solubility of solids and gases","Apply Henry's law","Explain everyday consequences"],
blocks:[
  { t:"fig", v:"solubilityTemp", cap:"Solubility of solids versus temperature. Most rise steeply; a few are nearly flat and a rare handful decrease." },
  { t:"table", cap:"Temperature effects run opposite for solids and gases", center:true,
    head:["Solute","Effect of raising T","Why"], rows:[
    ["**Most solids**","solubility **increases**","dissolving is usually endothermic, so heat pushes it forward"],
    ["**All gases**","solubility **decreases**","dissolving a gas is exothermic; heat drives it back out"]
  ]},
  { t:"warn", x:"The gas rule has **no exceptions** — every gas becomes less soluble as temperature rises. This is why a warm soda goes flat faster, why boiling water releases dissolved air as bubbles well before 100 °C, and why thermal pollution from power plants harms fish by lowering dissolved oxygen." },
  { t:"h", x:"Henry's law" },
  { t:"fig", v:"henrysLaw", cap:"Gas solubility is directly proportional to the partial pressure of that gas above the liquid." },
  { t:"eq", hero:true, eq:"S = k_H P", vars:[["S","solubility of the gas"],["k_H","Henry's law constant, specific to the gas and solvent"],["P","partial pressure of that gas above the liquid"]],
    cap:"Applies to **gases only**. Pressure has essentially no effect on solid or liquid solubility." },
  { t:"p", x:"A soda can is sealed under a few atmospheres of [[CO2]]. Opening it drops the partial pressure of CO₂ above the liquid to near zero, so the solubility plummets and the excess gas escapes as fizz. Leave it open and it eventually equilibrates with the tiny CO₂ partial pressure in air — flat." },
  { t:"idea", title:"Two variables, two rules", x:"For gases, **both** matter: solubility goes **up** with pressure and **down** with temperature. A cold, pressurized liquid holds the most dissolved gas — which is exactly how carbonated drinks are stored and why they are served cold." },
  { t:"ex", label:"Henry's law calculation", q:"The solubility of [[O2]] in water is 1.38 × 10⁻³ M at 1.00 atm. What is its solubility when the partial pressure is 0.210 atm (the value in ordinary air)?",
    steps:[
      { do:"Find the Henry's law constant from the reference condition.", math:"k_H = S/P = 1.38\\times10^{-3}/1.00 = 1.38\\times10^{-3} M/atm" },
      { do:"Apply the law at the new pressure.", math:"S = (1.38\\times10^{-3})(0.210)" },
      { do:"Compute.", math:"= 2.90\\times10^{-4} M" },
      { do:"That small number is all the dissolved oxygen aquatic life has to work with.", why:"It also explains why warming a river is genuinely dangerous for fish." }
    ], ans:"2.90 \\times 10^{-4} M" }
],
cards:[
  { front:"How does temperature affect the solubility of most solids?", back:"It increases solubility — dissolving is usually endothermic, so heat drives it forward." },
  { front:"How does temperature affect gas solubility?", back:"It DECREASES it, with no exceptions. Dissolving a gas is exothermic, so heat drives it back out." },
  { front:"State Henry's law", back:"S = k_H P. Gas solubility is directly proportional to the partial pressure of that gas above the liquid." },
  { front:"Does pressure affect solid solubility?", back:"Essentially no. Henry's law applies to gases only, because only gases change volume significantly with pressure." },
  { front:"Why does soda go flat?", back:"Opening the can drops the CO₂ partial pressure above the liquid, so by Henry's law the solubility drops and CO₂ escapes." },
  { front:"What conditions hold the most dissolved gas?", back:"Cold and pressurized. Solubility rises with pressure and falls with temperature." },
  { front:"Why is thermal pollution harmful to fish?", back:"Warmer water holds less dissolved oxygen, so heated discharge from power plants can suffocate aquatic life." }
],
quiz:[
  { q:"As temperature increases, the solubility of a gas in water", choices:["increases","decreases","stays the same","first increases then decreases"], a:1, why:"Dissolving a gas is exothermic, so adding heat shifts the process backward. This holds for every gas." },
  { q:"Henry's law relates gas solubility to", choices:["temperature","partial pressure of the gas","the solvent's density","molar mass"], a:1, why:"S = k_H P. Solubility is directly proportional to the partial pressure of that gas above the liquid." },
  { q:"Doubling the partial pressure of a gas above a liquid will", choices:["halve its solubility","double its solubility","leave solubility unchanged","quadruple its solubility"], a:1, why:"Henry's law is a direct proportion." },
  { q:"Boiling water produces small bubbles well before it reaches 100 °C because", choices:[
    "the water is decomposing",
    "dissolved air becomes less soluble as temperature rises",
    "the pressure is increasing",
    "hydrogen is forming"
  ], a:1, why:"Those early bubbles are dissolved atmospheric gases coming out of solution, not steam." },
  { q:"Which condition maximizes the amount of CO₂ dissolved in a beverage?", choices:["warm and low pressure","warm and high pressure","cold and low pressure","cold and high pressure"], a:3, why:"Solubility rises with pressure and falls with temperature, so cold plus pressurized is optimal." }
],
problems:[
  { q:"The solubility of [[N2]] in water is 6.8 × 10⁻⁴ M at 1.00 atm. What is its solubility (M) at a partial pressure of 0.78 atm?",
    answer:5.30e-4, unit:"M", tol:0.03,
    hint:"Find k_H first, then apply S = k_H P.",
    solution:[
      { do:"Determine the Henry's law constant.", math:"k_H = 6.8\\times10^{-4}/1.00 = 6.8\\times10^{-4} M/atm" },
      { do:"Apply at the new pressure.", math:"S = (6.8\\times10^{-4})(0.78) = 5.3\\times10^{-4} M" }
    ] }
]
},

/* ---------------- 12.4 ---------------- */
{
id:"12.4", title:"Colligative Properties of Nonelectrolyte Solutions",
objectives:["Define colligative properties","Calculate vapor pressure lowering, boiling point elevation, freezing point depression, and osmotic pressure","Determine molar mass from colligative data"],
blocks:[
  { t:"idea", title:"What makes a property colligative", x:"A **colligative property** depends only on the **number** of dissolved particles, not on what they are. One mole of dissolved glucose has exactly the same effect as one mole of dissolved sucrose — the identity is irrelevant, only the count matters." },
  { t:"fig", v:"colligative", cap:"Adding solute lowers vapor pressure, which simultaneously raises the boiling point and lowers the freezing point." },
  { t:"h", x:"1. Vapor pressure lowering" },
  { t:"p", x:"Solute particles occupy part of the liquid surface, so fewer solvent molecules can escape. The vapor pressure of the solution is always lower than that of the pure solvent." },
  { t:"eq", hero:true, eq:"P_{solution} = X_{solvent} \\times P^\\circ_{solvent}",
    cap:"**Raoult's law.** Note it uses the mole fraction of the **solvent**, not the solute." },
  { t:"warn", x:"The most common Raoult's law error is using the solute's mole fraction. If the solution is 0.20 mole fraction solute, then X_solvent = 0.80 and that is the number you multiply by. Using 0.20 gives an answer that is wildly too low." },

  { t:"h", x:"2. Boiling point elevation" },
  { t:"eq", hero:true, eq:"\\Delta T_b = K_b \\times m", vars:[["K_b","molal boiling point elevation constant, a property of the SOLVENT"],["m","molality"]],
    cap:"For water, K_b = 0.512 °C/m. **Add** ΔT_b to the normal boiling point." },
  { t:"h", x:"3. Freezing point depression" },
  { t:"eq", hero:true, eq:"\\Delta T_f = K_f \\times m", vars:[["K_f","molal freezing point depression constant"]],
    cap:"For water, K_f = 1.86 °C/m. **Subtract** ΔT_f from the normal freezing point." },
  { t:"warn", title:"The sign convention", x:"Both formulas give a **positive** ΔT. You then **add** for boiling and **subtract** for freezing. A solution boils *higher* and freezes *lower* than the pure solvent. Do not let the word depression trick you into using a negative K_f." },
  { t:"p", x:"Note that K_f for water (1.86) is more than three times K_b (0.512). Freezing point depression is the more sensitive measurement, which is why it is the preferred method for determining molar mass — and why salt on icy roads works so well." },
  { t:"h", x:"4. Osmotic pressure" },
  { t:"fig", v:"osmosis", cap:"Solvent flows through a semipermeable membrane toward the more concentrated side. Osmotic pressure is what it takes to stop that flow." },
  { t:"eq", hero:true, eq:"\\Pi = M R T", vars:[["\\Pi","osmotic pressure, atm"],["M","molarity"],["R","0.08206 L·atm/mol·K"],["T","kelvin"]],
    cap:"Note this one uses **molarity**, not molality — the only colligative property that does." },
  { t:"tip", title:"Why osmotic pressure is the best method for large molecules", x:"Osmotic pressure is enormous even for very dilute solutions. A 0.0010 M solution produces about 0.024 atm — roughly 18 torr, easily measured. The same solution would depress the freezing point by only 0.0019 °C, which is undetectable. This is why biochemists determine protein molar masses osmotically." },
  { t:"ex", label:"Molar mass from freezing point depression", q:"Dissolving 1.50 g of an unknown nonelectrolyte in 50.0 g of benzene lowers the freezing point by 1.28 °C. K_f for benzene is 5.12 °C/m. Find the molar mass.",
    steps:[
      { do:"Find the molality from the freezing point depression.", math:"m = \\Delta T_f / K_f = 1.28/5.12 = 0.250 m" },
      { do:"Molality is mol solute per kg solvent, so find moles.", math:"n = 0.250 \\times 0.0500 kg = 0.0125 mol" },
      { do:"Divide the given mass by moles.", math:"M = 1.50 g / 0.0125 mol" },
      { do:"Compute.", math:"= 120 g/mol" }
    ], ans:"120 g/mol" }
],
cards:[
  { front:"What is a **colligative property**?", back:"A property that depends only on the NUMBER of dissolved particles, not their identity." },
  { front:"Name the four colligative properties", back:"Vapor pressure lowering, boiling point elevation, freezing point depression, osmotic pressure." },
  { front:"Raoult's law", back:"P_solution = X_solvent × P°_solvent. Uses the mole fraction of the SOLVENT." },
  { front:"Boiling point elevation formula", back:"ΔT_b = K_b × m. For water K_b = 0.512 °C/m. ADD the result to the normal boiling point." },
  { front:"Freezing point depression formula", back:"ΔT_f = K_f × m. For water K_f = 1.86 °C/m. SUBTRACT the result from the normal freezing point." },
  { front:"Osmotic pressure formula", back:"Π = MRT. Note it uses MOLARITY, unlike the other colligative properties which use molality." },
  { front:"Why is osmotic pressure best for finding large molar masses?", back:"It produces easily measurable pressures even in very dilute solutions, where freezing point changes would be too small to detect." },
  { front:"Why is K_f preferred over K_b for molar mass determination?", back:"K_f is larger (1.86 vs 0.512 for water), so the temperature change is bigger and easier to measure accurately." },
  { front:"How do you find molar mass from freezing point depression?", back:"m = ΔT_f/K_f, then n = m × kg solvent, then M = mass / n." }
],
quiz:[
  { q:"Which is NOT a colligative property?", choices:["freezing point depression","osmotic pressure","solution color","boiling point elevation"], a:2, why:"Color depends entirely on the identity of the solute, not the number of particles — the opposite of colligative." },
  { q:"Adding a nonvolatile solute to water causes the boiling point to", choices:["increase","decrease","stay the same","first drop then rise"], a:0, why:"Vapor pressure is lowered, so a higher temperature is needed to reach the external pressure." },
  { q:"A 0.100 m aqueous glucose solution freezes at about (K_f = 1.86 °C/m)", choices:["0.186 °C","−0.186 °C","−1.86 °C","0 °C"], a:1, why:"ΔT_f = 1.86 × 0.100 = 0.186 °C. Subtract from 0 °C to get −0.186 °C." },
  { q:"In Raoult's law you multiply P° by the mole fraction of the", choices:["solute","solvent","solution","gas"], a:1, why:"P_solution = X_solvent × P°_solvent. Using the solute's fraction is the classic error." },
  { q:"Osmotic pressure uses which concentration unit?", choices:["molality","molarity","mole fraction","mass percent"], a:1, why:"Π = MRT uses molarity — the one colligative property that does not use molality." },
  { q:"Two solutions, 0.10 m glucose and 0.10 m sucrose, will have", choices:[
    "different freezing points because sucrose is bigger",
    "the same freezing point",
    "different boiling points",
    "no freezing point change"
  ], a:1, why:"Colligative properties depend only on particle count. Both are nonelectrolytes at the same molality, so their effects are identical." }
],
problems:[
  { q:"What is the **boiling point** (°C) of a 0.500 m aqueous glucose solution? (K_b = 0.512 °C/m)",
    answer:100.256, unit:"degC", tol:0.001,
    hint:"Find ΔT_b, then add it to 100 °C.",
    solution:[
      { do:"Compute the elevation.", math:"\\Delta T_b = (0.512)(0.500) = 0.256 degC" },
      { do:"Add to the normal boiling point.", math:"100.000 + 0.256 = 100.256 degC" }
    ] },
  { q:"What is the **freezing point** (°C) of a 1.20 m aqueous solution of a nonelectrolyte? (K_f = 1.86 °C/m)",
    answer:-2.23, unit:"degC", tol:0.02,
    hint:"Compute ΔT_f, then subtract from 0 °C.",
    solution:[
      { do:"Compute the depression.", math:"\\Delta T_f = (1.86)(1.20) = 2.232 degC" },
      { do:"Subtract from the normal freezing point.", math:"0 - 2.232 = -2.23 degC" }
    ] },
  { q:"Calculate the **osmotic pressure** (atm) of a 0.0250 M glucose solution at 298 K.",
    answer:0.611, unit:"atm", tol:0.03,
    hint:"Π = MRT with R = 0.08206.",
    solution:[
      { do:"Apply the formula.", math:"\\Pi = (0.0250)(0.08206)(298)" },
      { do:"Compute.", math:"= 0.611 atm" }
    ] },
  { q:"Dissolving 2.00 g of a nonelectrolyte in 100.0 g of water lowers the freezing point to −0.310 °C. What is its **molar mass** (g/mol)? (K_f = 1.86 °C/m)",
    answer:120, unit:"g/mol", tol:0.04,
    hint:"Find molality from ΔT_f, then moles, then divide the mass by moles.",
    solution:[
      { do:"Molality from the depression.", math:"m = 0.310/1.86 = 0.1667 m" },
      { do:"Moles of solute.", math:"n = 0.1667 \\times 0.1000 kg = 0.01667 mol" },
      { do:"Molar mass.", math:"M = 2.00/0.01667 = 120 g/mol" }
    ] }
]
},

/* ---------------- 12.5 ---------------- */
{
id:"12.5", title:"Colligative Properties of Electrolyte Solutions",
objectives:["Define the van't Hoff factor","Apply i to colligative property calculations","Explain deviations from ideal i values"],
blocks:[
  { t:"idea", title:"Electrolytes multiply the effect", x:"Colligative properties count **particles**, and an electrolyte produces several particles per formula unit. One mole of [[NaCl]] gives two moles of ions, so it depresses the freezing point roughly **twice** as much as one mole of glucose. The correction factor is called **i**." },
  { t:"fig", v:"vantHoff", cap:"The van't Hoff factor is the number of particles released per formula unit." },
  { t:"eq", hero:true, eq:"\\Delta T_f = i K_f m     \\Delta T_b = i K_b m     \\Pi = i M R T",
    cap:"Every colligative formula gets an **i** in front when the solute is an electrolyte." },
  { t:"table", cap:"Ideal van't Hoff factors", center:true, head:["Solute","Dissociation","i"], rows:[
    ["glucose, [[C6H12O6]]","does not dissociate","**1**"],
    ["[[NaCl]]","[[Na^+]] + [[Cl^-]]","**2**"],
    ["[[MgSO4]]","[[Mg^2+]] + [[SO4^2-]]","**2**"],
    ["[[CaCl2]]","[[Ca^2+]] + 2[[Cl^-]]","**3**"],
    ["[[Na2SO4]]","2[[Na^+]] + [[SO4^2-]]","**3**"],
    ["[[Al2(SO4)3]]","2[[Al^3+]] + 3[[SO4^2-]]","**5**"],
    ["[[CH3COOH]]","weak acid, barely ionizes","slightly above 1"]
  ]},
  { t:"warn", x:"Determine **i** by writing the dissociation equation and counting the ions on the product side. Do not guess from the formula's appearance. [[MgSO4]] looks like it should give more than [[NaCl]], but both give exactly 2 particles." },
  { t:"p", x:"For **weak** electrolytes, i falls between 1 and the ideal value, because only a fraction of the molecules ionize. Acetic acid at typical concentrations has i ≈ 1.02, since only about 1% ionizes." },
  { t:"warn", title:"Why real i values fall short", x:"Measured van't Hoff factors are usually slightly **below** the ideal. In a real solution some oppositely charged ions travel together as **ion pairs**, briefly acting as one particle. The effect grows with concentration and with ion charge — so a concentrated [[CaCl2]] solution might show i = 2.7 instead of 3.00." },
  { t:"ex", label:"Comparing electrolytes", q:"Rank these 0.100 m aqueous solutions from highest to lowest freezing point: glucose, [[NaCl]], [[CaCl2]].",
    steps:[
      { do:"Identify i for each.", math:"glucose: i=1,  NaCl: i=2,  CaCl_2: i=3" },
      { do:"Compute the effective particle molality.", math:"0.100,  0.200,  0.300 m" },
      { do:"Larger effective molality means larger depression, so a lower freezing point.", math:"\\Delta T_f = 0.186, 0.372, 0.558 degC" },
      { do:"Rank freezing points from highest to lowest.", math:"glucose (-0.186) > NaCl (-0.372) > CaCl_2 (-0.558)" }
    ], ans:"glucose > NaCl > CaCl_2  (highest to lowest freezing point)" },
  { t:"tip", title:"Why road crews use CaCl₂", x:"At equal molality, calcium chloride depresses the freezing point 50% more than sodium chloride because it releases three ions instead of two. It is more expensive, so it gets used when temperatures are low enough that NaCl stops working." }
],
cards:[
  { front:"What is the van't Hoff factor **i**?", back:"The number of particles released per formula unit when a solute dissolves. It multiplies every colligative property formula." },
  { front:"i values for glucose, NaCl, CaCl₂, Al₂(SO₄)₃", back:"1 · 2 · 3 · 5. Write the dissociation equation and count the ions." },
  { front:"How do the colligative formulas change for electrolytes?", back:"Insert i: ΔT_f = i K_f m, ΔT_b = i K_b m, Π = i MRT." },
  { front:"What is i for a weak electrolyte like acetic acid?", back:"Slightly above 1 (around 1.02), because only a small fraction of molecules ionize." },
  { front:"Why are measured i values below the ideal?", back:"Ion pairing — oppositely charged ions travel together briefly and act as one particle. The effect grows with concentration and ion charge." },
  { front:"Why does CaCl₂ melt ice better than NaCl at equal molality?", back:"It releases 3 ions per formula unit versus 2, giving 50% more freezing point depression." }
],
quiz:[
  { q:"The ideal van't Hoff factor for [[K2SO4]] is", choices:["1","2","3","4"], a:2, why:"K₂SO₄ → 2K⁺ + SO₄²⁻, giving 3 particles per formula unit." },
  { q:"Which 0.10 m solution has the **lowest** freezing point?", choices:["glucose","NaCl","CaCl₂","Al₂(SO₄)₃"], a:3, why:"Al₂(SO₄)₃ has i = 5, the largest particle count, so the greatest depression and the lowest freezing point." },
  { q:"Measured van't Hoff factors are typically slightly less than ideal because of", choices:["evaporation","ion pairing","temperature error","incomplete dissolving"], a:1, why:"Some oppositely charged ions associate briefly, reducing the effective number of independent particles." },
  { q:"A 0.10 m solution of a nonelectrolyte and a 0.050 m solution of [[NaCl]] have", choices:[
    "different freezing points",
    "approximately the same freezing point",
    "the same boiling point but different freezing points",
    "no colligative effects"
  ], a:1, why:"Effective particle molality is 0.10 for the nonelectrolyte and 0.050 × 2 = 0.10 for NaCl — the same, so the effects match." },
  { q:"For [[CH3COOH]] in water, i is closest to", choices:["1.0","1.5","2.0","3.0"], a:0, why:"Acetic acid is a weak acid that ionizes only about 1%, so i is barely above 1." }
],
problems:[
  { q:"What is the **freezing point** (°C) of a 0.200 m aqueous [[NaCl]] solution? (K_f = 1.86 °C/m, use ideal i)",
    answer:-0.744, unit:"degC", tol:0.02,
    hint:"NaCl gives i = 2. Include it in the formula.",
    solution:[
      { do:"Identify i.", math:"NaCl -> Na^+ + Cl^-,  i = 2" },
      { do:"Apply ΔT_f = i K_f m.", math:"\\Delta T_f = (2)(1.86)(0.200) = 0.744 degC" },
      { do:"Subtract from 0 °C.", math:"= -0.744 degC" }
    ] },
  { q:"Calculate the **osmotic pressure** (atm) of a 0.0150 M [[CaCl2]] solution at 298 K. (use ideal i)",
    answer:1.10, unit:"atm", tol:0.03,
    hint:"CaCl₂ gives i = 3. Use Π = iMRT.",
    solution:[
      { do:"Identify i.", math:"CaCl_2 -> Ca^{2+} + 2Cl^-,  i = 3" },
      { do:"Apply the formula.", math:"\\Pi = (3)(0.0150)(0.08206)(298)" },
      { do:"Compute.", math:"= 1.10 atm" }
    ] }
]
},

/* ---------------- 12.6 ---------------- */
{
id:"12.6", title:"Mixtures of Volatile Substances",
objectives:["Apply Raoult's law to two volatile components","Calculate total vapor pressure","Determine vapor composition","Explain fractional distillation"],
blocks:[
  { t:"p", x:"When **both** components of a solution are volatile, each contributes its own partial pressure and the total is their sum. This combines Raoult's law with Dalton's law of partial pressures." },
  { t:"eq", hero:true, eq:"P_{total} = X_A P^\\circ_A + X_B P^\\circ_B",
    cap:"Each component's contribution is its mole fraction **in the liquid** times its pure vapor pressure." },
  { t:"fig", v:"raoult", cap:"Both partial pressures vary linearly with composition, and the total is their sum." },
  { t:"idea", title:"The vapor is richer in the more volatile component", x:"This is the key result. If A has a higher pure vapor pressure than B, then the vapor above the solution contains a **larger** mole fraction of A than the liquid does. The more volatile component escapes preferentially — and that difference is what makes distillation possible." },
  { t:"eq", eq:"Y_A = P_A / P_{total}", cap:"Mole fraction of A in the **vapor**. Use capital Y for vapor and X for liquid to keep them straight." },
  { t:"ex", label:"Vapor composition", q:"A solution is 0.400 mole fraction benzene (P° = 95.1 torr) and 0.600 mole fraction toluene (P° = 28.4 torr). Find the total vapor pressure and the mole fraction of benzene in the vapor.",
    steps:[
      { do:"Partial pressure of each component in the liquid.", math:"P_{ben} = (0.400)(95.1) = 38.04 torr \\\\ P_{tol} = (0.600)(28.4) = 17.04 torr" },
      { do:"Total vapor pressure.", math:"P_{total} = 38.04 + 17.04 = 55.1 torr" },
      { do:"Mole fraction of benzene in the vapor.", math:"Y_{ben} = 38.04/55.1 = 0.690" },
      { do:"Compare: the liquid was 0.400 benzene but the vapor is 0.690 benzene.", why:"The more volatile component is strongly enriched in the vapor — exactly what distillation exploits." }
    ], ans:"P_{total} = 55.1 torr,  Y_{benzene} = 0.690" },
  { t:"h", x:"Fractional distillation" },
  { t:"p", x:"Condense that enriched vapor and you have a liquid richer in benzene than you started with. Boil it again and the new vapor is richer still. Repeating this many times separates the components — that is **fractional distillation**, and a distillation column simply stacks many such cycles into one apparatus." },
  { t:"p", x:"This is how crude oil is refined into gasoline, kerosene, and diesel, and how ethanol is concentrated from fermented mash." },
  { t:"h", x:"Deviations from ideal behavior" },
  { t:"table", cap:"When Raoult's law fails", head:["Deviation","Cause","Example"], rows:[
    ["**Negative** (P below predicted)","A–B attractions are **stronger** than A–A and B–B, so molecules escape less readily","acetone + chloroform (they hydrogen bond to each other)"],
    ["**Positive** (P above predicted)","A–B attractions are **weaker** than the pure-component attractions, so molecules escape more easily","ethanol + hexane"]
  ]},
  { t:"tip", x:"An ideal solution requires A–B attractions to be about the same strength as A–A and B–B. Benzene and toluene are nearly ideal because they are chemically very similar. The more different two substances are, the larger the deviation you should expect." }
],
cards:[
  { front:"Total vapor pressure of a two-component volatile mixture", back:"P_total = X_A P°_A + X_B P°_B — Raoult's law applied to each component, then summed." },
  { front:"Is the vapor richer or poorer in the more volatile component?", back:"RICHER. The more volatile component escapes preferentially, which is the basis of distillation." },
  { front:"How do you find vapor composition?", back:"Y_A = P_A / P_total. Use Y for vapor mole fraction and X for liquid." },
  { front:"What is fractional distillation?", back:"Repeated vaporize-and-condense cycles, each enriching the more volatile component further. A distillation column stacks many cycles." },
  { front:"What causes a NEGATIVE deviation from Raoult's law?", back:"A–B attractions stronger than A–A and B–B, so molecules escape less readily and pressure is below predicted. Example: acetone + chloroform." },
  { front:"What causes a POSITIVE deviation from Raoult's law?", back:"A–B attractions weaker than the pure-component attractions, so molecules escape more easily. Example: ethanol + hexane." },
  { front:"When is a solution nearly ideal?", back:"When A–B attractions are about equal to A–A and B–B — typically when the two substances are chemically similar, like benzene and toluene." }
],
quiz:[
  { q:"A solution of two volatile liquids has X_A = 0.50, P°_A = 100 torr, P°_B = 40 torr. The total vapor pressure is", choices:["70 torr","140 torr","50 torr","20 torr"], a:0, why:"P_total = (0.50)(100) + (0.50)(40) = 50 + 20 = 70 torr." },
  { q:"In the solution above, the mole fraction of A in the **vapor** is", choices:["0.50","0.71","0.29","1.00"], a:1, why:"Y_A = 50/70 = 0.71. The vapor is enriched in A because A is more volatile." },
  { q:"Fractional distillation works because", choices:[
    "the vapor has the same composition as the liquid",
    "the vapor is enriched in the more volatile component",
    "boiling points are identical",
    "the liquids react"
  ], a:1, why:"Each vaporize-condense cycle enriches the more volatile component further, and repeating the cycle achieves separation." },
  { q:"A **negative** deviation from Raoult's law occurs when", choices:[
    "A–B attractions are weaker than A–A and B–B",
    "A–B attractions are stronger than A–A and B–B",
    "the solution is very dilute",
    "one component is nonvolatile"
  ], a:1, why:"Stronger cross-attractions hold molecules in the liquid, giving a vapor pressure below the ideal prediction." },
  { q:"Benzene and toluene form a nearly ideal solution because they", choices:[
    "react with each other",
    "are chemically very similar, so A–B attractions match A–A and B–B",
    "have identical vapor pressures",
    "are both ionic"
  ], a:1, why:"Ideal behavior requires comparable intermolecular attractions in all combinations, which similar molecules provide." }
],
problems:[
  { q:"A solution contains 0.300 mole fraction of A (P° = 120. torr) and 0.700 of B (P° = 40.0 torr). What is the **total vapor pressure** in torr?",
    answer:64.0, unit:"torr", tol:0.02,
    hint:"Apply Raoult's law to each component and add.",
    solution:[
      { do:"Partial pressure of A.", math:"(0.300)(120.) = 36.0 torr" },
      { do:"Partial pressure of B.", math:"(0.700)(40.0) = 28.0 torr" },
      { do:"Sum.", math:"36.0 + 28.0 = 64.0 torr" }
    ] },
  { q:"Using the solution above, what is the mole fraction of **A in the vapor**?",
    answer:0.563, unit:"", tol:0.03,
    hint:"Y_A = P_A / P_total.",
    solution:[
      { do:"Divide A's partial pressure by the total.", math:"Y_A = 36.0/64.0" },
      { do:"Compute.", math:"= 0.563" },
      { do:"The liquid was 0.300 A but the vapor is 0.563 A.", why:"Enrichment in the more volatile component, as expected." }
    ] }
]
}

]});
