/* Chapter 9 — Chemical Bonds */
CT.chapter({
id: 9, course: 1,
title: "Chemical Bonds",
blurb: "Lewis structures are a skill, not a concept — you get good by drawing dozens of them. This chapter gives you the algorithm and the traps.",
sections: [

/* ---------------- 9.1 ---------------- */
{
id:"9.1", title:"Lewis Symbols",
objectives:["Write Lewis electron-dot symbols for atoms and ions","Relate valence electron count to group number"],
blocks:[
  { t:"p", x:"A **Lewis symbol** is the element's symbol surrounded by one dot per valence electron. It is a bookkeeping device, but it makes bonding patterns visible at a glance." },
  { t:"fig", v:"lewisSymbols", cap:"Across period 2. The group number gives the dot count directly for main-group elements." },
  { t:"steps", title:"Drawing a Lewis symbol", items:[
    { do:"Find the valence electron count from the group number.", why:"Group 6A means 6 dots." },
    { do:"Place one dot on each of the four sides before pairing any.", why:"Same logic as Hund's rule — spread out first." },
    { do:"After all four sides have one dot, start pairing.", why:"Oxygen (6 e⁻) ends up with two lone pairs and two single dots." }
  ]},
  { t:"table", cap:"Lewis symbols for ions", center:true, head:["Species","Dots shown","Notation"], rows:[
    ["[[Na]]","1 dot","Na·"],
    ["[[Na^+]]","**none** — the valence shell is empty","[Na]⁺"],
    ["[[Cl]]","7 dots","·Cl: with 3 pairs"],
    ["[[Cl^-]]","**8 dots** — a full octet","[:Cl:]⁻ in brackets"]
  ]},
  { t:"warn", x:"Always put an **ion's Lewis symbol in square brackets with the charge outside**. Most monatomic cations of main-group elements show no dots at all — they lost their entire valence shell. Most monatomic anions show exactly eight." }
],
cards:[
  { front:"What is a Lewis symbol?", back:"An element symbol surrounded by one dot per valence electron." },
  { front:"How many dots for a group 6A element?", back:"Six — the group number gives the valence count for main-group elements." },
  { front:"How do you place dots?", back:"One on each of the four sides first, then start pairing — the same logic as Hund's rule." },
  { front:"Lewis symbol for Na⁺", back:"[Na]⁺ with no dots — the valence shell was emptied." },
  { front:"Lewis symbol for Cl⁻", back:"[:Cl:]⁻ with eight dots in brackets — a complete octet." }
],
quiz:[
  { q:"How many dots are in the Lewis symbol for phosphorus?", choices:["3","5","8","15"], a:1, why:"Phosphorus is group 5A, so it has 5 valence electrons and 5 dots." },
  { q:"The Lewis symbol for [[Mg^2+]] shows", choices:["2 dots","8 dots","no dots","4 dots"], a:2, why:"Magnesium loses both valence electrons to form Mg²⁺, emptying its valence shell entirely." },
  { q:"Which element's Lewis symbol has exactly two unpaired dots?", choices:["N","O","F","Ne"], a:1, why:"Oxygen has 6 valence electrons: two lone pairs plus two single dots. Nitrogen has three singles, fluorine one, neon none." }
],
problems:[
  { q:"How many valence electrons does an atom of **selenium** have?",
    answer:6, tol:0,
    hint:"Selenium is in group 16 (6A).",
    solution:"Group 6A means 6 valence electrons: 4s²4p⁴." }
]
},

/* ---------------- 9.2 ---------------- */
{
id:"9.2", title:"Ionic Bonding",
objectives:["Describe ionic bond formation","Relate lattice energy to ion charge and size","Explain the properties of ionic solids"],
blocks:[
  { t:"p", x:"An **ionic bond** is the electrostatic attraction between oppositely charged ions. It forms when a metal transfers electrons to a nonmetal — a large electronegativity difference makes the transfer favorable." },
  { t:"idea", title:"There is no such thing as an NaCl molecule", x:"In a crystal each [[Na^+]] is surrounded by six [[Cl^-]] ions and vice versa, extending through the whole solid. The formula [[NaCl]] gives the **ratio**, not a discrete molecule. This is why we say *formula unit* rather than *molecule* for ionic compounds." },
  { t:"defs", items:[
    ["Lattice energy","The energy released when gaseous ions come together to form one mole of a solid ionic compound. Always large and negative — this is what drives ionic bonding."]
  ]},
  { t:"eq", hero:true, eq:"lattice energy \\propto (Q_1 \\times Q_2) / d",
    vars:[["Q","the ion charges"],["d","distance between ion centers (sum of radii)"]],
    cap:"Coulomb's law. Bigger charges and smaller ions both mean a stronger lattice." },
  { t:"steps", title:"Ranking lattice energies", items:[
    { do:"**Charge dominates.** Compare charge products first.", why:"[[MgO]] (2×2 = 4) beats [[NaCl]] (1×1 = 1) by a wide margin — 3795 vs 787 kJ/mol." },
    { do:"**If charges tie, smaller ions win.**", why:"[[LiF]] > [[NaCl]] > [[KBr]] > [[CsI]], all 1:1 but with growing ion sizes." },
    { do:"Never compare radius before charge.", why:"Charge enters as a product and swamps the distance effect." }
  ]},
  { t:"table", cap:"Lattice energy and its consequences", center:true,
    head:["Compound","Charges","Lattice energy (kJ/mol)","Melting point"], rows:[
    ["[[NaCl]]","+1, −1","787","801 °C"],
    ["[[MgO]]","+2, −2","3795","2852 °C"]
  ]},
  { t:"p", x:"That table is the whole story in miniature. MgO has roughly four times the lattice energy and a melting point nearly 2000 °C higher, purely because the charges are doubled." },
  { t:"warn", x:"Lattice energy is defined as **energy released** when ions assemble, so it is negative. Many textbooks report the magnitude as a positive number for the reverse process (breaking the lattice apart). Check which convention a problem is using before comparing signs." }
],
cards:[
  { front:"What is an ionic bond?", back:"Electrostatic attraction between oppositely charged ions, formed by electron transfer from a metal to a nonmetal." },
  { front:"Why is there no NaCl molecule?", back:"Each ion is surrounded by six oppositely charged neighbors throughout the crystal. The formula gives a ratio — a formula unit, not a molecule." },
  { front:"Define **lattice energy**", back:"Energy released when gaseous ions combine to form one mole of solid ionic compound. Large and negative." },
  { front:"What two factors control lattice energy?", back:"Ion CHARGE (dominant, enters as a product) and ion SIZE (smaller means stronger). Lattice energy ∝ Q₁Q₂/d." },
  { front:"Compare lattice energies of NaCl and MgO", back:"MgO (3795 kJ/mol) is far larger than NaCl (787) because both charges are doubled. This is why MgO melts at 2852 °C vs 801 °C." },
  { front:"Which factor should you check first when ranking lattice energies?", back:"Charge, always. Only compare sizes when the charge products are equal." }
],
quiz:[
  { q:"Which compound has the **largest** lattice energy?", choices:["NaCl","KCl","MgO","CsI"], a:2, why:"MgO has +2 and −2 charges, giving a charge product of 4 versus 1 for the others. Charge dominates the comparison." },
  { q:"Which has a larger lattice energy, [[LiF]] or [[KBr]]?", choices:["LiF","KBr","They are equal","Cannot be determined"], a:0, why:"Both are 1:1 charges, so size decides. Li⁺ and F⁻ are much smaller than K⁺ and Br⁻, giving a smaller d and stronger attraction." },
  { q:"Lattice energy increases when", choices:[
    "ion charges decrease and ions get larger",
    "ion charges increase and ions get smaller",
    "the compound is heated",
    "the ions are the same charge"
  ], a:1, why:"From Q₁Q₂/d: bigger charges in the numerator and smaller distance in the denominator both strengthen the lattice." },
  { q:"The high melting point of an ionic solid is a direct consequence of", choices:[
    "covalent bonds within molecules",
    "its large lattice energy",
    "hydrogen bonding",
    "its low density"
  ], a:1, why:"Melting requires overcoming the electrostatic attractions throughout the lattice — that is exactly what lattice energy measures." }
],
problems:[]
},

/* ---------------- 9.3 ---------------- */
{
id:"9.3", title:"Covalent Bonding and Lewis Structures",
objectives:["Describe covalent bonding","Draw Lewis structures for molecules and polyatomic ions","Recognize single, double, and triple bonds"],
blocks:[
  { t:"p", x:"A **covalent bond** is a **shared pair** of electrons. Two nonmetals both want electrons, and neither can take them outright, so they compromise by sharing." },
  { t:"defs", items:[
    ["Bonding pair","A shared pair, drawn as a line between two atoms."],
    ["Lone pair","A pair belonging to one atom only, drawn as two dots."],
    ["Octet rule","Atoms tend toward eight valence electrons — a filled s and p shell. Hydrogen stops at two."],
    ["Bond order","1 for a single bond, 2 for a double, 3 for a triple."]
  ]},
  { t:"fig", v:"lewisSteps", cap:"The six-step algorithm. Follow it in order every time and structures stop being guesswork." },
  { t:"steps", title:"Drawing any Lewis structure", items:[
    { do:"**Count total valence electrons.** Add for negative charge, subtract for positive.", math:"SO_4^{2-}: 6 + 4(6) + 2 = 32 e^-", why:"The charge adjustment is the step people forget." },
    { do:"**Choose the central atom** — the least electronegative one. Never hydrogen.", why:"Usually the single atom of its kind, or the one written first." },
    { do:"**Connect everything with single bonds.** Each uses 2 electrons.", why:"Subtract these from your total." },
    { do:"**Complete octets on the OUTER atoms first.**", why:"Hydrogen stops at 2 electrons." },
    { do:"**Put any leftover electrons on the central atom** as lone pairs.", why:"Some central atoms can exceed an octet — see 9.7." },
    { do:"**If the central atom is short of an octet, form multiple bonds** by moving an outer lone pair into the bond.", why:"Each conversion adds 2 electrons to the central atom's count." }
  ]},
  { t:"ex", label:"A full Lewis structure", q:"Draw the Lewis structure for [[CO2]].",
    steps:[
      { do:"Count valence electrons.", math:"C: 4,  O: 6 \\times 2 = 12,  total = 16 e^-" },
      { do:"Carbon is less electronegative, so it is central: O–C–O.", why:"Oxygen is never central when carbon is available." },
      { do:"Two single bonds use 4 electrons, leaving 12.", math:"16 - 4 = 12 remaining" },
      { do:"Complete octets on both oxygens: 6 electrons each uses all 12.", math:"12 - 12 = 0 remaining" },
      { do:"Check carbon: it has only 4 electrons (two single bonds). Short by 4.", why:"Time for multiple bonds." },
      { do:"Move one lone pair from each oxygen into a bond, making two double bonds.", math:"O=C=O" },
      { do:"Verify: carbon now has 8, each oxygen has 8. Total is still 16.", why:"Always recount at the end." }
    ], ans:"O=C=O, with two lone pairs on each oxygen" },
  { t:"warn", title:"Where students lose points", x:"Three recurring errors: (1) forgetting to **adjust for the ion charge**; (2) putting hydrogen in the center — H forms only one bond, so it is always terminal; (3) finishing without **recounting** the total. Recounting takes ten seconds and catches almost everything." },
  { t:"tip", x:"For a polyatomic ion, draw the whole structure inside **square brackets** with the charge written outside as a superscript. It signals that the charge belongs to the ion as a whole, not to one atom." }
],
cards:[
  { front:"What is a covalent bond?", back:"A shared pair of electrons between two atoms, typically two nonmetals." },
  { front:"State the octet rule and its main exception", back:"Atoms tend toward 8 valence electrons. Hydrogen is the exception — it stops at 2." },
  { front:"The six steps for a Lewis structure", back:"1) Count valence e⁻ (adjust for charge). 2) Pick the least electronegative central atom. 3) Single bonds. 4) Octets on outer atoms. 5) Leftovers on the central atom. 6) Multiple bonds if the center is short." },
  { front:"How do you adjust electron count for an ion?", back:"ADD electrons equal to a negative charge; SUBTRACT for a positive charge. SO₄²⁻ gets 2 extra." },
  { front:"Can hydrogen ever be a central atom?", back:"No. Hydrogen forms only one bond, so it is always terminal." },
  { front:"How do you fix a central atom short of an octet?", back:"Move a lone pair from an outer atom into the bond, creating a double or triple bond." },
  { front:"How do you draw a polyatomic ion's Lewis structure?", back:"Draw the whole structure inside square brackets with the charge as a superscript outside." }
],
quiz:[
  { q:"How many total valence electrons are in [[SO4^2-]]?", choices:["30","32","24","26"], a:1, why:"S contributes 6, four O contribute 24, and the 2− charge adds 2 more: 6 + 24 + 2 = 32." },
  { q:"In [[NH3]], the nitrogen atom has", choices:["4 bonding pairs","3 bonding pairs and 1 lone pair","2 bonding pairs and 2 lone pairs","3 bonding pairs and no lone pairs"], a:1, why:"Nitrogen has 5 valence electrons: three go into N–H bonds and the remaining two form one lone pair." },
  { q:"Which atom should be central in [[CH2O]]?", choices:["H","C","O","either C or O"], a:1, why:"Hydrogen can never be central. Between carbon and oxygen, carbon is less electronegative, so carbon takes the center." },
  { q:"A triple bond consists of", choices:["3 electrons","6 electrons","2 electrons","4 electrons"], a:1, why:"Each bond is a shared pair, so a triple bond is three pairs — six electrons." },
  { q:"Why does [[CO2]] require double bonds?", choices:[
    "Carbon is too small for single bonds",
    "With only single bonds carbon would have just 4 electrons, short of an octet",
    "Oxygen always forms double bonds",
    "The molecule is charged"
  ], a:1, why:"After completing the oxygens' octets there are no electrons left for carbon, so lone pairs must be shared inward." }
],
problems:[
  { q:"How many total **valence electrons** are in [[NO3^-]]?",
    answer:24, tol:0,
    hint:"N gives 5, each O gives 6, and the negative charge adds one.",
    solution:[
      { do:"Nitrogen contributes 5.", math:"5" },
      { do:"Three oxygens contribute 18.", math:"3 \\times 6 = 18" },
      { do:"The 1− charge adds one more.", math:"5 + 18 + 1 = 24 e^-" }
    ] },
  { q:"How many **lone pairs** are on the central atom in [[H2O]]?",
    answer:2, tol:0,
    hint:"Oxygen has 6 valence electrons and uses 2 in bonds to hydrogen.",
    solution:"Oxygen's 6 valence electrons: 2 are used in the two O–H bonds, leaving 4 electrons = 2 lone pairs." }
]
},

/* ---------------- 9.4 ---------------- */
{
id:"9.4", title:"Electronegativity and Bond Polarity",
objectives:["Define electronegativity","Use ΔEN to classify bonds","Identify bond dipoles"],
blocks:[
  { t:"defs", items:[
    ["Electronegativity (EN)","How strongly an atom attracts a **shared** pair of electrons within a bond. A unitless relative scale, not an energy."]
  ]},
  { t:"p", x:"Linus Pauling built the scale by comparing bond energies. **Fluorine is 3.98**, the highest of any element. Caesium and francium sit near 0.7 at the bottom. The trend follows the same arrow as ionization energy: increasing toward the upper right." },
  { t:"fig", v:"electronegScale", cap:"Bond character is a continuum. The cutoffs are conventions — some books use 1.7 or 2.0 instead of 1.8." },
  { t:"table", cap:"Classifying bonds by ΔEN", center:true, head:["ΔEN","Bond type","What happens","Example"], rows:[
    ["**0 to 0.4**","nonpolar covalent","electrons shared essentially equally","H–H, C–H"],
    ["**0.4 to 1.8**","polar covalent","shared unequally, partial charges appear","H–Cl (ΔEN = 0.96)"],
    ["**above 1.8**","ionic","electron effectively transferred","Na–Cl (ΔEN = 2.23)"]
  ]},
  { t:"p", x:"In a polar bond, the more electronegative atom carries a partial negative charge (**δ−**) and the other carries a partial positive (**δ+**). The bond has a **dipole**, conventionally drawn as an arrow pointing toward the δ− end." },
  { t:"warn", title:"Bond polarity is not molecule polarity", x:"[[CO2]] has two strongly polar C=O bonds, yet the molecule is **nonpolar** — the two dipoles point in exactly opposite directions and cancel. Whether a molecule is polar depends on **shape**, which is Chapter 10. Do not answer a molecular polarity question from bond polarity alone." },
  { t:"tip", title:"Electronegativity values worth remembering", x:"F 4.0 · O 3.5 · N 3.0 · Cl 3.0 · C 2.5 · H 2.1. Rounded, but enough to estimate any ΔEN you will need. Notice C and H are close (ΔEN = 0.4), which is why C–H bonds are nearly nonpolar — the foundation of organic chemistry's hydrophobic behavior." }
],
cards:[
  { front:"Define **electronegativity**", back:"An atom's ability to attract a shared pair of electrons within a bond. Unitless relative scale." },
  { front:"Which element is most electronegative?", back:"Fluorine, at 3.98. Electronegativity increases toward the upper right of the periodic table." },
  { front:"ΔEN ranges for the three bond types", back:"0–0.4 nonpolar covalent · 0.4–1.8 polar covalent · above 1.8 ionic. The cutoffs are conventions." },
  { front:"What do δ+ and δ− mean?", back:"Partial charges in a polar covalent bond. δ− goes on the more electronegative atom." },
  { front:"Approximate EN values for F, O, N, Cl, C, H", back:"F 4.0 · O 3.5 · N 3.0 · Cl 3.0 · C 2.5 · H 2.1" },
  { front:"Does a molecule with polar bonds have to be polar?", back:"No. CO₂ has two polar bonds that point opposite ways and cancel. Molecular polarity depends on shape." }
],
quiz:[
  { q:"Which bond is **most polar**?", choices:["C–H","O–H","N–H","C–C"], a:1, why:"ΔEN for O–H is 3.5 − 2.1 = 1.4, the largest listed. C–C is zero and C–H is only 0.4." },
  { q:"A bond with ΔEN = 0.3 is best described as", choices:["ionic","polar covalent","nonpolar covalent","metallic"], a:2, why:"Below about 0.4 the sharing is nearly equal, so the bond counts as nonpolar covalent." },
  { q:"In the H–Cl bond, the partial negative charge sits on", choices:["H","Cl","neither","both equally"], a:1, why:"Chlorine (3.0) is more electronegative than hydrogen (2.1), so it pulls the shared pair and carries δ−." },
  { q:"Electronegativity increases", choices:[
    "down a group and left across a period",
    "up a group and right across a period",
    "only down a group",
    "randomly"
  ], a:1, why:"It follows the same arrow as ionization energy, pointing toward fluorine in the upper right." },
  { q:"Why are C–H bonds considered nearly nonpolar?", choices:[
    "Carbon and hydrogen have identical electronegativity",
    "Their ΔEN is only about 0.4, at the edge of the nonpolar range",
    "Hydrogen has no electrons",
    "They form ionic bonds instead"
  ], a:1, why:"C is 2.5 and H is 2.1, giving ΔEN = 0.4 — right at the nonpolar boundary. This is why hydrocarbons do not dissolve in water." }
],
problems:[
  { q:"Calculate ΔEN for the bond in [[HF]]. (EN: H = 2.1, F = 4.0)",
    answer:1.9, tol:0.02,
    hint:"Take the absolute difference.",
    solution:"ΔEN = |4.0 − 2.1| = 1.9. That is just past the 1.8 cutoff, making H–F the most polar of the hydrogen halides — borderline ionic by the usual convention." }
]
},

/* ---------------- 9.5 ---------------- */
{
id:"9.5", title:"Formal Charge",
objectives:["Calculate formal charge","Use formal charge to choose among Lewis structures"],
blocks:[
  { t:"eq", hero:true, eq:"FC = (valence e^-) - (lone pair e^-) - \\frac{1}{2}(bonding e^-)",
    cap:"Formal charge for one atom. An equivalent shortcut: **FC = valence − lone pair electrons − number of bonds**." },
  { t:"fig", v:"formalCharge", cap:"When several valid Lewis structures exist, formal charge tells you which one the molecule actually resembles." },
  { t:"idea", title:"What formal charge actually is", x:"It is **bookkeeping**, not real charge. It asks: if every bond were split perfectly evenly, would this atom have more or fewer electrons than it brought to the table? Real charge distribution depends on electronegativity, which formal charge deliberately ignores." },
  { t:"steps", title:"Choosing the best Lewis structure", items:[
    { do:"**Prefer formal charges as close to zero as possible.**", why:"An all-zero structure is best when one exists." },
    { do:"**The sum of all formal charges must equal the overall charge.**", why:"Zero for a neutral molecule; the ion charge otherwise. This is a check, not a preference." },
    { do:"**If negative formal charge is unavoidable, put it on the MORE electronegative atom.**", why:"Oxygen holding −1 is far more reasonable than carbon holding −1." },
    { do:"**Avoid like charges on adjacent atoms.**", why:"Two adjacent +1 atoms would repel strongly." }
  ]},
  { t:"ex", label:"Calculating formal charge", q:"Calculate the formal charge on each atom in the structure O=C=O.",
    steps:[
      { do:"Carbon: 4 valence electrons, 0 lone pair electrons, 4 bonds.", math:"FC = 4 - 0 - 4 = 0" },
      { do:"Each oxygen: 6 valence, 4 lone pair electrons (two pairs), 2 bonds.", math:"FC = 6 - 4 - 2 = 0" },
      { do:"Check the sum.", math:"0 + 0 + 0 = 0 = molecular charge  \\checkmark" },
      { do:"All zero — this is the best structure.", why:"Compare with O–C≡O, which gives −1 and +1 and is therefore worse." }
    ], ans:"All formal charges are zero" },
  { t:"warn", x:"Formal charge and oxidation number are **different tools**. Formal charge splits every bond evenly; oxidation number gives both electrons to the more electronegative atom. In [[CO2]], carbon's formal charge is 0 but its oxidation number is +4. Both are useful; do not mix them up." }
],
cards:[
  { front:"Formal charge formula", back:"FC = valence e⁻ − lone pair e⁻ − ½(bonding e⁻). Shortcut: valence − lone pair e⁻ − number of bonds." },
  { front:"What is formal charge used for?", back:"Choosing among competing Lewis structures. It is bookkeeping, not real charge." },
  { front:"Rules for the best Lewis structure", back:"1) Formal charges closest to zero. 2) Sum equals overall charge. 3) Negative FC on the more electronegative atom. 4) Avoid like charges on adjacent atoms." },
  { front:"Formal charge vs oxidation number", back:"**Formal charge** splits bonds evenly. **Oxidation number** gives both bonding electrons to the more electronegative atom. In CO₂, C has FC = 0 but oxidation number +4." },
  { front:"What must all formal charges in a species sum to?", back:"The overall charge — zero for a neutral molecule, the ion charge for an ion." }
],
quiz:[
  { q:"In [[NH3]], the formal charge on nitrogen is", choices:["+1","0","−1","−3"], a:1, why:"Nitrogen: 5 valence − 2 lone pair electrons − 3 bonds = 0." },
  { q:"In [[NH4^+]], the formal charge on nitrogen is", choices:["+1","0","−1","+4"], a:0, why:"Nitrogen: 5 valence − 0 lone pair electrons − 4 bonds = +1. This accounts for the ion's overall charge." },
  { q:"The best Lewis structure is generally the one with", choices:[
    "the most double bonds",
    "formal charges closest to zero",
    "the largest formal charges",
    "no lone pairs"
  ], a:1, why:"Minimizing charge separation gives the lowest-energy, most realistic structure." },
  { q:"If a structure must carry a negative formal charge, it should be placed on", choices:[
    "the least electronegative atom",
    "the most electronegative atom",
    "the central atom always",
    "a hydrogen atom"
  ], a:1, why:"The more electronegative atom is better able to accommodate extra electron density." },
  { q:"Formal charge differs from actual charge because it", choices:[
    "ignores electronegativity and splits every bond evenly",
    "is always zero",
    "counts only lone pairs",
    "applies only to ions"
  ], a:0, why:"It is a deliberately simplified accounting scheme for comparing structures, not a measurement of real charge distribution." }
],
problems:[
  { q:"Calculate the **formal charge on sulfur** in [[SO4^2-]] drawn with four single S–O bonds.",
    answer:2, tol:0,
    hint:"FC = valence − lone pair e⁻ − number of bonds. Sulfur has no lone pairs in this structure.",
    solution:[
      { do:"Sulfur has 6 valence electrons.", math:"valence = 6" },
      { do:"With four single bonds it has no lone pairs.", math:"lone pair e^- = 0,  bonds = 4" },
      { do:"Apply the formula.", math:"FC = 6 - 0 - 4 = +2" },
      { do:"This is why the expanded-octet structure with some S=O double bonds is often preferred.", why:"It brings sulfur's formal charge down toward zero." }
    ] },
  { q:"Calculate the **formal charge on oxygen** in the hydroxide ion [[OH^-]].",
    answer:-1, tol:0,
    hint:"Oxygen has three lone pairs and one bond here.",
    solution:[
      { do:"Oxygen has 6 valence electrons.", math:"valence = 6" },
      { do:"Three lone pairs is 6 electrons; one bond.", math:"lone = 6,  bonds = 1" },
      { do:"Apply the formula.", math:"FC = 6 - 6 - 1 = -1" },
      { do:"That matches the ion's overall −1 charge.", why:"Good consistency check." }
    ] }
]
},

/* ---------------- 9.6 ---------------- */
{
id:"9.6", title:"Resonance",
objectives:["Recognize when resonance structures are needed","Draw resonance structures","Describe the resonance hybrid"],
blocks:[
  { t:"p", x:"Sometimes one Lewis structure is not enough. If you can draw two or more valid structures that differ **only in where the electrons sit** — with all atoms in identical positions — the real molecule is a blend of them." },
  { t:"fig", v:"resonance", cap:"Ozone. Neither single structure is correct; the real molecule is the average, with two identical bonds." },
  { t:"idea", title:"The single most misunderstood point in this chapter", x:"The molecule does **not** flip back and forth between resonance structures. It is not one structure half the time and the other half. It is a **single, unchanging structure** that our Lewis notation is too crude to draw in one picture. The real thing is the average — the **resonance hybrid**." },
  { t:"analogy", x:"A mule is not a horse half the time and a donkey the other half. It is one animal, permanently, whose properties fall between the two. Resonance structures are like describing a mule by saying 'somewhere between a horse and a donkey' because you have no single word for it." },
  { t:"p", x:"The experimental proof is decisive. In ozone both O–O bonds are measured at **exactly the same length**, intermediate between a single and a double bond. If the molecule really alternated, you would find one long bond and one short one." },
  { t:"steps", title:"Recognizing and drawing resonance", items:[
    { do:"Draw one valid Lewis structure.", why:"Start with the standard algorithm." },
    { do:"Ask: could a double bond have gone somewhere else equally well?", why:"If yes, you have resonance." },
    { do:"Redraw, moving only **electrons** — never atoms.", why:"If atoms move, they are different compounds (isomers), not resonance structures." },
    { do:"Connect the structures with a **double-headed arrow** ↔.", why:"Never an equilibrium arrow ⇌ — that would wrongly imply interconversion." }
  ]},
  { t:"table", cap:"Common resonance species", center:true, head:["Species","Structures","Real bond order"], rows:[
    ["[[O3]]","2","1.5"],
    ["[[NO3^-]]","3","1.33"],
    ["[[CO3^2-]]","3","1.33"],
    ["[[SO2]]","2","1.5"],
    ["benzene [[C6H6]]","2","1.5"]
  ]},
  { t:"tip", title:"Calculating an average bond order", x:"Divide the total number of bonds by the number of positions. In [[NO3^-]] there are 4 bonds (one double, two single) shared across 3 N–O positions, so each is **4/3 = 1.33**. All three nitrate bonds are experimentally identical, which is exactly what this predicts." },
  { t:"warn", x:"Structures that differ by **moving an atom** are not resonance structures. Moving an H from one position to another gives you a different molecule entirely. Only electron positions may change." }
],
cards:[
  { front:"When do you need resonance structures?", back:"When two or more valid Lewis structures differ only in electron placement, with all atoms in the same positions." },
  { front:"Does a molecule flip between its resonance structures?", back:"No. It is a single unchanging structure — the resonance hybrid — that is the average of the drawn forms." },
  { front:"What arrow connects resonance structures?", back:"A double-headed arrow ↔. Never an equilibrium arrow ⇌." },
  { front:"What experimental evidence supports resonance?", back:"All equivalent bonds are measured to be the same length, intermediate between single and double." },
  { front:"Bond order in the nitrate ion", back:"1.33. Four bonds spread over three N–O positions gives 4/3." },
  { front:"What is NOT allowed when drawing resonance structures?", back:"Moving atoms. Only electrons may move — moving atoms creates a different compound." },
  { front:"Name four species that require resonance", back:"O₃, NO₃⁻, CO₃²⁻, SO₂ (and benzene, C₆H₆)." }
],
quiz:[
  { q:"Resonance structures differ in", choices:[
    "the positions of atoms",
    "the positions of electrons",
    "the total number of electrons",
    "molecular formula"
  ], a:1, why:"Atoms stay put; only electron placement changes. Moving atoms would produce a different compound." },
  { q:"The actual bond order in [[CO3^2-]] is", choices:["1","1.33","1.5","2"], a:1, why:"Four bonds (one double plus two singles) across three C–O positions gives 4/3 = 1.33." },
  { q:"The resonance hybrid of ozone has", choices:[
    "one single and one double bond",
    "two identical bonds of order 1.5",
    "two double bonds",
    "no bonds"
  ], a:1, why:"Experiment shows both O–O bonds are identical in length, consistent with an average bond order of 1.5." },
  { q:"Which species requires resonance structures?", choices:["CH₄","NH₃","NO₃⁻","H₂O"], a:2, why:"In nitrate the double bond can sit in any of three equivalent positions. The other three have unique valid structures." },
  { q:"The arrow used between resonance structures is", choices:["→","⇌","↔","⇒"], a:2, why:"A double-headed arrow indicates the true structure is an average. An equilibrium arrow would wrongly imply the forms interconvert." }
],
problems:[
  { q:"How many **resonance structures** can be drawn for [[SO2]]?",
    answer:2, tol:0,
    hint:"The double bond can sit on either oxygen.",
    solution:"Sulfur dioxide is bent with one S=O double bond and one S–O single bond. The double bond can go to either oxygen, giving 2 equivalent resonance structures and an average bond order of 1.5." },
  { q:"What is the **average bond order** in the nitrate ion [[NO3^-]]? Give your answer as a decimal.",
    answer:1.33, tol:0.02,
    hint:"Count total bonds and divide by the number of N–O positions.",
    solution:[
      { do:"Each resonance structure has one N=O and two N–O bonds.", math:"total = 2 + 1 + 1 = 4 bonds" },
      { do:"These are shared over three equivalent positions.", math:"4/3 = 1.33" }
    ] }
]
},

/* ---------------- 9.7 ---------------- */
{
id:"9.7", title:"Exceptions to the Octet Rule",
objectives:["Identify incomplete octets","Recognize expanded octets","Handle odd-electron species"],
blocks:[
  { t:"p", x:"The octet rule is a strong guideline, not a law. Three categories of exception show up regularly, and each has a clear signature." },
  { t:"table", cap:"The three exception types", head:["Type","Electron count","Examples","How to spot it"], rows:[
    ["**Incomplete octet**","fewer than 8","[[BeCl2]] (4), [[BF3]] (6)","Central atom is Be, B, or Al"],
    ["**Expanded octet**","more than 8","[[PCl5]] (10), [[SF6]] (12), [[XeF4]] (12)","Central atom is in **period 3 or below**"],
    ["**Odd electron (radical)**","odd total","[[NO]] (11), [[NO2]] (17)","Total valence electron count is odd"]
  ]},
  { t:"h", x:"Incomplete octets" },
  { t:"p", x:"Beryllium and boron are simply too small and have too few valence electrons to reach eight comfortably. [[BF3]] leaves boron with only 6 electrons. This makes these molecules highly reactive **electron-pair acceptors** — Lewis acids, which is why [[BF3]] readily grabs a lone pair from ammonia." },
  { t:"h", x:"Expanded octets" },
  { t:"idea", title:"Why period 3 and below only", x:"Expanded octets require empty **d orbitals** to accommodate the extra electrons. Period 2 elements (C, N, O, F) have only 2s and 2p available — there is no 2d subshell. **Nitrogen and oxygen can never exceed an octet.** Period 3 elements have empty 3d orbitals, so phosphorus, sulfur, chlorine, and xenon can." },
  { t:"warn", x:"If you find yourself drawing 10 electrons around nitrogen or oxygen, you have made an error. It is not merely unusual — it is impossible. This is one of the most reliable ways to catch a wrong Lewis structure." },
  { t:"h", x:"Odd-electron species" },
  { t:"p", x:"With an odd total, some atom must end up with an unpaired electron. These species are called **free radicals** and are typically very reactive. [[NO]] has 11 valence electrons; [[NO2]] has 17." },
  { t:"tip", title:"A useful first check", x:"Before drawing anything, count the total valence electrons. If the total is **odd**, you are dealing with a radical and no arrangement will give every atom an octet. That saves you from hunting for a structure that cannot exist." },
  { t:"exam", x:"Expect a question like *which of these can have an expanded octet?* Scan for the central atom's period. Period 2 elements never expand; period 3 and below can. That single rule answers the question every time." }
],
cards:[
  { front:"Name the three exceptions to the octet rule", back:"Incomplete octets (Be, B, Al) · expanded octets (period 3+) · odd-electron radicals." },
  { front:"Which elements commonly have incomplete octets?", back:"Beryllium (4 e⁻) and boron (6 e⁻). BF₃ and BeCl₂ are the standard examples." },
  { front:"Which elements can have expanded octets and why?", back:"Period 3 and below — they have empty d orbitals available. P, S, Cl, Xe are common examples." },
  { front:"Can nitrogen or oxygen ever exceed an octet?", back:"Never. Period 2 has only 2s and 2p orbitals — no 2d subshell exists." },
  { front:"What is an odd-electron species called?", back:"A free radical. NO (11 e⁻) and NO₂ (17 e⁻) are examples, and they are very reactive." },
  { front:"Quick check before drawing a Lewis structure", back:"Count total valence electrons. An odd total means it is a radical and no complete-octet structure exists." },
  { front:"Why is BF₃ so reactive?", back:"Boron has only 6 electrons, leaving an empty orbital. It readily accepts a lone pair — it is a Lewis acid." }
],
quiz:[
  { q:"Which molecule has an **expanded octet**?", choices:["CH₄","NH₃","SF₆","H₂O"], a:2, why:"Sulfur in SF₆ has 12 electrons around it. Sulfur is period 3 with empty 3d orbitals available." },
  { q:"Which central atom can NEVER exceed an octet?", choices:["P","S","N","Cl"], a:2, why:"Nitrogen is a period 2 element with only 2s and 2p orbitals. There is no 2d subshell to expand into." },
  { q:"[[NO]] has 11 valence electrons, so it is", choices:["an expanded octet","an incomplete octet on oxygen","a free radical","impossible"], a:2, why:"An odd electron count guarantees one unpaired electron, which is the definition of a radical." },
  { q:"In [[BF3]], boron has how many electrons around it?", choices:["4","6","8","10"], a:1, why:"Three single B–F bonds give boron 6 electrons — an incomplete octet, which makes BF₃ an eager Lewis acid." },
  { q:"Expanded octets are possible for period 3 elements because they have available", choices:["f orbitals","empty d orbitals","more protons","larger nuclei"], a:1, why:"The empty 3d subshell can accommodate the extra electron density. Period 2 has no d subshell at all." }
],
problems:[
  { q:"How many electrons surround the central atom in [[PCl5]]?",
    answer:10, tol:0,
    hint:"Phosphorus forms five single bonds, each contributing 2 electrons.",
    solution:"Five P–Cl single bonds means 5 × 2 = 10 electrons around phosphorus — an expanded octet, possible because P is a period 3 element with empty 3d orbitals." },
  { q:"How many total valence electrons does [[NO2]] have?",
    answer:17, tol:0,
    hint:"N contributes 5, each O contributes 6.",
    solution:"5 + 2(6) = 17 electrons. An odd count, so NO₂ is a free radical — which is why it is such a reactive atmospheric pollutant." }
]
},

/* ---------------- 9.8 ---------------- */
{
id:"9.8", title:"Bond Energies and Bond Lengths",
objectives:["Relate bond order to bond length and strength","Estimate reaction enthalpy from bond energies"],
blocks:[
  { t:"defs", items:[
    ["Bond energy","Energy required to break one mole of a bond in the gas phase. Always **positive** — breaking bonds always costs energy."],
    ["Bond length","Distance between the nuclei of two bonded atoms."]
  ]},
  { t:"idea", title:"The relationship that ties it all together", x:"**Higher bond order → shorter bond → stronger bond.** A triple bond pulls the atoms closer and holds them harder than a double, which beats a single. All three properties move together, so knowing one tells you the other two." },
  { t:"table", cap:"Carbon–carbon bonds illustrate the pattern", center:true,
    head:["Bond","Order","Length (pm)","Energy (kJ/mol)"], rows:[
    ["C–C","1","154","347"],
    ["C=C","2","134","614"],
    ["C≡C","3","120","839"]
  ]},
  { t:"warn", x:"A double bond is **stronger** than a single bond but **not twice as strong** (614 vs 347, not 694). The second bond is a pi bond, which overlaps side-on and less effectively than the sigma bond. You will see why in Chapter 10." },
  { t:"p", x:"Bond length also grows with atom size down a group: H–F is 92 pm, H–Cl is 127 pm, H–Br is 141 pm, H–I is 161 pm. Correspondingly the bond energies fall from 567 to 299 kJ/mol." },

  { t:"h", x:"Estimating ΔH from bond energies" },
  { t:"eq", hero:true, eq:"\\Delta H \\approx \\Sigma (bonds broken) - \\Sigma (bonds formed)",
    cap:"**Broken minus formed.** Note this is the opposite order from the formation-enthalpy formula in Chapter 5." },
  { t:"warn", title:"The sign trap", x:"In Chapter 5 you used **products minus reactants**. Here it is **bonds broken minus bonds formed** — which corresponds to *reactants minus products*. The orders are reversed because breaking bonds costs energy while forming them releases it. Write the words out before plugging numbers in." },
  { t:"ex", label:"Estimating reaction enthalpy", q:"Estimate ΔH for [[H2]] + [[Cl2]] → 2[[HCl]]. Bond energies: H–H 436, Cl–Cl 243, H–Cl 431 kJ/mol.",
    steps:[
      { do:"Identify bonds broken: one H–H and one Cl–Cl.", math:"436 + 243 = 679 kJ" },
      { do:"Identify bonds formed: two H–Cl bonds.", math:"2 \\times 431 = 862 kJ" },
      { do:"Apply broken minus formed.", math:"\\Delta H = 679 - 862" },
      { do:"Compute.", math:"= -183 kJ" },
      { do:"Negative means exothermic, which fits — the stronger bonds formed released more than breaking cost.", why:"Sanity check the sign against whether the products have stronger bonds." }
    ], ans:"\\Delta H \\approx -183 kJ" },
  { t:"tip", x:"Bond energies are **averages** across many compounds, so this method gives an estimate, typically within about 10% of the true value. Formation enthalpies (Chapter 5) are specific to each compound and therefore more accurate. Use bond energies when formation data is unavailable." }
],
cards:[
  { front:"Define **bond energy**", back:"Energy required to break one mole of a bond in the gas phase. Always positive." },
  { front:"Relationship between bond order, length, and strength", back:"Higher order → shorter → stronger. Triple beats double beats single on both counts." },
  { front:"Is a double bond twice as strong as a single bond?", back:"No. C–C is 347 and C=C is 614 kJ/mol — stronger but less than double, because the pi bond overlaps less effectively." },
  { front:"Formula for ΔH from bond energies", back:"ΔH ≈ Σ(bonds broken) − Σ(bonds formed). Note this is reactants minus products — the reverse of the formation-enthalpy formula." },
  { front:"Why is the bond energy sign order reversed vs formation enthalpies?", back:"Breaking bonds costs energy (positive) and forming them releases it (negative), so the natural order flips." },
  { front:"How does bond length change down a group?", back:"It increases as atoms get larger, and bond energy correspondingly decreases. H–F 92 pm/567 kJ down to H–I 161 pm/299 kJ." },
  { front:"How accurate is the bond-energy method?", back:"Roughly within 10%, because tabulated bond energies are averages across many compounds rather than values specific to your molecule." }
],
quiz:[
  { q:"Which bond is **shortest**?", choices:["C–C","C=C","C≡C","all equal"], a:2, why:"Higher bond order pulls the nuclei closer. The triple bond at 120 pm is shortest." },
  { q:"Which bond is **strongest**?", choices:["N–N (163)","N=N (418)","N≡N (941)","cannot be determined"], a:2, why:"Bond strength rises with bond order. The N≡N triple bond at 941 kJ/mol is why atmospheric nitrogen is so inert." },
  { q:"Breaking a chemical bond is always", choices:["exothermic","endothermic","spontaneous","impossible"], a:1, why:"Bonds exist because they lower energy, so pulling atoms apart always requires an energy input." },
  { q:"For ΔH from bond energies you calculate", choices:[
    "products minus reactants",
    "bonds formed minus bonds broken",
    "bonds broken minus bonds formed",
    "the sum of all bond energies"
  ], a:2, why:"Broken minus formed. Energy goes in to break, comes out to form, so this ordering gives the correct sign." },
  { q:"A reaction where the bonds formed are stronger than the bonds broken will be", choices:["endothermic","exothermic","at equilibrium","impossible"], a:1, why:"More energy released in forming than consumed in breaking gives a negative ΔH — exothermic." }
],
problems:[
  { q:"Estimate ΔH (kJ) for [[H2]] + [[Br2]] → 2[[HBr]]. Bond energies: H–H 436, Br–Br 193, H–Br 366 kJ/mol.",
    answer:-103, unit:"kJ", tol:0.03,
    hint:"Broken minus formed. Two H–Br bonds are formed.",
    solution:[
      { do:"Bonds broken.", math:"436 + 193 = 629 kJ" },
      { do:"Bonds formed.", math:"2 \\times 366 = 732 kJ" },
      { do:"Subtract.", math:"\\Delta H = 629 - 732 = -103 kJ" }
    ] },
  { q:"Estimate ΔH (kJ) for [[CH4]] + 2[[Cl2]] → [[CH2Cl2]] + 2[[HCl]]. Bond energies: C–H 413, Cl–Cl 243, C–Cl 339, H–Cl 431 kJ/mol.",
    answer:-228, unit:"kJ", tol:0.04,
    hint:"Two C–H bonds break and two Cl–Cl break. Two C–Cl and two H–Cl form.",
    solution:[
      { do:"Bonds broken: 2 C–H and 2 Cl–Cl.", math:"2(413) + 2(243) = 826 + 486 = 1312 kJ" },
      { do:"Bonds formed: 2 C–Cl and 2 H–Cl.", math:"2(339) + 2(431) = 678 + 862 = 1540 kJ" },
      { do:"Broken minus formed.", math:"\\Delta H = 1312 - 1540 = -228 kJ" },
      { do:"Exothermic, as expected for a halogenation.", why:"Only the two C–H bonds that are replaced count — the other two stay intact on both sides." }
    ] }
]
}

]});
