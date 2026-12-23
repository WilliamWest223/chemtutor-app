/* Chapter 3 — Equations, the Mole, and Chemical Formulas */
CT.chapter({
id: 3, course: 1,
title: "Equations, the Mole, and Chemical Formulas",
blurb: "The most important chapter in Chem 1. The mole is the bridge between the grams you can weigh and the atoms that actually react. Everything downstream depends on this.",
sections: [

/* ---------------- 3.1 ---------------- */
{
id:"3.1", title:"Chemical Equations",
objectives:["Write and balance chemical equations","Identify acids and bases","Recognize neutralization, combustion, and redox reactions","Assign oxidation numbers"],
blocks:[
  { t:"p", x:"A chemical equation is shorthand for what happens in a reaction. **Reactants** on the left, **products** on the right, arrow in between meaning *produces*." },
  { t:"defs", items:[
    ["Reactants","The substances consumed. Written left of the arrow."],
    ["Products","The substances formed. Written right of the arrow."],
    ["Coefficients","The big numbers in front of a formula. They say how many units of that substance participate."],
    ["Subscripts","The small numbers inside a formula. They are part of the compound's identity and you may **never** change them to balance."],
    ["State symbols","(s) solid · (l) liquid · (g) gas · (aq) dissolved in water"]
  ]},
  { t:"warn", title:"The rule that breaks the most homework", x:"To balance an equation you may **only** change coefficients. Changing a subscript changes the substance. Turning [[H2O]] into [[H2O2]] to balance oxygen turns water into hydrogen peroxide — a completely different chemical." },

  { t:"h", x:"How to balance" },
  { t:"steps", title:"A reliable order of operations", items:[
    { do:"Write correct formulas for everything. Do not touch them again.", why:"A balanced equation with a wrong formula is worthless." },
    { do:"Start with the **most complicated** molecule and give it a coefficient of 1.", why:"It constrains the most atoms at once." },
    { do:"Balance elements that appear in only ONE compound on each side first.", why:"Usually carbon, then hydrogen." },
    { do:"Balance **oxygen last**, and free elements ([[O2]], [[H2]], metals) very last.", why:"A lone element can absorb any leftover with a fractional coefficient." },
    { do:"Clear fractions by multiplying every coefficient through.", math:"C_5H_{12} + 8O_2 -> 5CO_2 + 6H_2O" },
    { do:"Count every element on both sides to verify.", why:"Never skip this. It takes ten seconds and catches most errors." }
  ]},
  { t:"ex", label:"Balancing a combustion reaction", q:"Balance the combustion of pentane: [[C5H12]] + [[O2]] → [[CO2]] + [[H2O]]",
    steps:[
      { do:"Assume one molecule of the most complicated substance, C₅H₁₂.", math:"1 C_5H_{12} + O_2 -> CO_2 + H_2O" },
      { do:"Balance carbon: 5 C on the left, so 5 CO₂.", math:"C_5H_{12} + O_2 -> 5CO_2 + H_2O" },
      { do:"Balance hydrogen: 12 H on the left, and each water has 2, so 6 H₂O.", math:"C_5H_{12} + O_2 -> 5CO_2 + 6H_2O" },
      { do:"Count oxygen on the right: 5(2) + 6(1) = 16.", why:"Now the free element absorbs whatever is needed." },
      { do:"Left side needs 16 O, and O₂ carries 2 each, so 8 O₂.", math:"C_5H_{12} + 8O_2 -> 5CO_2 + 6H_2O" },
      { do:"Verify: C 5=5, H 12=12, O 16=16.", why:"Balanced." }
    ], ans:"C_5H_{12} + 8O_2 -> 5CO_2 + 6H_2O" },

  { t:"h", x:"Reaction types you must recognize" },
  { t:"table", cap:"The four types this course cares about", head:["Type","Pattern","Example"], rows:[
    ["**Combustion**","hydrocarbon + [[O2]] → [[CO2]] + [[H2O]]","[[CH4]] + 2[[O2]] → [[CO2]] + 2[[H2O]]"],
    ["**Neutralization**","acid + base → salt + water","[[HCl]] + [[NaOH]] → [[NaCl]] + [[H2O]]"],
    ["**Precipitation**","two solutions → an insoluble solid","[[AgNO3]] + [[NaCl]] → [[AgCl]](s) + [[NaNO3]]"],
    ["**Redox**","electrons transfer; oxidation numbers change","[[Zn]] + [[CuSO4]] → [[ZnSO4]] + [[Cu]]"]
  ]},
  { t:"p", x:"An **acid** produces [[H^+]] in water; a **base** produces [[OH^-]]. When they meet, the H⁺ and OH⁻ combine into water and the leftover ions form a salt. That is neutralization." },

  { t:"h", x:"Oxidation numbers" },
  { t:"fig", v:"oxidationNumbers", cap:"Apply these rules in order. Later rules yield to earlier ones when they conflict." },
  { t:"p", x:"An oxidation number is a bookkeeping charge — what an atom's charge *would* be if every bond were fully ionic. It is not a real charge, but it tells you reliably when electrons have moved." },
  { t:"ex", label:"Assigning oxidation numbers", q:"Find the oxidation number of sulfur in [[H2SO4]].",
    steps:[
      { do:"Assign the easy atoms from the rules.", math:"H = +1 each, O = -2 each" },
      { do:"The compound is neutral, so all oxidation numbers must sum to zero.", math:"2(+1) + S + 4(-2) = 0" },
      { do:"Simplify.", math:"2 + S - 8 = 0" },
      { do:"Solve.", math:"S = +6" }
    ], ans:"S = +6" },
  { t:"tip", title:"OIL RIG", x:"**O**xidation **I**s **L**oss of electrons (oxidation number goes **up**). **R**eduction **I**s **G**ain of electrons (oxidation number goes **down**). Reduction sounds like it should mean losing something — it means the *charge* is reduced." }
],
cards:[
  { front:"What may you change when balancing an equation?", back:"Coefficients only. Never subscripts — changing a subscript changes the substance." },
  { front:"Best order for balancing", back:"Start with the most complicated molecule. Balance elements appearing in only one compound per side, then hydrogen, then oxygen, then free elements last." },
  { front:"State symbols", back:"(s) solid · (l) liquid · (g) gas · (aq) aqueous, dissolved in water" },
  { front:"General combustion equation", back:"hydrocarbon + O₂ → CO₂ + H₂O" },
  { front:"General neutralization equation", back:"acid + base → salt + water" },
  { front:"Oxidation number rules: free element, O, H", back:"Free element = 0. Oxygen usually −2 (−1 in peroxides). Hydrogen +1 with nonmetals, −1 in metal hydrides." },
  { front:"Sum rule for oxidation numbers", back:"They sum to 0 in a neutral compound, and to the ion's charge in a polyatomic ion." },
  { front:"What does OIL RIG stand for?", back:"Oxidation Is Loss (of electrons, ox. number increases). Reduction Is Gain (ox. number decreases)." },
  { front:"Oxidation number of S in H₂SO₄", back:"+6. From 2(+1) + S + 4(−2) = 0." }
],
quiz:[
  { q:"When balancing [[Fe]] + [[O2]] → [[Fe2O3]], the correct coefficients are", choices:["1, 1, 1","2, 3, 2","4, 3, 2","2, 3, 1"], a:2, why:"4Fe + 3O₂ → 2Fe₂O₃. Check: Fe 4 = 2(2) = 4 ✓, O 3(2) = 6 = 2(3) = 6 ✓." },
  { q:"What is the oxidation number of Cr in [[Cr2O7^2-]]?", choices:["+3","+6","+7","−2"], a:1, why:"O is −2 each, seven of them gives −14. The ion charge is −2, so 2Cr − 14 = −2, giving 2Cr = +12 and Cr = +6." },
  { q:"Which change is NOT allowed when balancing an equation?", choices:["Adding a coefficient of 2 in front of H₂O","Changing H₂O to H₂O₂","Using a fractional coefficient temporarily","Adding a coefficient of 3 in front of O₂"], a:1, why:"Changing a subscript creates a different compound. Coefficients, including temporary fractions, are fine." },
  { q:"The oxidation number of hydrogen in [[NaH]] is", choices:["+1","0","−1","+2"], a:2, why:"Sodium is a metal and is +1. For the neutral compound to sum to zero, H must be −1. This is a metal hydride — the exception to the usual +1." },
  { q:"[[HNO3]] + [[KOH]] → [[KNO3]] + [[H2O]] is best classified as", choices:["combustion","neutralization","precipitation","decomposition"], a:1, why:"An acid plus a base producing a salt and water is the definition of neutralization." },
  { q:"In the reaction [[Zn]] + [[Cu^2+]] → [[Zn^2+]] + [[Cu]], zinc is", choices:["oxidized, losing 2 electrons","reduced, gaining 2 electrons","oxidized, gaining 2 electrons","unchanged"], a:0, why:"Zn goes from oxidation number 0 to +2. The number increased, so it lost electrons — that is oxidation." }
],
problems:[
  { q:"Balance: ___[[C3H8]] + ___[[O2]] → ___[[CO2]] + ___[[H2O]]. What is the coefficient on **O₂**?",
    answer:5, tol:0,
    hint:"Balance C, then H, then count the oxygens you need on the right.",
    solution:[
      { do:"Start with 1 C₃H₈. Balance carbon.", math:"C_3H_8 + O_2 -> 3CO_2 + H_2O" },
      { do:"Balance hydrogen: 8 H means 4 H₂O.", math:"C_3H_8 + O_2 -> 3CO_2 + 4H_2O" },
      { do:"Count O on the right.", math:"3(2) + 4(1) = 10" },
      { do:"O₂ carries 2 each, so you need 5.", math:"C_3H_8 + 5O_2 -> 3CO_2 + 4H_2O" }
    ] },
  { q:"What is the oxidation number of **manganese** in [[MnO4^-]]?",
    answer:7, tol:0,
    hint:"Four oxygens at −2 each, and the whole ion carries −1.",
    solution:[
      { do:"Assign oxygen.", math:"4 \\times (-2) = -8" },
      { do:"Set the sum equal to the ion charge.", math:"Mn + (-8) = -1" },
      { do:"Solve.", math:"Mn = +7" }
    ] },
  { q:"Balance: ___[[Al]] + ___[[HCl]] → ___[[AlCl3]] + ___[[H2]]. What is the coefficient on **HCl**?",
    answer:6, tol:0,
    hint:"Try 2 Al first, then see how many Cl you need.",
    solution:[
      { do:"Use 2 Al so the hydrogen comes out even.", math:"2Al + HCl -> 2AlCl_3 + H_2" },
      { do:"2 AlCl₃ needs 6 Cl, so 6 HCl.", math:"2Al + 6HCl -> 2AlCl_3 + H_2" },
      { do:"6 HCl supplies 6 H, which makes 3 H₂.", math:"2Al + 6HCl -> 2AlCl_3 + 3H_2" }
    ] }
]
},

/* ---------------- 3.2 ---------------- */
{
id:"3.2", title:"The Mole and Molar Mass",
objectives:["Define the mole and Avogadro's number","Calculate molar mass from a formula","Convert among grams, moles, and particles"],
blocks:[
  { t:"idea", title:"Why the mole exists", x:"Atoms are absurdly small. You cannot count them and you cannot weigh one. But you *can* weigh a pile. The mole is the conversion factor between the pile you weigh and the atoms that react. Every stoichiometry problem you will ever do routes through it." },
  { t:"eq", hero:true, eq:"1 mol = 6.022 \\times 10^{23} particles",
    cap:"**Avogadro's number.** A mole is just a count — like a dozen, only unimaginably bigger." },
  { t:"analogy", x:"A dozen eggs is 12 eggs. A dozen elephants is 12 elephants. Same count, wildly different mass. A mole of carbon is 6.022×10²³ carbon atoms weighing 12.011 g; a mole of gold is the same count weighing 197 g. The **number** is fixed; the **mass** depends on what you are counting." },
  { t:"p", x:"How big is 6.022×10²³? If you had that many grains of sand, you could cover the entire United States about 20 cm deep. It is not a number you have intuition for — that is fine, treat it as a conversion factor." },

  { t:"h", x:"Molar mass" },
  { t:"p", x:"**Molar mass** is the mass in grams of one mole of a substance, in g/mol. Here is the elegant part: the molar mass in g/mol is numerically identical to the atomic or formula mass in amu. Carbon is 12.011 amu per atom and 12.011 g per mole. That was engineered on purpose when the amu was defined." },
  { t:"steps", title:"Calculating molar mass", items:[
    { do:"Write the formula and count every atom, remembering to distribute through parentheses.", why:"Ca(NO₃)₂ has 1 Ca, 2 N, and 6 O — not 3 O." },
    { do:"Look up each element's atomic mass.", why:"Use the periodic table in this app; click any element." },
    { do:"Multiply each mass by its count and add everything up.", math:"M = \\Sigma (count \\times atomic mass)" }
  ]},
  { t:"ex", label:"Molar mass with parentheses", q:"Calculate the molar mass of calcium nitrate, [[Ca(NO3)2]].",
    steps:[
      { do:"Count atoms carefully — the subscript 2 distributes across everything inside the parentheses.", math:"Ca: 1,   N: 1 \\times 2 = 2,   O: 3 \\times 2 = 6" },
      { do:"Multiply each by its atomic mass.", math:"Ca: 1(40.08) = 40.08 \\\\ N: 2(14.01) = 28.02 \\\\ O: 6(16.00) = 96.00" },
      { do:"Sum.", math:"40.08 + 28.02 + 96.00 = 164.10 g/mol" }
    ], ans:"164.10 g/mol" },

  { t:"h", x:"The mole map" },
  { t:"fig", v:"moleMap", cap:"Moles sit at the center. To get from any outer box to any other, you must pass through the middle." },
  { t:"table", cap:"The four conversions", center:true, head:["From","To","Multiply by"], rows:[
    ["grams","moles","1 / molar mass"],
    ["moles","grams","molar mass"],
    ["moles","particles","6.022 × 10²³"],
    ["particles","moles","1 / (6.022 × 10²³)"]
  ]},
  { t:"ex", label:"Grams to particles", q:"How many oxygen ATOMS are in 25.0 g of [[CO2]]?",
    steps:[
      { do:"Find the molar mass of CO₂.", math:"12.01 + 2(16.00) = 44.01 g/mol" },
      { do:"Convert grams to moles of CO₂.", math:"25.0 g \\times (1 mol / 44.01 g) = 0.5681 mol" },
      { do:"Convert moles to molecules.", math:"0.5681 \\times 6.022\\times10^{23} = 3.421\\times10^{23} molecules" },
      { do:"Each CO₂ molecule contains 2 oxygen atoms.", math:"3.421\\times10^{23} \\times 2 = 6.84\\times10^{23} atoms" }
    ], ans:"6.84 \\times 10^{23} O atoms" },
  { t:"warn", x:"Read the question carefully: **molecules** of CO₂ and **atoms** of O differ by a factor of 2. Exam questions exploit this constantly. Underline whether it asks for molecules, formula units, or atoms of a specific element." }
],
cards:[
  { front:"What is a mole?", back:"6.022 × 10²³ particles — Avogadro's number. It is a counting unit, like a dozen." },
  { front:"What is molar mass and its units?", back:"The mass of one mole of a substance, in g/mol. Numerically equal to the formula mass in amu." },
  { front:"grams → moles", back:"Divide by the molar mass." },
  { front:"moles → particles", back:"Multiply by 6.022 × 10²³." },
  { front:"Molar mass of Ca(NO₃)₂", back:"164.10 g/mol. 1 Ca (40.08) + 2 N (28.02) + 6 O (96.00). The subscript 2 distributes to everything in the parentheses." },
  { front:"Why does every stoichiometry problem go through moles?", back:"Balanced-equation coefficients are ratios of MOLES, not grams. Moles are the only currency the equation understands." },
  { front:"How many O atoms in 1 mole of CO₂?", back:"2 moles of O atoms = 1.204 × 10²⁴ atoms. One molecule contains two O atoms." }
],
quiz:[
  { q:"The molar mass of [[Al2(SO4)3]] is closest to", choices:["150 g/mol","278 g/mol","342 g/mol","450 g/mol"], a:2, why:"2 Al (53.96) + 3 S (96.21) + 12 O (192.00) = 342.17 g/mol. Remember the 3 distributes: 3 × 4 = 12 oxygens." },
  { q:"How many moles are in 88.0 g of [[CO2]] (44.01 g/mol)?", choices:["0.500 mol","1.00 mol","2.00 mol","44.0 mol"], a:2, why:"88.0 / 44.01 = 2.00 mol. Dividing grams by molar mass always gives moles." },
  { q:"Which sample contains the greatest number of ATOMS?", choices:["1 mol He","1 mol H₂O","1 mol CO₂","1 mol CH₄"], a:3, why:"Count atoms per formula unit: He = 1, H₂O = 3, CO₂ = 3, CH₄ = 5. One mole of CH₄ has 5 moles of atoms." },
  { q:"A 1.00 mol sample of iron and a 1.00 mol sample of aluminium have", choices:["the same mass","the same number of atoms","the same volume","the same density"], a:1, why:"Equal moles always means equal particle count (6.022 × 10²³ each). Their masses differ because their atomic masses differ." },
  { q:"How many molecules are in 0.250 mol of glucose?", choices:["1.51 × 10²³","2.41 × 10²⁴","6.02 × 10²³","4.15 × 10⁻²⁵"], a:0, why:"0.250 × 6.022 × 10²³ = 1.51 × 10²³ molecules." }
],
problems:[
  { q:"Calculate the **molar mass** of [[Mg(OH)2]].",
    answer:58.33, unit:"g/mol", tol:0.01,
    hint:"The subscript 2 applies to both the O and the H.",
    solution:[
      { do:"Count atoms: 1 Mg, 2 O, 2 H.", why:"The parentheses subscript distributes." },
      { do:"Multiply and add.", math:"24.31 + 2(16.00) + 2(1.008) = 24.31 + 32.00 + 2.02" },
      { do:"Total.", math:"= 58.33 g/mol" }
    ] },
  { q:"How many **moles** are in 45.0 g of [[NaCl]] (58.44 g/mol)?",
    answer:0.770, unit:"mol", tol:0.02,
    hint:"Divide the mass by the molar mass.",
    solution:"45.0 g × (1 mol / 58.44 g) = 0.770 mol NaCl." },
  { q:"What is the **mass in grams** of 3.50 mol of [[H2SO4]] (98.09 g/mol)?",
    answer:343, unit:"g", tol:0.02,
    hint:"Moles to grams means multiplying by molar mass.",
    solution:"3.50 mol × 98.09 g/mol = 343 g (three sig figs)." },
  { q:"How many **hydrogen atoms** are in 2.00 mol of [[C6H12O6]]?",
    answer:1.445e25, unit:"atoms", tol:0.02,
    hint:"Each glucose molecule has 12 H. Find moles of H first, then multiply by Avogadro's number.",
    solution:[
      { do:"Moles of H atoms.", math:"2.00 mol glucose \\times 12 = 24.0 mol H" },
      { do:"Convert to atoms.", math:"24.0 \\times 6.022\\times10^{23} = 1.445\\times10^{25} atoms" }
    ] }
]
},

/* ---------------- 3.3 ---------------- */
{
id:"3.3", title:"Chemical Formulas from Composition",
objectives:["Calculate percent composition from a formula","Determine an empirical formula from percent composition","Determine a molecular formula from empirical formula and molar mass"],
blocks:[
  { t:"h", x:"Percent composition" },
  { t:"eq", eq:"\\% element = (mass of that element in 1 mol / molar mass) \\times 100",
    cap:"What fraction of the compound's mass comes from each element." },
  { t:"ex", label:"Percent composition", q:"What is the mass percent of oxygen in [[H2O]]?",
    steps:[
      { do:"Molar mass of water.", math:"2(1.008) + 16.00 = 18.02 g/mol" },
      { do:"Mass contributed by oxygen in one mole.", math:"16.00 g" },
      { do:"Divide and multiply by 100.", math:"(16.00 / 18.02) \\times 100 = 88.8 \\%" }
    ], ans:"88.8 \\% oxygen" },

  { t:"h", x:"Empirical formula from percent composition" },
  { t:"fig", v:"empiricalMolecular", cap:"The route from lab data to a formula. Percent composition is what combustion analysis actually gives you." },
  { t:"steps", title:"The four-step recipe", items:[
    { do:"**Assume 100 g of sample.** Percentages become grams directly.", why:"37.5% C becomes 37.5 g C. This trick makes the problem concrete at no cost." },
    { do:"**Convert each mass to moles** by dividing by that element's atomic mass.", why:"Formulas are ratios of atoms, and moles are proportional to atoms." },
    { do:"**Divide every mole value by the smallest one.**", why:"Forces the smallest ratio to exactly 1, revealing the pattern." },
    { do:"**Multiply all values by a small integer** if any are not whole numbers.", why:"x.5 → multiply by 2. x.33 or x.67 → multiply by 3. x.25 → multiply by 4." }
  ]},
  { t:"ex", label:"Full empirical formula", q:"A compound is 40.0% C, 6.7% H, and 53.3% O by mass. Find its empirical formula.",
    steps:[
      { do:"Assume 100 g, so percentages become grams.", math:"40.0 g C,  6.7 g H,  53.3 g O" },
      { do:"Convert each to moles.", math:"C: 40.0/12.01 = 3.331 \\\\ H: 6.7/1.008 = 6.647 \\\\ O: 53.3/16.00 = 3.331" },
      { do:"Divide every value by the smallest (3.331).", math:"C: 1.000 \\\\ H: 1.995 \\\\ O: 1.000" },
      { do:"These are already essentially whole numbers.", math:"C_1H_2O_1" }
    ], ans:"CH_2O" },
  { t:"warn", x:"Round only when a value is within about 0.1 of a whole number. If you get 1.5, that is **not** 2 — multiply everything by 2. If you get 1.33, multiply by 3. Rounding 1.5 to 2 gives you the wrong compound." },

  { t:"h", x:"Molecular formula" },
  { t:"eq", hero:true, eq:"n = molar mass / empirical formula mass",
    cap:"Then multiply every subscript in the empirical formula by n. **n is always a whole number.**" },
  { t:"ex", label:"Empirical to molecular", q:"A compound has empirical formula CH₂O and a molar mass of 180.16 g/mol. Find the molecular formula.",
    steps:[
      { do:"Compute the empirical formula mass.", math:"12.01 + 2(1.008) + 16.00 = 30.03 g/mol" },
      { do:"Divide the true molar mass by it.", math:"n = 180.16 / 30.03 = 6.00" },
      { do:"Multiply every subscript by 6.", math:"C_{1\\times6}H_{2\\times6}O_{1\\times6}" }
    ], ans:"C_6H_{12}O_6  (glucose)" },
  { t:"tip", x:"If n comes out to something like 5.8 or 6.3, you almost certainly made an arithmetic slip — n must be a whole number. Recheck your empirical formula mass first." }
],
cards:[
  { front:"Percent composition formula", back:"% element = (mass of element in 1 mol ÷ molar mass) × 100" },
  { front:"Four steps to an empirical formula", back:"1) Assume 100 g so % becomes g. 2) Convert each to moles. 3) Divide all by the smallest. 4) Multiply by a small integer to clear decimals." },
  { front:"What do you do with a ratio of 1.5?", back:"Multiply everything by 2. Never round 1.5 up — that changes the compound." },
  { front:"What do you do with a ratio of 1.33?", back:"Multiply everything by 3 (1.33 ≈ 4/3)." },
  { front:"How do you get a molecular formula from an empirical one?", back:"n = molar mass ÷ empirical formula mass, then multiply every subscript by n. n is always a whole number." },
  { front:"Why assume 100 g in an empirical formula problem?", back:"Percentages convert directly to grams, and the final ratio is unaffected by the total amount you assumed." }
],
quiz:[
  { q:"The mass percent of nitrogen in [[NH3]] (17.03 g/mol) is", choices:["17.8%","82.2%","14.0%","5.9%"], a:1, why:"14.01 / 17.03 × 100 = 82.3%. Nitrogen dominates because it is far heavier than the three hydrogens." },
  { q:"An analysis gives mole ratios C : H = 1.00 : 2.50. The empirical formula is", choices:["CH₂","CH₃","C₂H₅","C₄H₁₀"], a:2, why:"2.50 is not close to a whole number. Multiply both by 2: C₂H₅. Rounding 2.5 to 3 would give the wrong compound." },
  { q:"A compound has empirical formula CH and molar mass 78.11 g/mol. Its molecular formula is", choices:["CH","C₂H₂","C₃H₃","C₆H₆"], a:3, why:"Empirical mass of CH = 13.02. n = 78.11 / 13.02 = 6. Multiply subscripts by 6 to get C₆H₆ (benzene)." },
  { q:"In an empirical formula calculation, why do you divide all mole values by the smallest?", choices:[
    "To convert moles to grams",
    "To force the smallest value to 1 and reveal the whole-number ratio",
    "To find the molar mass",
    "To eliminate the need for Avogadro's number"
  ], a:1, why:"Setting the smallest to exactly 1 makes the other ratios immediately readable." },
  { q:"Two compounds have the same empirical formula. They must have the same", choices:["molar mass","percent composition","molecular formula","physical properties"], a:1, why:"The same atom ratio means the same mass ratio, hence identical percent composition. Their molar masses and molecular formulas can differ by a factor of n." }
],
problems:[
  { q:"Calculate the **mass percent of carbon** in [[C2H6]] (30.07 g/mol).",
    answer:79.9, unit:"%", tol:0.02,
    hint:"Two carbons contribute 2 × 12.01 g per mole.",
    solution:[
      { do:"Mass of carbon in one mole.", math:"2 \\times 12.01 = 24.02 g" },
      { do:"Divide by the molar mass and multiply by 100.", math:"(24.02 / 30.07) \\times 100 = 79.9 \\%" }
    ] },
  { q:"A compound is 26.7% C, 2.2% H, and 71.1% O. Determine its empirical formula. **How many oxygen atoms** are in it?",
    answer:2, tol:0,
    hint:"Assume 100 g, convert to moles, divide by the smallest.",
    solution:[
      { do:"Assume 100 g and convert to moles.", math:"C: 26.7/12.01 = 2.223 \\\\ H: 2.2/1.008 = 2.18 \\\\ O: 71.1/16.00 = 4.444" },
      { do:"Divide all by the smallest (2.18).", math:"C: 1.02 \\approx 1,  H: 1.00,  O: 2.04 \\approx 2" },
      { do:"Empirical formula is CHO₂.", why:"Two oxygen atoms. This is the empirical formula of oxalic acid, H₂C₂O₄." }
    ] },
  { q:"A hydrocarbon has empirical formula CH₂ and a molar mass of 70.13 g/mol. What is the value of **n**?",
    answer:5, tol:0,
    hint:"Empirical formula mass of CH₂ is 14.03 g/mol.",
    solution:[
      { do:"Empirical formula mass.", math:"12.01 + 2(1.008) = 14.03" },
      { do:"Divide.", math:"n = 70.13 / 14.03 = 5.00" },
      { do:"Molecular formula is C₅H₁₀.", why:"n must come out a whole number." }
    ] }
]
},

/* ---------------- 3.4 ---------------- */
{
id:"3.4", title:"Mass Relationships in Chemical Reactions",
objectives:["Use mole ratios from balanced equations","Perform mass-to-mass stoichiometry","Calculate theoretical, actual, and percent yield"],
blocks:[
  { t:"idea", title:"What a balanced equation really tells you", x:"Coefficients are **mole ratios**, never mass ratios. In 2[[H2]] + [[O2]] → 2[[H2O]], the 2:1:2 means two moles of hydrogen react with one mole of oxygen. It does **not** mean 2 grams with 1 gram. This single misunderstanding is behind most stoichiometry errors." },
  { t:"fig", v:"stoichRoadmap", cap:"Every mass-to-mass problem is these three moves. The middle move is the only one that uses the balanced equation." },
  { t:"ex", label:"Mass-to-mass stoichiometry", q:"How many grams of [[H2O]] form when 10.0 g of [[H2]] burns completely? 2[[H2]] + [[O2]] → 2[[H2O]]",
    steps:[
      { do:"Confirm the equation is balanced.", why:"H: 4 = 4 ✓, O: 2 = 2 ✓. Never skip this — the coefficients are the whole point." },
      { do:"**Grams A to moles A.** Molar mass of H₂ is 2.016 g/mol.", math:"10.0 g \\times (1 mol / 2.016 g) = 4.960 mol H_2" },
      { do:"**Mole ratio from the equation:** 2 H₂ produces 2 H₂O, so 1:1.", math:"4.960 mol H_2 \\times (2 mol H_2O / 2 mol H_2) = 4.960 mol H_2O" },
      { do:"**Moles B to grams B.** Molar mass of H₂O is 18.02 g/mol.", math:"4.960 \\times 18.02 = 89.4 g" },
      { do:"Sanity check: mass increased because oxygen was added.", why:"Good — the answer should exceed 10.0 g." }
    ], ans:"89.4 g H_2O" },
  { t:"tip", x:"Write the mole ratio as a fraction with the **unit you want on top** and the **unit you have on the bottom**. That way it cancels automatically and you can never invert it by accident." },

  { t:"h", x:"Percent yield" },
  { t:"p", x:"Reactions rarely give you everything the math promises. Product sticks to glassware, side reactions occur, and some reactions simply do not go to completion." },
  { t:"defs", items:[
    ["Theoretical yield","The maximum mass of product possible, from stoichiometry. What the calculation predicts."],
    ["Actual yield","What you actually recovered and weighed in lab. Always given in the problem — never calculated."],
    ["Percent yield","(actual ÷ theoretical) × 100"]
  ]},
  { t:"eq", hero:true, eq:"\\% yield = (actual yield / theoretical yield) \\times 100" },
  { t:"warn", x:"A percent yield **above 100%** is not a triumph — it means your product was contaminated, most often with leftover solvent that was not fully dried off. If you calculate over 100%, check whether you swapped actual and theoretical." },
  { t:"ex", label:"Percent yield", q:"A reaction should produce 24.5 g of product. A student isolates 19.8 g. What is the percent yield?",
    steps:[
      { do:"Identify which is which.", why:"24.5 g is calculated → theoretical. 19.8 g was weighed → actual." },
      { do:"Apply the formula.", math:"(19.8 / 24.5) \\times 100" },
      { do:"Compute.", math:"= 80.8 \\%" }
    ], ans:"80.8 \\%" }
],
cards:[
  { front:"What do coefficients in a balanced equation represent?", back:"MOLE ratios — never mass ratios. This is why every problem converts to moles first." },
  { front:"The three steps of mass-to-mass stoichiometry", back:"grams A → moles A (÷ molar mass A) → moles B (× mole ratio) → grams B (× molar mass B)" },
  { front:"Theoretical vs actual yield", back:"**Theoretical** = maximum predicted by stoichiometry. **Actual** = what you recovered in lab (always given, never calculated)." },
  { front:"Percent yield formula", back:"% yield = (actual / theoretical) × 100" },
  { front:"What does a yield over 100% mean?", back:"Contamination — usually residual solvent — or you swapped actual and theoretical." },
  { front:"How should you write a mole ratio so it cannot be inverted?", back:"Put the substance you WANT on top and the one you HAVE on the bottom, so the unwanted unit cancels." }
],
quiz:[
  { q:"For [[N2]] + 3[[H2]] → 2[[NH3]], how many moles of [[NH3]] form from 6.0 mol of [[H2]] (with excess N₂)?", choices:["2.0 mol","4.0 mol","6.0 mol","9.0 mol"], a:1, why:"The ratio is 3 H₂ : 2 NH₃. So 6.0 mol H₂ × (2/3) = 4.0 mol NH₃." },
  { q:"The coefficients in 2[[H2]] + [[O2]] → 2[[H2O]] tell you that", choices:[
    "2 g of H₂ react with 1 g of O₂",
    "2 mol of H₂ react with 1 mol of O₂",
    "2 molecules of H₂ weigh the same as 1 molecule of O₂",
    "the reaction is exothermic"
  ], a:1, why:"Coefficients are always mole (or molecule) ratios. Converting to mass requires molar masses." },
  { q:"A student calculates a theoretical yield of 8.40 g and recovers 7.10 g. The percent yield is", choices:["118%","84.5%","1.30%","15.5%"], a:1, why:"(7.10 / 8.40) × 100 = 84.5%." },
  { q:"Which step in a mass-to-mass problem uses the balanced equation?", choices:["Converting grams of A to moles of A","Converting moles of A to moles of B","Converting moles of B to grams of B","None of them"], a:1, why:"Only the middle step uses the coefficients. The outer two steps use molar masses, which come from the periodic table." },
  { q:"If 0.500 mol of [[C3H8]] burns completely in [[O2]], how many moles of [[CO2]] form? ([[C3H8]] + 5[[O2]] → 3[[CO2]] + 4[[H2O]])", choices:["0.500 mol","1.00 mol","1.50 mol","3.00 mol"], a:2, why:"The ratio is 1 C₃H₈ : 3 CO₂. So 0.500 × 3 = 1.50 mol CO₂." }
],
problems:[
  { q:"For 2[[Al]] + 3[[Cl2]] → 2[[AlCl3]], how many **grams of AlCl₃** (133.34 g/mol) form from 5.40 g of Al (26.98 g/mol)?",
    answer:26.7, unit:"g", tol:0.02,
    hint:"Convert Al to moles, apply the 2:2 ratio, then convert to grams of AlCl₃.",
    solution:[
      { do:"Grams Al to moles.", math:"5.40 / 26.98 = 0.2002 mol Al" },
      { do:"Mole ratio is 2 Al : 2 AlCl₃, so 1:1.", math:"0.2002 mol AlCl_3" },
      { do:"Moles to grams.", math:"0.2002 \\times 133.34 = 26.7 g" }
    ] },
  { q:"Burning 16.0 g of [[CH4]] (16.04 g/mol) in excess oxygen produces how many **grams of CO₂** (44.01 g/mol)? ([[CH4]] + 2[[O2]] → [[CO2]] + 2[[H2O]])",
    answer:43.9, unit:"g", tol:0.02,
    hint:"The CH₄ : CO₂ ratio is 1:1.",
    solution:[
      { do:"Moles of methane.", math:"16.0 / 16.04 = 0.9975 mol" },
      { do:"1:1 ratio gives the same moles of CO₂.", math:"0.9975 mol CO_2" },
      { do:"Convert to grams.", math:"0.9975 \\times 44.01 = 43.9 g" }
    ] },
  { q:"A synthesis has a theoretical yield of 15.6 g. A student isolates 12.4 g. Calculate the **percent yield**.",
    answer:79.5, unit:"%", tol:0.02,
    hint:"Actual over theoretical, times 100.",
    solution:"(12.4 / 15.6) × 100 = 79.5%." }
]
},

/* ---------------- 3.5 ---------------- */
{
id:"3.5", title:"Limiting Reactants",
objectives:["Identify the limiting reactant","Calculate product from the limiting reactant","Calculate the amount of excess reactant remaining"],
blocks:[
  { t:"p", x:"When you are given amounts of **two or more** reactants, you cannot assume both get used up. One will run out first and stop the reaction. That one is the **limiting reactant**, and it alone determines how much product you get." },
  { t:"fig", v:"limitingReactant", cap:"The sandwich analogy. Whichever ingredient makes the fewest sandwiches is the one that limits you." },
  { t:"idea", title:"The one method that always works", x:"Convert **each** reactant independently into moles of the **same product**, as if the others were unlimited. Whichever gives the **smallest** amount of product is your limiting reactant, and that smallest number IS your theoretical yield. You are done in one pass." },
  { t:"warn", x:"Do **not** just pick the reactant with fewer grams, or even fewer moles. In 2[[H2]] + [[O2]] → 2[[H2O]] with 3 mol H₂ and 2 mol O₂, hydrogen has *more* moles but is still limiting, because the reaction consumes hydrogen twice as fast." },
  { t:"ex", label:"Full limiting reactant problem", q:"25.0 g of [[N2]] reacts with 12.0 g of [[H2]] to form [[NH3]]. Find the limiting reactant and the theoretical yield of ammonia. [[N2]] + 3[[H2]] → 2[[NH3]]",
    steps:[
      { do:"Convert each reactant to moles.", math:"N_2: 25.0/28.02 = 0.8922 mol \\\\ H_2: 12.0/2.016 = 5.952 mol" },
      { do:"Convert N₂ to moles of NH₃ using its ratio (1 N₂ : 2 NH₃).", math:"0.8922 \\times 2 = 1.784 mol NH_3" },
      { do:"Convert H₂ to moles of NH₃ using its ratio (3 H₂ : 2 NH₃).", math:"5.952 \\times (2/3) = 3.968 mol NH_3" },
      { do:"Compare. N₂ gives less, so **N₂ is limiting** and H₂ is in excess.", why:"Nitrogen runs out first and stops the reaction at 1.784 mol." },
      { do:"Convert the smaller value to grams. Molar mass of NH₃ is 17.03 g/mol.", math:"1.784 \\times 17.03 = 30.4 g" }
    ], ans:"N_2 is limiting; theoretical yield = 30.4 g NH_3" },

  { t:"h", x:"How much excess reactant is left over?" },
  { t:"steps", title:"Three more steps once you know the limiting reactant", items:[
    { do:"From the moles of limiting reactant, find how much excess reactant was **consumed**.", why:"Use the mole ratio between the two reactants." },
    { do:"Convert that to grams.", why:"Same molar mass conversion as always." },
    { do:"Subtract from what you started with.", math:"leftover = initial - consumed" }
  ]},
  { t:"ex", label:"Excess remaining", q:"In the problem above, how many grams of [[H2]] remain unreacted?",
    steps:[
      { do:"N₂ is limiting at 0.8922 mol. The ratio is 1 N₂ : 3 H₂.", math:"0.8922 \\times 3 = 2.677 mol H_2 consumed" },
      { do:"Convert consumed H₂ to grams.", math:"2.677 \\times 2.016 = 5.40 g" },
      { do:"Subtract from the starting amount.", math:"12.0 - 5.40 = 6.6 g" }
    ], ans:"6.6 g H_2 left over" },
  { t:"exam", x:"A limiting reactant question is essentially guaranteed on your Chapter 3 exam, and it usually asks for **three** things: which reactant is limiting, the theoretical yield, and the excess remaining. Practise the whole sequence, not just the first part." }
],
cards:[
  { front:"What is the limiting reactant?", back:"The reactant that runs out first and therefore determines the maximum amount of product." },
  { front:"Reliable method for finding the limiting reactant", back:"Convert EACH reactant independently into moles of the same product. The smallest result identifies the limiting reactant AND is the theoretical yield." },
  { front:"Can you identify the limiting reactant by comparing grams?", back:"No. Compare the amount of PRODUCT each reactant could make — the mole ratios matter." },
  { front:"How do you find leftover excess reactant?", back:"From the limiting reactant, calculate how much excess was consumed, convert to grams, and subtract from the initial amount." },
  { front:"What happens to the excess reactant?", back:"Some of it reacts; the remainder is left over unreacted when the limiting reactant runs out." }
],
quiz:[
  { q:"For 2[[H2]] + [[O2]] → 2[[H2O]], you have 4.0 mol H₂ and 3.0 mol O₂. The limiting reactant is", choices:["H₂","O₂","neither — they are stoichiometric","cannot be determined"], a:0, why:"H₂ gives 4.0 × (2/2) = 4.0 mol H₂O. O₂ gives 3.0 × (2/1) = 6.0 mol H₂O. Hydrogen makes less, so hydrogen limits — even though there is more of it." },
  { q:"Once the limiting reactant is consumed,", choices:[
    "the reaction continues using the excess reactant",
    "the reaction stops and excess reactant remains",
    "all reactants are used up exactly",
    "the products decompose"
  ], a:1, why:"No limiting reactant left means no more product can form. The excess simply sits there unreacted." },
  { q:"Why is comparing initial moles alone not enough to find the limiting reactant?", choices:[
    "Because moles are not conserved",
    "Because the reaction consumes reactants at rates set by the coefficients",
    "Because molar masses differ",
    "Because moles must be converted to grams first"
  ], a:1, why:"A reactant with a large coefficient is consumed faster. You must weight by the mole ratio, which is exactly what converting to product does." },
  { q:"The theoretical yield in a limiting reactant problem is calculated from", choices:["the excess reactant","the limiting reactant","the average of both reactants","whichever reactant has more mass"], a:1, why:"Only the limiting reactant determines how far the reaction can go." }
],
problems:[
  { q:"For [[N2]] + 3[[H2]] → 2[[NH3]], you have 2.00 mol N₂ and 5.00 mol H₂. How many **moles of NH₃** can form?",
    answer:3.33, unit:"mol", tol:0.02,
    hint:"Convert each reactant to moles of NH₃ and take the smaller.",
    solution:[
      { do:"From N₂ (ratio 1:2).", math:"2.00 \\times 2 = 4.00 mol NH_3" },
      { do:"From H₂ (ratio 3:2).", math:"5.00 \\times (2/3) = 3.33 mol NH_3" },
      { do:"H₂ gives less, so H₂ is limiting.", math:"3.33 mol NH_3" }
    ] },
  { q:"Using the problem above, how many **moles of N₂** are left over?",
    answer:0.333, unit:"mol", tol:0.03,
    hint:"H₂ is limiting. Find how much N₂ the 5.00 mol H₂ consumes, then subtract.",
    solution:[
      { do:"H₂ is limiting. Ratio is 3 H₂ : 1 N₂.", math:"5.00 \\times (1/3) = 1.667 mol N_2 consumed" },
      { do:"Subtract from the initial amount.", math:"2.00 - 1.667 = 0.333 mol N_2 remaining" }
    ] },
  { q:"14.0 g of [[Fe]] (55.85 g/mol) reacts with 8.00 g of [[S]] (32.07 g/mol) to form [[FeS]] (87.92 g/mol). What is the **theoretical yield of FeS** in grams? ([[Fe]] + [[S]] → [[FeS]])",
    answer:21.9, unit:"g", tol:0.02,
    hint:"1:1:1 ratio, so just compare moles directly, then convert the smaller to grams.",
    solution:[
      { do:"Moles of each reactant.", math:"Fe: 14.0/55.85 = 0.2507 \\\\ S: 8.00/32.07 = 0.2494" },
      { do:"The ratio is 1:1, so sulfur (slightly fewer moles) is limiting.", why:"With a 1:1 ratio you can compare moles directly — but only because the coefficients match." },
      { do:"Convert limiting moles to grams of FeS.", math:"0.2494 \\times 87.92 = 21.9 g" }
    ] }
]
}

]});
