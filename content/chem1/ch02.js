/* Chapter 2 — Atoms, Molecules, and Ions */
CT.chapter({
id: 2, course: 1,
title: "Atoms, Molecules, and Ions",
blurb: "What atoms are made of, how to read the periodic table, and how to name compounds. Nomenclature is pure memorization but it pays off every single week after this.",
sections: [

/* ---------------- 2.1 ---------------- */
{
id:"2.1", title:"Dalton's Atomic Theory",
objectives:["List the four postulates of Dalton's atomic theory","Relate the laws of constant composition, multiple proportions, and conservation of mass to the theory"],
blocks:[
  { t:"p", x:"In 1808 John Dalton proposed that matter is made of indivisible particles. He was wrong about a few details, but the framework explained three experimental laws that nobody could account for otherwise — and that is what makes a good theory." },
  { t:"steps", title:"The four postulates", items:[
    { do:"Matter is composed of **atoms** — the smallest units of an element that keep the element's properties.", why:"Explains why matter cannot be divided forever." },
    { do:"An element is composed **entirely of one type of atom**.", why:"Defines what an element is at the particle level." },
    { do:"A compound contains atoms of two or more elements, and the **relative number of each is always the same**.", why:"Explains fixed formulas like [[H2O]]." },
    { do:"In a chemical reaction atoms **do not change identity** — only the way they are joined changes.", why:"Explains why mass is conserved." }
  ]},
  { t:"h", x:"The three laws it explains" },
  { t:"defs", items:[
    ["Law of conservation of mass","Mass is neither created nor destroyed in a chemical reaction. **Why:** atoms are only rearranged (postulate 4), and each atom keeps its mass."],
    ["Law of constant composition","Every sample of a pure compound contains the same elements in the same proportion by mass. **Why:** the atom ratio is fixed (postulate 3). Water from a glacier and water from your tap are both 11.2% H by mass."],
    ["Law of multiple proportions","When two elements form more than one compound, the masses of one element combining with a fixed mass of the other are in small whole-number ratios. **Why:** you can only add whole atoms."]
  ]},
  { t:"ex", label:"Law of multiple proportions", q:"Carbon forms CO and CO₂. In CO, 12.0 g of carbon combines with 16.0 g of oxygen. In CO₂, 12.0 g of carbon combines with 32.0 g of oxygen. Show that this obeys the law of multiple proportions.",
    steps:[
      { do:"Fix the mass of carbon at 12.0 g in both compounds.", why:"The law requires a fixed mass of one element." },
      { do:"Compare the oxygen masses as a ratio.", math:"32.0 g : 16.0 g = 2 : 1" },
      { do:"That is a small whole-number ratio, so the law holds.", why:"It works because CO₂ literally has two oxygen atoms where CO has one. You cannot have half an atom." }
    ], ans:"2 : 1 — a small whole-number ratio" },
  { t:"warn", title:"Where Dalton was wrong", x:"Atoms are **not** indivisible (protons, neutrons, electrons), and atoms of an element are **not** all identical (isotopes have different masses). The framework survived; two details did not. That is normal — theories get refined." }
],
cards:[
  { front:"State Dalton's four postulates", back:"1) Matter is made of atoms. 2) An element is one type of atom. 3) Compounds have a fixed ratio of atoms. 4) Reactions rearrange atoms; they do not change their identity." },
  { front:"Law of conservation of mass", back:"Mass is neither created nor destroyed in a chemical reaction. Explained by postulate 4 — atoms are only rearranged." },
  { front:"Law of constant composition", back:"All samples of a pure compound contain the same elements in the same mass proportion. Follows from the fixed atom ratio." },
  { front:"Law of multiple proportions", back:"When two elements form more than one compound, the masses of one element per fixed mass of the other are in small whole-number ratios (e.g. O in CO vs CO₂ is 1:2)." },
  { front:"Which two Dalton postulates turned out to be wrong?", back:"Atoms are divisible (subatomic particles) and atoms of an element are not all identical (isotopes)." }
],
quiz:[
  { q:"Two compounds of nitrogen and oxygen contain, per 14.0 g of N, either 16.0 g or 32.0 g of O. This directly illustrates the law of", choices:["conservation of mass","constant composition","multiple proportions","definite volumes"], a:2, why:"Two different compounds of the same two elements, with a 1:2 oxygen ratio for a fixed mass of nitrogen — the definition of multiple proportions." },
  { q:"A 10.00 g sample of water is decomposed into 1.12 g H and 8.88 g O. A different 25.00 g sample will decompose into", choices:["1.12 g H and 8.88 g O","2.80 g H and 22.20 g O","12.50 g H and 12.50 g O","an unpredictable ratio"], a:1, why:"Law of constant composition: the mass fractions are fixed. H is 11.2% and O is 88.8%, so 25.00 g gives 2.80 g H and 22.20 g O." },
  { q:"Which postulate explains conservation of mass?", choices:["Matter is made of atoms","An element is one type of atom","Compounds have fixed atom ratios","Reactions only rearrange atoms without changing their identity"], a:3, why:"If atoms are neither created, destroyed, nor transmuted, the total mass before and after must be identical." }
],
problems:[
  { q:"Sulfur and oxygen form SO₂ and SO₃. For a fixed 32.1 g of sulfur, SO₂ contains 32.0 g of oxygen. How many grams of oxygen are in the SO₃ sample containing 32.1 g of sulfur?",
    answer:48.0, unit:"g", tol:0.02,
    hint:"The atom ratio is 2:3, so the oxygen mass ratio must also be 2:3.",
    solution:[
      { do:"SO₂ has 2 O per S; SO₃ has 3 O per S. Ratio 2:3.", why:"Law of multiple proportions in action." },
      { do:"Scale the oxygen mass by 3/2.", math:"32.0 g \\times (3/2) = 48.0 g" }
    ] }
]
},

/* ---------------- 2.2 ---------------- */
{
id:"2.2", title:"Atomic Composition and Structure",
objectives:["Identify the subatomic particles and their charges, masses, and locations","Describe the nuclear model of the atom","Explain the evidence from Thomson, Millikan, and Rutherford"],
blocks:[
  { t:"fig", v:"atomStructure", cap:"An atom is almost entirely empty space. The nucleus holds nearly all the mass in about 1/100 000 of the diameter." },
  { t:"table", cap:"The three subatomic particles", center:true,
    head:["Particle","Symbol","Charge","Mass (amu)","Location"], rows:[
    ["Proton","p⁺","+1","1.007","nucleus"],
    ["Neutron","n⁰","0","1.009","nucleus"],
    ["Electron","e⁻","−1","0.000549","electron cloud"]
  ]},
  { t:"idea", x:"An electron weighs about **1/1836** of a proton. For mass purposes electrons are basically free. But they occupy essentially all the volume and they are what does the chemistry. Mass lives in the nucleus; behavior lives in the electrons." },

  { t:"h", x:"How we found this out" },
  { t:"defs", items:[
    ["Thomson (1897)","Cathode-ray tube experiments showed the ray bends toward a positive plate — so it carries negative charge. Measured the charge-to-mass ratio of the **electron**. Proposed the plum-pudding model."],
    ["Millikan (1909)","The oil-drop experiment measured the charge on a single electron (1.602 × 10⁻¹⁹ C). Combined with Thomson's ratio, this gave the electron's **mass**."],
    ["Rutherford (1911)","Fired alpha particles at gold foil. Most passed straight through, but a tiny fraction bounced back. Conclusion: the positive charge and nearly all the mass are concentrated in a tiny dense **nucleus**."]
  ]},
  { t:"analogy", x:"Rutherford said the backscattering was like firing a 15-inch shell at tissue paper and having it bounce back at you. If the plum-pudding model were right, nothing would have deflected — there would be no concentrated mass to hit." },
  { t:"p", x:"Scale it up: if a nucleus were a marble on the 50-yard line of a football stadium, the electrons would be out beyond the top row of seats. Everything in between is empty." }
],
cards:[
  { front:"Charge and mass of a **proton**", back:"Charge +1, mass ≈ 1 amu, located in the nucleus. Sets the element's identity." },
  { front:"Charge and mass of a **neutron**", back:"Charge 0, mass ≈ 1 amu, located in the nucleus. Sets which isotope it is." },
  { front:"Charge and mass of an **electron**", back:"Charge −1, mass ≈ 1/1836 amu (negligible), located in the electron cloud. Does the chemistry." },
  { front:"What did **Rutherford's** gold foil experiment prove?", back:"That the atom's positive charge and nearly all its mass are concentrated in a tiny dense nucleus, with the rest being empty space." },
  { front:"What did **Thomson** discover?", back:"The electron — via cathode-ray deflection, measuring its charge-to-mass ratio." },
  { front:"What did **Millikan** measure?", back:"The charge on a single electron (1.602 × 10⁻¹⁹ C), using the oil-drop experiment." }
],
quiz:[
  { q:"Which particle determines the identity of an element?", choices:["proton","neutron","electron","all three equally"], a:0, why:"The number of protons IS the atomic number, and the atomic number defines the element. Change the protons and you have a different element entirely." },
  { q:"In Rutherford's experiment, most alpha particles passed straight through the foil. This shows that", choices:["atoms are solid spheres","the atom is mostly empty space","electrons have negligible mass","alpha particles are negatively charged"], a:1, why:"Undeflected passage means there was nothing there to hit. The rare large deflections revealed the small dense nucleus." },
  { q:"Nearly all of an atom's **mass** and nearly all of its **volume** are due to, respectively,", choices:["electrons; the nucleus","the nucleus; electrons","protons; neutrons","the nucleus; the nucleus"], a:1, why:"Mass is in the nucleus (protons + neutrons); volume is the electron cloud. This split is the key structural fact about atoms." }
],
problems:[]
},

/* ---------------- 2.3 ---------------- */
{
id:"2.3", title:"Describing Atoms and Ions",
objectives:["Interpret isotope notation","Determine protons, neutrons, and electrons from symbols","Predict ion charges for main-group elements"],
blocks:[
  { t:"fig", v:"isotopeNotation", cap:"The full symbol carries everything: superscript is mass number A, subscript is atomic number Z." },
  { t:"eq", hero:true, eq:"A = Z + N", vars:[["A","mass number (protons + neutrons)"],["Z","atomic number (protons)"],["N","neutrons"]],
    cap:"Rearranged: **neutrons = A − Z**. This is the only arithmetic here." },
  { t:"steps", title:"Reading any atom or ion", items:[
    { do:"**Protons = Z**, straight from the periodic table. Never changes for a given element.", why:"Z is the element's address." },
    { do:"**Neutrons = A − Z**.", why:"Mass number minus atomic number." },
    { do:"**Electrons = Z − charge**.", why:"A neutral atom has electrons = protons. A +2 charge means two fewer electrons; a −1 charge means one more." }
  ]},
  { t:"warn", x:"Watch the sign in electrons = Z − charge. For [[Ca^2+]]: Z = 20, charge = +2, so electrons = 20 − 2 = 18. For [[S^2-]]: Z = 16, charge = −2, so electrons = 16 − (−2) = 18. Both end up with 18 — they are **isoelectronic** with argon." },
  { t:"h", x:"Isotopes" },
  { t:"p", x:"**Isotopes** are atoms of the same element with different numbers of neutrons — same Z, different A. They behave chemically almost identically (chemistry is electrons) but differ in mass and sometimes in nuclear stability." },
  { t:"p", x:"Chlorine occurs as ³⁵Cl (about 76%) and ³⁷Cl (about 24%). Both are chlorine; both react identically; the periodic table lists 35.45 because that is the weighted average." },
  { t:"h", x:"Predicting ion charges" },
  { t:"fig", v:"ionFormation", cap:"Atoms gain or lose electrons to reach a noble-gas electron count. The nucleus is untouched." },
  { t:"table", cap:"Main-group ion charges — memorize this row", center:true,
    head:["Group","1A","2A","3A","4A","5A","6A","7A","8A"], rows:[
    ["Typical charge","+1","+2","+3","± 4","−3","−2","−1","none"],
    ["Example","Na⁺","Mg²⁺","Al³⁺","—","N³⁻","O²⁻","F⁻","Ne"]
  ]},
  { t:"tip", x:"Metals **lose** electrons and become **cations** (positive). Nonmetals **gain** electrons and become **anions** (negative). Memory hook: a cat has *paws* → **pawsitive**. Anions are **a-negative** ion." }
],
cards:[
  { front:"What does A stand for? What does Z stand for?", back:"**A** = mass number = protons + neutrons. **Z** = atomic number = number of protons." },
  { front:"How do you find neutrons?", back:"Neutrons = A − Z (mass number minus atomic number)." },
  { front:"How do you find electrons in an ion?", back:"Electrons = Z − charge. Cations have fewer than Z; anions have more." },
  { front:"Define **isotopes**", back:"Atoms of the same element (same Z) with different numbers of neutrons (different A). Chemically nearly identical, different mass." },
  { front:"**Cation** vs **anion**", back:"**Cation** = positive, formed by LOSING electrons, typical of metals. **Anion** = negative, formed by GAINING electrons, typical of nonmetals." },
  { front:"Typical charges for groups 1A, 2A, 3A, 5A, 6A, 7A", back:"1A: +1 · 2A: +2 · 3A: +3 · 5A: −3 · 6A: −2 · 7A: −1" },
  { front:"How many protons, neutrons, electrons in ³⁷Cl⁻?", back:"Protons 17, neutrons 37−17 = 20, electrons 17−(−1) = 18." }
],
quiz:[
  { q:"How many neutrons are in an atom of ⁵⁶Fe?", choices:["26","30","56","82"], a:1, why:"Iron has Z = 26. Neutrons = A − Z = 56 − 26 = 30." },
  { q:"An ion has 16 protons, 18 neutrons, and 18 electrons. It is", choices:["S²⁻","S²⁺","Ar","Cl⁻"], a:0, why:"16 protons means sulfur. Two more electrons than protons means a 2− charge. So it is S²⁻ (specifically ³⁴S²⁻)." },
  { q:"Two isotopes of an element must have the same number of", choices:["neutrons","protons","nucleons","mass number"], a:1, why:"Isotopes are defined by having the same Z (protons) and different N (neutrons). Same protons is what makes them the same element." },
  { q:"Which ion is **isoelectronic** with neon (10 electrons)?", choices:["Na⁺","Cl⁻","K⁺","Ca²⁺"], a:0, why:"Na has Z = 11; losing one electron leaves 10. Cl⁻ has 18, K⁺ has 18, Ca²⁺ has 18 — those three are isoelectronic with argon." },
  { q:"Aluminium forms an ion with charge", choices:["+1","+2","+3","−3"], a:2, why:"Al is in group 3A. It loses its three valence electrons to reach the neon configuration, giving Al³⁺." }
],
problems:[
  { q:"How many **electrons** are in the ion ⁵²Cr³⁺?",
    answer:21, tol:0,
    hint:"Electrons = Z − charge. Chromium's atomic number is 24.",
    solution:[
      { do:"Find Z for chromium.", math:"Z = 24" },
      { do:"Subtract the charge.", math:"e^- = 24 - 3 = 21" }
    ] },
  { q:"An atom has 34 protons and 45 neutrons. What is its **mass number**?",
    answer:79, tol:0,
    hint:"A = Z + N.",
    solution:"A = 34 + 45 = 79. With Z = 34 this is selenium-79." },
  { q:"How many **neutrons** are in ²³⁵U?",
    answer:143, tol:0,
    hint:"Uranium has Z = 92.",
    solution:"Neutrons = A − Z = 235 − 92 = 143. (The fissile isotope used in reactors.)" }
]
},

/* ---------------- 2.4 ---------------- */
{
id:"2.4", title:"Atomic Masses",
objectives:["Define the atomic mass unit","Calculate average atomic mass from isotope abundances","Work backward from average mass to abundances"],
blocks:[
  { t:"p", x:"One **atomic mass unit (amu)** is defined as exactly 1/12 the mass of a ¹²C atom. That is why carbon's mass is 12.011 and not something arbitrary — carbon-12 is the anchor of the whole scale." },
  { t:"idea", x:"The mass on the periodic table is a **weighted average** across all naturally occurring isotopes. No single chlorine atom weighs 35.45 amu. Every chlorine atom is either about 35 or about 37; 35.45 is what you get by averaging with the right weights." },
  { t:"eq", hero:true, eq:"average mass = \\Sigma (fractional abundance \\times isotope mass)",
    cap:"Multiply each isotope's mass by its fractional abundance, then add." },
  { t:"warn", x:"Use **fractional** abundance (0.7576), not percent (75.76%). If your answer comes out about 100× too big, this is why." },
  { t:"ex", label:"Forward calculation", q:"Chlorine is 75.76% ³⁵Cl (34.969 amu) and 24.24% ³⁷Cl (36.966 amu). Calculate the average atomic mass.",
    steps:[
      { do:"Convert percentages to fractions.", math:"0.7576  and  0.2424" },
      { do:"Multiply each isotope mass by its fraction.", math:"(0.7576)(34.969) = 26.492 \\\\ (0.2424)(36.966) = 8.960" },
      { do:"Add the contributions.", math:"26.492 + 8.960 = 35.452" },
      { do:"Compare to the periodic table.", why:"It lists 35.45 — matches. Always sanity-check against the table." }
    ], ans:"35.45 amu" },
  { t:"tip", title:"Sanity check that catches most errors", x:"The average must always fall **between** the lightest and heaviest isotope, and it lands **closer to whichever isotope is more abundant**. Chlorine's 35.45 is much nearer 35 than 37, which tells you ³⁵Cl dominates. If your answer falls outside the isotope range, you made an arithmetic error." },
  { t:"ex", label:"Working backward", q:"Copper has two isotopes: ⁶³Cu (62.930 amu) and ⁶⁵Cu (64.928 amu). The average atomic mass is 63.546. Find the percent abundance of each.",
    steps:[
      { do:"Let x be the fraction of ⁶³Cu. Then (1 − x) is the fraction of ⁶⁵Cu.", why:"The two fractions must sum to 1 — that is the trick that makes one variable enough." },
      { do:"Write the weighted-average equation.", math:"62.930x + 64.928(1-x) = 63.546" },
      { do:"Expand and collect.", math:"62.930x + 64.928 - 64.928x = 63.546 \\\\ -1.998x = -1.382" },
      { do:"Solve for x.", math:"x = 0.6917" },
      { do:"Convert to percentages.", math:"^{63}Cu = 69.17 \\%,  ^{65}Cu = 30.83 \\%" }
    ], ans:"69.17% ^63Cu and 30.83% ^65Cu" }
],
cards:[
  { front:"Define the **atomic mass unit**", back:"Exactly 1/12 the mass of one carbon-12 atom. This makes ¹²C exactly 12 amu by definition." },
  { front:"What does the mass on the periodic table represent?", back:"The weighted average mass of all naturally occurring isotopes of that element." },
  { front:"Formula for average atomic mass", back:"average = Σ (fractional abundance × isotope mass). Use fractions, not percents." },
  { front:"Sanity check for an average atomic mass answer", back:"It must lie between the lightest and heaviest isotope, and closer to the more abundant one." },
  { front:"Setup trick for working backward to abundances", back:"Let x = fraction of isotope 1, so (1 − x) = fraction of isotope 2. One variable, one equation." }
],
quiz:[
  { q:"Boron has isotopes ¹⁰B (10.013 amu, 19.9%) and ¹¹B (11.009 amu, 80.1%). The average atomic mass is closest to", choices:["10.0","10.5","10.8","11.0"], a:2, why:"(0.199)(10.013) + (0.801)(11.009) = 1.993 + 8.818 = 10.81. It sits close to 11 because ¹¹B dominates." },
  { q:"An element has two isotopes of mass 68.9 and 70.9 amu, and its average atomic mass is 69.7. Which isotope is more abundant?", choices:["the 68.9 isotope","the 70.9 isotope","they are equally abundant","cannot be determined"], a:0, why:"69.7 is closer to 68.9 (0.8 away) than to 70.9 (1.2 away). The average always leans toward the more abundant isotope." },
  { q:"Why is no individual chlorine atom's mass equal to 35.45 amu?", choices:[
    "Because 35.45 is a measurement error",
    "Because 35.45 is a weighted average over isotopes with masses near 35 and 37",
    "Because electrons add fractional mass",
    "Because chlorine is always ionized"
  ], a:1, why:"Individual atoms have near-integer masses. The tabulated value is a population average." }
],
problems:[
  { q:"Magnesium has three isotopes: ²⁴Mg (23.985 amu, 78.99%), ²⁵Mg (24.986 amu, 10.00%), ²⁶Mg (25.983 amu, 11.01%). Calculate the **average atomic mass**.",
    answer:24.30, unit:"amu", tol:0.005,
    hint:"Multiply each mass by its fractional abundance and sum all three.",
    solution:[
      { do:"Convert each percent to a fraction and multiply.", math:"(0.7899)(23.985) = 18.945" },
      { do:"Second isotope.", math:"(0.1000)(24.986) = 2.4986" },
      { do:"Third isotope.", math:"(0.1101)(25.983) = 2.8607" },
      { do:"Add all three contributions.", math:"18.945 + 2.499 + 2.861 = 24.30 amu" }
    ] },
  { q:"Lithium has isotopes ⁶Li (6.015 amu) and ⁷Li (7.016 amu), with an average atomic mass of 6.941. What is the **percent abundance of ⁷Li**?",
    answer:92.5, unit:"%", tol:0.02,
    hint:"Let x be the fraction of ⁶Li; then 1−x is ⁷Li. Solve 6.015x + 7.016(1−x) = 6.941.",
    solution:[
      { do:"Set up with one variable.", math:"6.015x + 7.016(1-x) = 6.941" },
      { do:"Expand.", math:"6.015x + 7.016 - 7.016x = 6.941" },
      { do:"Collect terms.", math:"-1.001x = -0.075 \\Rightarrow x = 0.0749" },
      { do:"x is ⁶Li, so ⁷Li is the remainder.", math:"1 - 0.0749 = 0.925 = 92.5 \\%" }
    ] }
]
},

/* ---------------- 2.5 ---------------- */
{
id:"2.5", title:"The Periodic Table",
objectives:["Identify groups, periods, and blocks","Name the main families","Distinguish metals, nonmetals, and metalloids"],
blocks:[
  { t:"p", x:"The periodic table is organized so that elements in the same **column** behave similarly. That is not a coincidence — it is because they have the same number of valence electrons, which you will prove to yourself in Chapter 8." },
  { t:"defs", items:[
    ["Group (family)","A vertical **column**. Elements in a group have similar chemical properties. Numbered 1–18, or 1A–8A for main-group elements."],
    ["Period","A horizontal **row**. Numbered 1–7. The period number equals the outermost occupied shell."],
    ["Main-group (representative) elements","Groups 1A–8A — the s- and p-blocks. These follow the tidy rules."],
    ["Transition metals","The d-block in the middle, groups 3–12. Variable charges, colored compounds."],
    ["Inner transition metals","Lanthanides and actinides, the two rows pulled out at the bottom. The f-block."]
  ]},
  { t:"h", x:"The families worth knowing by name" },
  { t:"table", center:true, head:["Family","Group","Behavior"], rows:[
    ["**Alkali metals**","1A","Extremely reactive, soft, form +1 ions. Explode in water. Never found free in nature."],
    ["**Alkaline earth metals**","2A","Reactive but less so, form +2 ions."],
    ["**Halogens**","7A","Very reactive nonmetals, form −1 ions, exist as diatomic molecules."],
    ["**Noble gases**","8A","Full valence shells, essentially inert, monatomic."]
  ]},
  { t:"warn", x:"Hydrogen sits in group 1A but is **not** an alkali metal. It is a nonmetal that happens to have one valence electron. Every exam includes a question that tries to catch this." },
  { t:"h", x:"Metals, nonmetals, metalloids" },
  { t:"p", x:"A **staircase** line running from boron down to astatine divides the table. Metals sit to the left, nonmetals to the right, and metalloids straddle the line: B, Si, Ge, As, Sb, Te." },
  { t:"table", center:true, head:["","Metals","Nonmetals"], rows:[
    ["Location","left and center","upper right"],
    ["Appearance","shiny, malleable, ductile","dull, brittle if solid"],
    ["Conductivity","good conductor","insulator"],
    ["In reactions","**lose** electrons → cations","**gain** electrons → anions"]
  ]},
  { t:"tip", title:"The seven diatomic elements", x:"[[H2]], [[N2]], [[O2]], [[F2]], [[Cl2]], [[Br2]], [[I2]] never appear alone as single atoms in their elemental form. Memory device: **HONClBrIF** — or notice they form a 7 on the periodic table plus hydrogen." }
],
cards:[
  { front:"**Group** vs **period**", back:"**Group** = vertical column, similar chemical properties. **Period** = horizontal row, equals the outermost shell number." },
  { front:"Name group 1A, 2A, 7A, 8A", back:"1A alkali metals · 2A alkaline earth metals · 7A halogens · 8A noble gases" },
  { front:"Is hydrogen an alkali metal?", back:"No. It sits atop group 1A because it has one valence electron, but it is a nonmetal." },
  { front:"Name the seven **diatomic** elements", back:"H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂ — remember HONClBrIF." },
  { front:"Where are the metalloids?", back:"Along the staircase line: B, Si, Ge, As, Sb, Te. Properties intermediate between metals and nonmetals." },
  { front:"Metals vs nonmetals in reactions", back:"Metals LOSE electrons to form cations. Nonmetals GAIN electrons to form anions." }
],
quiz:[
  { q:"Elements in the same **group** share similar chemical properties because they have the same number of", choices:["protons","neutrons","valence electrons","total electrons"], a:2, why:"Chemistry is valence-electron behavior. Same column = same valence count = same bonding tendencies." },
  { q:"Which element is a metalloid?", choices:["Al","Si","S","Ca"], a:1, why:"Silicon sits on the staircase. Aluminium and calcium are metals; sulfur is a nonmetal." },
  { q:"Which set contains only elements that exist as diatomic molecules in their elemental state?", choices:["He, Ne, Ar","N, O, F","Na, K, Rb","C, Si, Ge"], a:1, why:"N₂, O₂, F₂ are all diatomic. Noble gases are monatomic; the others are extended solids." },
  { q:"Barium is best classified as a(n)", choices:["alkali metal","alkaline earth metal","transition metal","halogen"], a:1, why:"Ba is in group 2A, the alkaline earth metals. It forms Ba²⁺." }
],
problems:[]
},

/* ---------------- 2.6 ---------------- */
{
id:"2.6", title:"Molecules and Molecular Compounds",
objectives:["Distinguish molecular from ionic compounds","Interpret molecular, empirical, and structural formulas","Recognize when a compound is molecular"],
blocks:[
  { t:"p", x:"A **molecule** is a group of atoms held together by covalent bonds — shared electrons. Molecular compounds form between **two nonmetals**. That single rule decides which naming system you will use." },
  { t:"table", cap:"Three ways to write the same compound", center:true,
    head:["Type","What it shows","Example (glucose)"], rows:[
    ["**Molecular formula**","The actual number of each atom in one molecule","[[C6H12O6]]"],
    ["**Empirical formula**","The simplest whole-number ratio","[[CH2O]]"],
    ["**Structural formula**","Which atoms are bonded to which","a drawn ring structure"]
  ]},
  { t:"fig", v:"empiricalMolecular", cap:"Empirical formulas come from experiment (percent composition). Molecular formulas need one extra piece of data: the molar mass." },
  { t:"p", x:"Different compounds can share an empirical formula. Formaldehyde ([[CH2O]]), acetic acid ([[C2H4O2]]), and glucose ([[C6H12O6]]) all reduce to CH₂O. They are wildly different substances. This is exactly why the molar mass matters." },
  { t:"tip", x:"Quick classification: **metal + nonmetal → ionic**. **Nonmetal + nonmetal → molecular**. **Polyatomic ion present → ionic** (even if it is all nonmetals, like [[NH4NO3]]). This decision is step zero of every naming problem." }
],
cards:[
  { front:"What holds a molecule together?", back:"Covalent bonds — shared pairs of electrons between nonmetal atoms." },
  { front:"**Molecular** vs **empirical** formula", back:"Molecular = actual atom counts (C₆H₁₂O₆). Empirical = simplest whole-number ratio (CH₂O)." },
  { front:"How do you tell if a compound is ionic or molecular?", back:"Metal + nonmetal → ionic. Two nonmetals → molecular. Contains a polyatomic ion → ionic." },
  { front:"Can two different compounds share an empirical formula?", back:"Yes. CH₂O is the empirical formula of formaldehyde, acetic acid, and glucose. The molar mass distinguishes them." }
],
quiz:[
  { q:"Which compound is **molecular**?", choices:["NaCl","MgO","CO₂","K₂SO₄"], a:2, why:"Carbon and oxygen are both nonmetals, so CO₂ is molecular. NaCl and MgO are metal+nonmetal, and K₂SO₄ contains a polyatomic ion — all ionic." },
  { q:"The empirical formula of C₆H₆ (benzene) is", choices:["C₆H₆","C₃H₃","CH","C₂H₂"], a:2, why:"Divide both subscripts by the greatest common factor, 6: C₆H₆ becomes CH." },
  { q:"A compound has empirical formula CH₂ and molar mass 42.08 g/mol. Its molecular formula is", choices:["CH₂","C₂H₄","C₃H₆","C₄H₈"], a:2, why:"Empirical mass of CH₂ = 14.03. n = 42.08 / 14.03 = 3. Multiply subscripts by 3 to get C₃H₆." }
],
problems:[
  { q:"A compound has the empirical formula NO₂ and a molar mass of 92.02 g/mol. What is the subscript multiplier **n** for its molecular formula?",
    answer:2, tol:0,
    hint:"n = molar mass ÷ empirical formula mass.",
    solution:[
      { do:"Compute the empirical formula mass of NO₂.", math:"14.01 + 2(16.00) = 46.01 g/mol" },
      { do:"Divide.", math:"n = 92.02 / 46.01 = 2" },
      { do:"So the molecular formula is N₂O₄.", why:"Dinitrogen tetroxide — the same compound you will meet again in equilibrium." }
    ] }
]
},

/* ---------------- 2.7 ---------------- */
{
id:"2.7", title:"Ionic Compounds",
objectives:["Write formulas for ionic compounds from ion charges","Apply charge balance","Recognize common polyatomic ions"],
blocks:[
  { t:"p", x:"An **ionic compound** is held together by the electrostatic attraction between cations and anions. Every ionic formula obeys one absolute rule: **the total charge must be zero.**" },
  { t:"steps", title:"Writing any ionic formula", items:[
    { do:"Write the cation first with its charge, then the anion with its charge.", math:"Al^{3+}   O^{2-}" },
    { do:"Find the smallest whole numbers that make the charges cancel.", why:"Two Al³⁺ gives +6; three O²⁻ gives −6. Net zero." },
    { do:"Write those numbers as subscripts. Drop any subscript of 1.", math:"Al_2O_3" },
    { do:"Put a polyatomic ion in parentheses if you need more than one of it.", math:"Ca(NO_3)_2  not  CaNO_32" }
  ]},
  { t:"tip", title:"The crisscross method (and its trap)", x:"Drop each ion's charge magnitude to be the other ion's subscript. Al³⁺ and O²⁻ crisscross to Al₂O₃. **The trap:** you must reduce to lowest terms afterward. Mg²⁺ and O²⁻ crisscross to Mg₂O₂, but the correct formula is **MgO**." },
  { t:"h", x:"Polyatomic ions — the memorization block" },
  { t:"p", x:"These are groups of covalently bonded atoms carrying an overall charge. They travel as a unit through reactions. There is no way around memorizing them, but there are patterns that cut the work roughly in half." },
  { t:"idea", title:"The oxyanion pattern", x:"Learn the **-ate** form of each family, then everything else follows: one **more** oxygen → **per-…-ate** · the base form → **-ate** · one **fewer** oxygen → **-ite** · two fewer → **hypo-…-ite**. The charge never changes across the family. So from [[ClO3^-]] chlorate you instantly get perchlorate [[ClO4^-]], chlorite [[ClO2^-]], hypochlorite [[ClO^-]]." },
  { t:"table", cap:"The core list — learn these cold", center:true,
    head:["Formula","Name","Formula","Name"], rows:[
    ["[[NH4^+]]","ammonium","[[CO3^2-]]","carbonate"],
    ["[[OH^-]]","hydroxide","[[SO4^2-]]","sulfate"],
    ["[[NO3^-]]","nitrate","[[SO3^2-]]","sulfite"],
    ["[[NO2^-]]","nitrite","[[CrO4^2-]]","chromate"],
    ["[[CH3COO^-]]","acetate","[[Cr2O7^2-]]","dichromate"],
    ["[[CN^-]]","cyanide","[[PO4^3-]]","phosphate"],
    ["[[MnO4^-]]","permanganate","[[HCO3^-]]","hydrogen carbonate"],
    ["[[ClO3^-]]","chlorate","[[ClO4^-]]","perchlorate"]
  ]},
  { t:"exam", x:"Sulfate is [[SO4^2-]] and sulfite is [[SO3^2-]]. Nitrate is [[NO3^-]] and nitrite is [[NO2^-]]. The **-ate** always has one more oxygen than the **-ite**. Mixing these up is the most common ionic-formula error, and it changes your answer completely." }
],
cards:[
  { front:"What rule governs every ionic formula?", back:"The total charge must be zero — cation charges must exactly cancel anion charges." },
  { front:"Formula for aluminium oxide", back:"Al₂O₃. Two Al³⁺ (+6) balance three O²⁻ (−6)." },
  { front:"When do you use parentheses in an ionic formula?", back:"When you need more than one polyatomic ion, e.g. Ca(NO₃)₂ and Al₂(SO₄)₃." },
  { front:"The oxyanion naming pattern", back:"per-…-ate (most O) · -ate · -ite · hypo-…-ite (least O). Charge is the same across the whole family." },
  { front:"Sulfate vs sulfite", back:"Sulfate = SO₄²⁻ (4 oxygens). Sulfite = SO₃²⁻ (3 oxygens). The -ate always has one more O." },
  { front:"Formula and charge: ammonium, hydroxide, nitrate, phosphate", back:"NH₄⁺ · OH⁻ · NO₃⁻ · PO₄³⁻" },
  { front:"Formula and charge: carbonate, sulfate, acetate, permanganate", back:"CO₃²⁻ · SO₄²⁻ · CH₃COO⁻ · MnO₄⁻" },
  { front:"What is the crisscross trap?", back:"After crisscrossing charges into subscripts you must reduce to lowest terms. Mg²⁺ + O²⁻ gives MgO, not Mg₂O₂." }
],
quiz:[
  { q:"What is the formula of calcium phosphate?", choices:["CaPO₄","Ca₂(PO₄)₃","Ca₃(PO₄)₂","Ca(PO₄)₂"], a:2, why:"Ca²⁺ and PO₄³⁻. Three Ca²⁺ gives +6; two PO₄³⁻ gives −6. So Ca₃(PO₄)₂." },
  { q:"The formula for iron(III) sulfate is", choices:["FeSO₄","Fe₂(SO₄)₃","Fe₃(SO₄)₂","Fe(SO₄)₃"], a:1, why:"Fe³⁺ and SO₄²⁻. Two Fe³⁺ (+6) balance three SO₄²⁻ (−6): Fe₂(SO₄)₃." },
  { q:"Which is the **sulfite** ion?", choices:["SO₄²⁻","SO₃²⁻","S²⁻","HSO₄⁻"], a:1, why:"-ite means one fewer oxygen than -ate. Sulfate is SO₄²⁻, so sulfite is SO₃²⁻." },
  { q:"Given chlorate is ClO₃⁻, what is **hypochlorite**?", choices:["ClO₄⁻","ClO₂⁻","ClO⁻","Cl⁻"], a:2, why:"Working down: chlorate ClO₃⁻ → chlorite ClO₂⁻ (one fewer O) → hypochlorite ClO⁻ (two fewer O). The charge stays −1 throughout." },
  { q:"What is the formula for magnesium nitride?", choices:["MgN","Mg₂N₃","Mg₃N₂","MgN₂"], a:2, why:"Mg²⁺ and N³⁻. Three Mg²⁺ (+6) balance two N³⁻ (−6): Mg₃N₂." }
],
problems:[
  { q:"Write the formula for **aluminium sulfate**. (Type it with no spaces, e.g. Na2SO4)",
    answer:["Al2(SO4)3","al2(so4)3"], kind:"text",
    hint:"Al³⁺ and SO₄²⁻. Balance the charges, then use parentheses.",
    solution:"Al³⁺ needs 2 units and SO₄²⁻ needs 3 to reach ±6. Two aluminium ions and three sulfate ions: Al₂(SO₄)₃." },
  { q:"Write the formula for **ammonium carbonate**.",
    answer:["(NH4)2CO3","(nh4)2co3"], kind:"text",
    hint:"NH₄⁺ and CO₃²⁻. You need two ammonium ions, so parentheses are required.",
    solution:"Two NH₄⁺ (+2) balance one CO₃²⁻ (−2). Since there are two polyatomic ammonium ions, wrap it: (NH₄)₂CO₃." }
]
},

/* ---------------- 2.8 ---------------- */
{
id:"2.8", title:"Chemical Nomenclature",
objectives:["Name binary ionic compounds","Use Roman numerals for variable-charge metals","Name molecular compounds with Greek prefixes","Name acids"],
blocks:[
  { t:"fig", v:"ionicNaming", cap:"Everything starts with one question: is the first element a metal? The two naming systems never mix." },
  { t:"h", x:"Ionic compounds" },
  { t:"steps", title:"Naming an ionic compound", items:[
    { do:"Name the **cation** — just the element name, unchanged.", math:"Na^+ = sodium" },
    { do:"If it is a variable-charge metal, add a **Roman numeral** for its charge.", why:"Work the charge backward from the anion. In FeCl₃, three Cl⁻ means Fe must be +3 → iron(III)." },
    { do:"Name the **anion**: monatomic gets the root plus **-ide**; polyatomic keeps its memorized name.", math:"Cl^- = chloride,  SO_4^{2-} = sulfate" },
    { do:"No prefixes, ever. The charges already fix the ratio.", why:"CaCl₂ is calcium chloride, never calcium dichloride." }
  ]},
  { t:"table", cap:"Which metals need Roman numerals?", center:true, head:["Fixed charge — no numeral","Variable charge — numeral required"], rows:[
    ["Group 1A (+1), Group 2A (+2), Al³⁺, Zn²⁺, Ag⁺, Cd²⁺","Most transition metals: Fe, Cu, Co, Cr, Mn, Ni, Sn, Pb, Hg"]
  ]},
  { t:"ex", label:"Reverse-engineering a charge", q:"Name Cu₂O.",
    steps:[
      { do:"Identify the anion and its charge.", why:"Oxide is always O²⁻." },
      { do:"Total negative charge = −2, so total positive must be +2.", math:"2 \\times Cu = +2" },
      { do:"Each copper is therefore +1.", math:"Cu = +1 \\Rightarrow copper(I)" },
      { do:"Assemble the name.", why:"Cation name, Roman numeral, anion with -ide." }
    ], ans:"copper(I) oxide" },
  { t:"h", x:"Molecular compounds" },
  { t:"p", x:"Two nonmetals. Here the prefixes are essential, because [[CO]] and [[CO2]] are different compounds and nothing else distinguishes their names." },
  { t:"table", center:true, head:["1","2","3","4","5","6","7","8","9","10"], rows:[
    ["mono","di","tri","tetra","penta","hexa","hepta","octa","nona","deca"]
  ]},
  { t:"steps", title:"Naming a molecular compound", items:[
    { do:"Prefix + first element name. **Omit mono- on the first element.**", why:"CO is carbon monoxide, not monocarbon monoxide." },
    { do:"Prefix + second element root + **-ide**.", math:"N_2O_4 = dinitrogen tetroxide" },
    { do:"Drop a trailing vowel when it collides with the O of oxide.", why:"mono-oxide → monoxide; tetra-oxide → tetroxide." }
  ]},
  { t:"h", x:"Acids" },
  { t:"table", cap:"Acid naming depends on whether the anion contains oxygen", center:true,
    head:["Anion ending","Acid name","Example"], rows:[
    ["**-ide**","**hydro-**…**-ic acid**","Cl⁻ chloride → HCl hydrochloric acid"],
    ["**-ate**","…**-ic acid**","SO₄²⁻ sulfate → H₂SO₄ sulfuric acid"],
    ["**-ite**","…**-ous acid**","SO₃²⁻ sulfite → H₂SO₃ sulfurous acid"]
  ]},
  { t:"tip", x:"Mnemonic for the oxyacid endings: **-ate** becomes **-ic** (\"ate an ick\"), **-ite** becomes **-ous** (\"ite is oh-us\"). Only the -ide anions get the hydro- prefix." }
],
cards:[
  { front:"How do you name a binary ionic compound?", back:"Cation name unchanged (+ Roman numeral if variable charge), then anion root + -ide. No Greek prefixes." },
  { front:"Which metals need Roman numerals?", back:"Variable-charge metals — most transition metals plus Sn and Pb. Group 1A, 2A, Al, Zn, Ag, and Cd do not." },
  { front:"Name FeCl₃", back:"Iron(III) chloride. Three Cl⁻ means Fe is +3." },
  { front:"Name N₂O₄", back:"Dinitrogen tetroxide. Molecular compound, so Greek prefixes on both elements; tetra-oxide contracts to tetroxide." },
  { front:"Why is CO carbon monoxide and not monocarbon monoxide?", back:"The prefix mono- is dropped on the FIRST element only." },
  { front:"Acid naming: -ide, -ate, -ite anions", back:"-ide → hydro-…-ic acid (HCl hydrochloric) · -ate → -ic acid (H₂SO₄ sulfuric) · -ite → -ous acid (H₂SO₃ sulfurous)" },
  { front:"Name Cu₂O and CuO", back:"Cu₂O = copper(I) oxide. CuO = copper(II) oxide. Work the charge backward from O²⁻." },
  { front:"First question in any naming problem?", back:"Is the first element a metal? Metal → ionic rules. Nonmetal → molecular rules with prefixes." }
],
quiz:[
  { q:"The correct name for [[PCl5]] is", choices:["phosphorus chloride","phosphorus(V) chloride","phosphorus pentachloride","monophosphorus pentachloride"], a:2, why:"Two nonmetals means molecular naming. Greek prefix on the second element, and mono- is dropped on the first." },
  { q:"The correct name for [[FeSO4]] is", choices:["iron sulfate","iron(II) sulfate","iron(III) sulfate","iron monosulfate"], a:1, why:"Sulfate is SO₄²⁻, so one iron must be +2 to balance. Iron is variable-charge, so the Roman numeral is required." },
  { q:"[[HNO2]] is named", choices:["hydronitric acid","nitric acid","nitrous acid","hydrogen nitrite"], a:2, why:"NO₂⁻ is nitrite. The -ite ending becomes -ous acid: nitrous acid. (HNO₃, from nitrate, is nitric acid.)" },
  { q:"Which compound is named using Greek prefixes?", choices:["MgBr₂","K₂O","SO₃","CaCO₃"], a:2, why:"S and O are both nonmetals → molecular → prefixes. SO₃ is sulfur trioxide. The others are all ionic." },
  { q:"The formula for dinitrogen monoxide is", choices:["NO","N₂O","NO₂","N₂O₄"], a:1, why:"Di- = 2 nitrogen, mono- = 1 oxygen. N₂O, also known as laughing gas." },
  { q:"The name of [[Mg3N2]] is", choices:["trimagnesium dinitride","magnesium(II) nitride","magnesium nitride","magnesium dinitride"], a:2, why:"Metal + nonmetal = ionic. Magnesium has a fixed +2 charge so no Roman numeral, and ionic names never use Greek prefixes." }
],
problems:[
  { q:"Name the compound [[Cr2O3]].",
    answer:["chromium(III) oxide","chromium (III) oxide","chromiumiiioxide","chromium3oxide"], kind:"text",
    hint:"Oxide is O²⁻. Three of them make −6, so two chromium ions must total +6.",
    solution:"Three O²⁻ = −6. Two Cr must give +6, so each Cr is +3. Chromium is a variable-charge metal, so the name is chromium(III) oxide." },
  { q:"Write the formula for **sulfur hexafluoride**.",
    answer:["SF6","sf6"], kind:"text",
    hint:"Molecular naming: no prefix on sulfur means one, hexa- means six.",
    solution:"No prefix on the first element implies one sulfur. Hexa- means six fluorine. SF₆." }
]
},

/* ---------------- 2.9 ---------------- */
{
id:"2.9", title:"Physical Properties of Ionic and Molecular Compounds",
objectives:["Contrast the physical properties of ionic and molecular compounds","Explain those properties in terms of the forces holding the substance together"],
blocks:[
  { t:"p", x:"You can often tell an ionic compound from a molecular one just by handling it. The reason is the strength of what holds the particles together." },
  { t:"table", cap:"Ionic vs molecular at a glance", center:true,
    head:["Property","Ionic","Molecular"], rows:[
    ["Held together by","strong electrostatic attraction across a whole 3-D lattice","weak intermolecular forces BETWEEN molecules"],
    ["Melting point","**high** (often 800 °C+)","**low** (many are liquids or gases at room T)"],
    ["State at 25 °C","always solid","solid, liquid, or gas"],
    ["Hardness","hard and brittle","soft, waxy, or not solid at all"],
    ["Conducts as a solid?","no — ions are locked in place","no"],
    ["Conducts when melted or dissolved?","**yes** — ions become mobile","no — no ions to carry charge"],
    ["Solubility in water","often soluble","varies with polarity"]
  ]},
  { t:"idea", x:"The high melting point of an ionic solid is not because ionic bonds are individually unbreakable. It is because **every ion is attracted to every neighbor in all directions** throughout the entire crystal. To melt it you have to overcome the whole network at once. In a molecular solid you only have to separate whole molecules from one another — the covalent bonds inside each molecule stay intact." },
  { t:"warn", x:"Melting a molecular solid does **not** break covalent bonds. Melting ice separates water molecules; each molecule is still [[H2O]]. Students often assume boiling water breaks it into H and O — it does not, and this misconception causes real errors in Chapter 11." },
  { t:"p", x:"**Why ionic solids are brittle:** hit the crystal hard enough to shift one layer by a single ion, and suddenly like charges line up facing each other. The lattice violently repels itself apart. A metal, by contrast, has a delocalized electron sea and just deforms." },
  { t:"fig", v:"electrolytes", cap:"Conductivity is the practical test. Dissolved ionic compounds light the bulb; dissolved sugar does not, no matter how concentrated." }
],
cards:[
  { front:"Why do ionic compounds have high melting points?", back:"Every ion attracts every oppositely charged neighbor throughout a 3-D lattice. Melting requires overcoming the whole network at once." },
  { front:"Do ionic solids conduct electricity?", back:"Not as solids — ions are locked in place. Yes when melted or dissolved, because the ions become mobile." },
  { front:"Do molecular compounds conduct electricity when dissolved?", back:"Generally no — there are no ions to carry charge. (Weak acids are a partial exception.)" },
  { front:"Why are ionic crystals brittle?", back:"A shifted layer aligns like charges, and the lattice repels itself apart." },
  { front:"Does melting ice break covalent bonds?", back:"No. It only overcomes hydrogen bonds BETWEEN molecules. Each H₂O molecule stays intact." }
],
quiz:[
  { q:"A white solid melts at 801 °C and conducts electricity when molten but not as a solid. It is most likely", choices:["a molecular compound","an ionic compound","a metal","a noble gas"], a:1, why:"High melting point plus conductivity only when molten is the signature of an ionic compound. (801 °C is NaCl.)" },
  { q:"Molecular compounds generally have low melting points because", choices:[
    "their covalent bonds are weak",
    "the forces BETWEEN molecules are weak, and only those must be overcome to melt",
    "they contain no electrons",
    "they are always gases"
  ], a:1, why:"Melting separates whole molecules from each other. It never breaks the strong covalent bonds inside a molecule." },
  { q:"Which substance will NOT conduct electricity when dissolved in water?", choices:["NaCl","KNO₃","C₆H₁₂O₆","MgCl₂"], a:2, why:"Glucose is molecular and dissolves as intact neutral molecules — no ions, no conduction. The other three all dissociate into ions." }
],
problems:[]
}

]});
