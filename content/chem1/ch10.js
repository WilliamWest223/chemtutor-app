/* Chapter 10 — Molecular Structure and Bonding Theories */
CT.chapter({
id: 10, course: 1,
title: "Molecular Structure and Bonding Theories",
blurb: "Shape determines polarity, and polarity determines nearly everything about how a substance behaves. This is where Lewis structures turn into three-dimensional molecules.",
sections: [

/* ---------------- 10.1 ---------------- */
{
id:"10.1", title:"VSEPR and Molecular Shape",
objectives:["State the assumptions of the VSEPR model","Determine steric number from a Lewis structure","Distinguish electron arrangement from molecular shape","Predict shapes and bond angles"],
blocks:[
  { t:"p", x:"**Valence-Shell Electron-Pair Repulsion** theory rests on one idea: electron groups around a central atom **repel each other and spread as far apart as possible**. That single principle predicts the shape of almost every small molecule." },
  { t:"eq", hero:true, eq:"SN = (atoms bonded to the central atom) + (lone pairs on the central atom)",
    cap:"The **steric number**. Count it from the Lewis structure — it is the only number you need." },
  { t:"warn", title:"How to count electron groups", x:"A **double or triple bond counts as ONE group**, not two or three. The extra bonds occupy the same region of space. In [[CO2]], carbon has two double bonds, giving SN = 2, not 4. This trips up almost everyone the first time." },
  { t:"fig", v:"vseprShapes", cap:"Every geometry you need. Purple lobes are lone pairs — present in the electron arrangement, invisible in the molecular shape." },
  { t:"idea", title:"The distinction that most exam questions hinge on", x:"**Electron arrangement** counts all groups including lone pairs. **Molecular shape** describes only where the *atoms* are, because lone pairs are invisible to a structure-determining experiment. Water has a **tetrahedral electron arrangement** but a **bent molecular shape**. When a question asks for shape, ignore the lone pairs in your answer — but not in your counting." },
  { t:"table", cap:"The complete VSEPR table", center:true,
    head:["SN","Arrangement","Bonding / lone","Molecular shape","Bond angle"], rows:[
    ["2","linear","2 / 0","linear","180°"],
    ["3","trigonal planar","3 / 0","trigonal planar","120°"],
    ["3","trigonal planar","2 / 1","bent","<120°"],
    ["4","tetrahedral","4 / 0","tetrahedral","109.5°"],
    ["4","tetrahedral","3 / 1","trigonal pyramidal","~107°"],
    ["4","tetrahedral","2 / 2","bent","~104.5°"],
    ["5","trigonal bipyramidal","5 / 0","trigonal bipyramidal","90°, 120°"],
    ["5","trigonal bipyramidal","4 / 1","seesaw","<90°, <120°"],
    ["5","trigonal bipyramidal","3 / 2","T-shaped","<90°"],
    ["5","trigonal bipyramidal","2 / 3","linear","180°"],
    ["6","octahedral","6 / 0","octahedral","90°"],
    ["6","octahedral","5 / 1","square pyramidal","<90°"],
    ["6","octahedral","4 / 2","square planar","90°"]
  ]},
  { t:"h", x:"Why lone pairs squeeze bond angles" },
  { t:"p", x:"A lone pair is held by only one nucleus, so it spreads out closer to the central atom and takes up **more angular room** than a bonding pair, which is pulled taut between two nuclei. The repulsion ranking is:" },
  { t:"eq", eq:"lone-lone > lone-bonding > bonding-bonding", cap:"Stronger repulsion pushes the remaining bonds closer together." },
  { t:"table", cap:"The tetrahedral family shows the effect clearly", center:true,
    head:["Molecule","Lone pairs","Bond angle"], rows:[
    ["[[CH4]]","0","109.5°"],
    ["[[NH3]]","1","107°"],
    ["[[H2O]]","2","104.5°"]
  ]},
  { t:"tip", title:"Where lone pairs go in SN = 5 and 6", x:"For **trigonal bipyramidal** (SN 5), lone pairs always occupy **equatorial** positions — there is more room there (120° neighbors instead of 90°). For **octahedral** (SN 6) with two lone pairs, they go **opposite each other** at 180°, which is why the shape is square planar rather than something bent." },
  { t:"ex", label:"Full VSEPR analysis", q:"Determine the electron arrangement, molecular shape, and approximate bond angle for [[SO2]].",
    steps:[
      { do:"Draw the Lewis structure. Sulfur is central with 18 valence electrons.", math:"O=S-O with one lone pair on S" },
      { do:"Count electron groups: 2 bonded oxygens + 1 lone pair.", math:"SN = 3" },
      { do:"SN = 3 gives a trigonal planar **arrangement**.", why:"Three groups spread to 120°." },
      { do:"But one group is a lone pair, so the **shape** counts only the two oxygens.", math:"bent" },
      { do:"The lone pair repels harder, compressing the angle below 120°.", math:"\\approx 119 degrees" }
    ], ans:"trigonal planar arrangement, BENT shape, angle slightly under 120°" }
],
cards:[
  { front:"What is the core assumption of VSEPR?", back:"Electron groups around a central atom repel each other and arrange themselves as far apart as possible." },
  { front:"How do you calculate steric number?", back:"SN = (atoms bonded to the central atom) + (lone pairs on the central atom)." },
  { front:"Does a double bond count as one group or two?", back:"ONE group. Multiple bonds occupy a single region of space. CO₂ has SN = 2." },
  { front:"Electron arrangement vs molecular shape", back:"**Arrangement** counts all groups including lone pairs. **Shape** describes only where the atoms are. H₂O: tetrahedral arrangement, bent shape." },
  { front:"Shapes for SN = 4 with 0, 1, and 2 lone pairs", back:"0 lone pairs tetrahedral (109.5°) · 1 trigonal pyramidal (~107°) · 2 bent (~104.5°)." },
  { front:"Rank the three types of electron repulsion", back:"lone–lone > lone–bonding > bonding–bonding. Lone pairs take more room, so they compress the remaining bond angles." },
  { front:"Why are CH₄, NH₃, and H₂O angles 109.5, 107, and 104.5°?", back:"All have SN = 4, but each added lone pair squeezes the bonding pairs closer together." },
  { front:"Where do lone pairs sit in a trigonal bipyramid?", back:"Always equatorial — those positions have more room (120° neighbors rather than 90°)." },
  { front:"Shape for SN = 6 with 2 lone pairs", back:"Square planar. The two lone pairs go opposite each other at 180° to minimize repulsion." }
],
quiz:[
  { q:"The steric number of the carbon in [[CO2]] is", choices:["2","3","4","6"], a:0, why:"Two double bonds count as two electron groups, and there are no lone pairs on carbon. SN = 2, so the molecule is linear." },
  { q:"[[NH3]] has a **molecular shape** of", choices:["tetrahedral","trigonal planar","trigonal pyramidal","bent"], a:2, why:"SN = 4 (three bonds plus one lone pair) gives a tetrahedral arrangement, but with only three atoms attached the shape is trigonal pyramidal." },
  { q:"Which molecule has bond angles of exactly 109.5°?", choices:["H₂O","NH₃","CH₄","SO₂"], a:2, why:"Methane has four bonding pairs and no lone pairs, so nothing distorts the perfect tetrahedron." },
  { q:"A molecule with SN = 5 and two lone pairs has the shape", choices:["trigonal bipyramidal","seesaw","T-shaped","square planar"], a:2, why:"Five groups minus two lone pairs leaves three atoms, giving the T-shaped geometry (like ClF₃)." },
  { q:"Bond angles in [[H2O]] are smaller than in [[NH3]] because water has", choices:[
    "smaller atoms",
    "more lone pairs, which repel more strongly",
    "double bonds",
    "a linear shape"
  ], a:1, why:"Water's two lone pairs push the two O–H bonds closer together than ammonia's single lone pair does to its three N–H bonds." },
  { q:"[[XeF4]] has SN = 6 with two lone pairs. Its shape is", choices:["octahedral","square pyramidal","square planar","tetrahedral"], a:2, why:"The two lone pairs occupy opposite axial positions, leaving four fluorines in a flat square — square planar." }
],
problems:[
  { q:"What is the **steric number** of the central atom in [[PCl3]]?",
    answer:4, tol:0,
    hint:"Phosphorus has 5 valence electrons; three go into bonds. What is left?",
    solution:[
      { do:"Three chlorines bonded to phosphorus.", math:"3 bonded atoms" },
      { do:"Phosphorus has 5 valence electrons, 3 used in bonds, leaving 2 as a lone pair.", math:"1 lone pair" },
      { do:"Add them.", math:"SN = 3 + 1 = 4" },
      { do:"Tetrahedral arrangement, trigonal pyramidal shape.", why:"Same pattern as ammonia." }
    ] },
  { q:"What is the **steric number** of the central carbon in [[H2CO]] (formaldehyde)?",
    answer:3, tol:0,
    hint:"Carbon bonds to two H and double-bonds to O. Remember a double bond counts once.",
    solution:"Carbon is bonded to two hydrogens and one oxygen (via a double bond), with no lone pairs. The double bond counts as a single group: SN = 3 + 0 = 3. Trigonal planar, 120° angles." }
]
},

/* ---------------- 10.2 ---------------- */
{
id:"10.2", title:"Polarity of Molecules",
objectives:["Distinguish bond polarity from molecular polarity","Predict molecular polarity from shape and bond dipoles","Explain why symmetric molecules are nonpolar"],
blocks:[
  { t:"fig", v:"polarity", cap:"All three molecules contain polar bonds. Only water is a polar molecule — shape decides." },
  { t:"idea", title:"The two-condition test", x:"A molecule is polar only if **both** are true: (1) it contains **polar bonds**, and (2) those bond dipoles **do not cancel** because of the molecule's geometry. Fail either condition and the molecule is nonpolar." },
  { t:"steps", title:"Determining molecular polarity", items:[
    { do:"Draw the Lewis structure and determine the **molecular shape** with VSEPR.", why:"You cannot judge cancellation without knowing the geometry." },
    { do:"Identify the **polar bonds** using ΔEN.", why:"If every bond is nonpolar, the molecule is nonpolar and you are done." },
    { do:"Draw each bond dipole as a vector pointing toward the more electronegative atom.", why:"Vectors, not just labels." },
    { do:"Add the vectors. If they cancel to zero, the molecule is **nonpolar**. If a net vector survives, it is **polar**.", why:"Lone pairs also contribute to the net dipole." }
  ]},
  { t:"table", cap:"Symmetric shapes that cancel — memorize this list", center:true,
    head:["Shape","Condition","Example","Result"], rows:[
    ["linear","identical outer atoms","[[CO2]]","nonpolar"],
    ["trigonal planar","identical outer atoms","[[BF3]]","nonpolar"],
    ["tetrahedral","identical outer atoms","[[CCl4]]","nonpolar"],
    ["trigonal bipyramidal","identical outer atoms","[[PCl5]]","nonpolar"],
    ["octahedral","identical outer atoms","[[SF6]]","nonpolar"],
    ["square planar","identical outer atoms","[[XeF4]]","nonpolar"]
  ]},
  { t:"warn", title:"Two things break the symmetry", x:"(1) **A lone pair on the central atom** — it has no opposing partner, so it almost always creates a net dipole. Bent, trigonal pyramidal, and seesaw shapes are essentially always polar. (2) **Different outer atoms** — [[CH3Cl]] is tetrahedral but polar, because chlorine pulls much harder than the three hydrogens." },
  { t:"p", x:"Compare [[CO2]] and [[H2O]] directly. Both have two polar bonds to oxygen. In CO₂ the molecule is linear, so the two dipoles point exactly opposite and sum to zero. In water the molecule is bent, so the two dipoles have a component pointing the same direction and reinforce. That geometric difference is why water is a liquid at room temperature and CO₂ is a gas." },
  { t:"exam", x:"The classic exam trap presents a tetrahedral molecule with one substituent swapped and asks about polarity. [[CCl4]] is nonpolar (all four identical); [[CHCl3]] is polar (one H breaks the symmetry). Always check whether the outer atoms are all the same." }
],
cards:[
  { front:"What two conditions make a molecule polar?", back:"(1) It has polar bonds AND (2) those bond dipoles do not cancel given the molecular shape." },
  { front:"Which shapes cancel dipoles when outer atoms are identical?", back:"Linear, trigonal planar, tetrahedral, trigonal bipyramidal, octahedral, square planar — all symmetric." },
  { front:"Why is CO₂ nonpolar but H₂O polar?", back:"Both have polar bonds. CO₂ is linear so the dipoles point exactly opposite and cancel; H₂O is bent so they reinforce." },
  { front:"What two things break dipole cancellation?", back:"A lone pair on the central atom, or different outer atoms." },
  { front:"Is CCl₄ polar? Is CHCl₃?", back:"CCl₄ is nonpolar (symmetric tetrahedral, identical outer atoms). CHCl₃ is polar — the single H breaks the symmetry." },
  { front:"Are bent and trigonal pyramidal molecules polar?", back:"Almost always yes. The lone pair has no opposing partner, so a net dipole survives." }
],
quiz:[
  { q:"Which molecule is **polar**?", choices:["CO₂","BF₃","NH₃","CH₄"], a:2, why:"Ammonia is trigonal pyramidal with a lone pair on nitrogen. The three N–H dipoles plus the lone pair give a net dipole. The other three are symmetric and cancel." },
  { q:"[[CCl4]] is nonpolar even though C–Cl bonds are polar because", choices:[
    "chlorine is not electronegative",
    "the tetrahedral shape makes the four dipoles cancel",
    "carbon has lone pairs",
    "the bonds are ionic"
  ], a:1, why:"Four identical dipoles pointing to the corners of a tetrahedron sum to exactly zero." },
  { q:"Which is polar?", choices:["CCl₄","CH₂Cl₂","CF₄","SF₆"], a:1, why:"CH₂Cl₂ is tetrahedral but has two different types of outer atom, so the dipoles do not cancel." },
  { q:"A molecule with a **bent** shape and polar bonds is", choices:["always nonpolar","always polar","polar only if it has 3 atoms","nonpolar if symmetric"], a:1, why:"Bent geometry means the dipoles cannot point exactly opposite, so a net dipole always survives." },
  { q:"[[SO3]] is trigonal planar with three identical S=O bonds. It is", choices:["polar","nonpolar","ionic","a radical"], a:1, why:"Three identical dipoles at 120° in a plane sum to zero, exactly like BF₃." }
],
problems:[
  { q:"Is [[PCl3]] polar or nonpolar? Answer **polar** or **nonpolar**.",
    answer:["polar"], kind:"text",
    hint:"Determine the shape first. Phosphorus has a lone pair.",
    solution:"PCl₃ has SN = 4 with one lone pair, giving a trigonal pyramidal shape. The lone pair has no opposing partner, so the three P–Cl dipoles do not cancel. The molecule is polar." },
  { q:"Is [[BF3]] polar or nonpolar? Answer **polar** or **nonpolar**.",
    answer:["nonpolar","non-polar"], kind:"text",
    hint:"Boron has an incomplete octet — no lone pairs.",
    solution:"BF₃ has SN = 3 with no lone pairs, giving a trigonal planar shape with three identical B–F bonds at 120°. The dipoles cancel exactly, so the molecule is nonpolar despite having very polar bonds." }
]
},

/* ---------------- 10.3 ---------------- */
{
id:"10.3", title:"Valence Bond Theory and Hybridization",
objectives:["Describe valence bond theory","Determine hybridization from steric number","Relate hybrid orbitals to geometry"],
blocks:[
  { t:"p", x:"VSEPR predicts shapes correctly but says nothing about *why* orbitals point where they do. **Valence bond theory** fills that gap: a covalent bond forms where two atomic orbitals **overlap**, and the shared pair occupies that overlap region." },
  { t:"idea", title:"The problem hybridization solves", x:"Carbon's ground state is 2s²2p². That suggests only **two** unpaired electrons and therefore two bonds, at 90° angles. But methane has **four** identical bonds at 109.5°. Something has to reconcile the orbital picture with reality — and that something is hybridization." },
  { t:"p", x:"**Hybridization** mixes atomic orbitals on the same atom to produce a new set of equivalent **hybrid orbitals** that point in the directions VSEPR predicts. Mix one s and three p orbitals and you get four identical sp³ orbitals aimed at tetrahedral corners." },
  { t:"fig", v:"hybridization", cap:"The three hybridizations you use most. The number of hybrid orbitals always equals the number of atomic orbitals mixed." },
  { t:"table", cap:"Hybridization from steric number — this is the whole lookup", center:true,
    head:["SN","Hybridization","Orbitals mixed","Geometry"], rows:[
    ["2","**sp**","1 s + 1 p","linear, 180°"],
    ["3","**sp²**","1 s + 2 p","trigonal planar, 120°"],
    ["4","**sp³**","1 s + 3 p","tetrahedral, 109.5°"],
    ["5","**sp³d**","1 s + 3 p + 1 d","trigonal bipyramidal"],
    ["6","**sp³d²**","1 s + 3 p + 2 d","octahedral"]
  ]},
  { t:"tip", title:"The shortcut that makes this trivial", x:"**Count the steric number, read off the hybridization.** SN 2 → sp, SN 3 → sp², SN 4 → sp³, SN 5 → sp³d, SN 6 → sp³d². The superscripts always add up to the steric number: sp³ is 1 + 3 = 4. If you can do VSEPR you can already do hybridization." },
  { t:"warn", x:"Hybridization is determined by the **steric number**, which includes lone pairs. Nitrogen in [[NH3]] is **sp³**, not sp², even though it only forms three bonds — the lone pair occupies the fourth hybrid orbital. Oxygen in water is also sp³, with two of the four hybrids holding lone pairs." },
  { t:"ex", label:"Assigning hybridization", q:"Determine the hybridization of each central atom in [[CH3OH]] (methanol).",
    steps:[
      { do:"Carbon is bonded to three H and one O, with no lone pairs.", math:"SN = 4 -> sp^3" },
      { do:"Oxygen is bonded to C and H, and carries two lone pairs.", math:"SN = 2 + 2 = 4 -> sp^3" },
      { do:"Both centers are sp³ hybridized.", why:"The C–O–H angle is near 109°, not 180°, precisely because oxygen's lone pairs occupy hybrid orbitals." }
    ], ans:"both C and O are sp^3" }
],
cards:[
  { front:"What is a covalent bond in valence bond theory?", back:"The overlap of two atomic orbitals, with the shared electron pair occupying the overlap region." },
  { front:"What problem does hybridization solve?", back:"Carbon's ground state 2s²2p² predicts two bonds at 90°, but methane has four identical bonds at 109.5°. Hybrid orbitals reconcile theory with observation." },
  { front:"Hybridization for SN = 2, 3, 4, 5, 6", back:"sp · sp² · sp³ · sp³d · sp³d². The superscripts sum to the steric number." },
  { front:"Does hybridization count lone pairs?", back:"Yes — it follows the steric number. NH₃ is sp³ because the lone pair occupies a hybrid orbital." },
  { front:"How many hybrid orbitals does mixing produce?", back:"Exactly as many as the atomic orbitals you mixed. One s + three p gives four sp³ orbitals." },
  { front:"Hybridization of O in water", back:"sp³. Two bonds plus two lone pairs gives SN = 4." }
],
quiz:[
  { q:"The hybridization of carbon in [[CH4]] is", choices:["sp","sp²","sp³","sp³d"], a:2, why:"Four bonded atoms and no lone pairs gives SN = 4, which corresponds to sp³." },
  { q:"The hybridization of nitrogen in [[NH3]] is", choices:["sp","sp²","sp³","sp³d"], a:2, why:"Three bonds plus one lone pair gives SN = 4, so sp³. The lone pair occupies the fourth hybrid orbital." },
  { q:"An sp² hybridized atom has bond angles of about", choices:["90°","109.5°","120°","180°"], a:2, why:"sp² corresponds to SN = 3, a trigonal planar arrangement with 120° angles." },
  { q:"How many hybrid orbitals form when one s and two p orbitals mix?", choices:["2","3","4","6"], a:1, why:"The number of hybrid orbitals always equals the number of atomic orbitals mixed — three in, three out." },
  { q:"The hybridization of sulfur in [[SF6]] is", choices:["sp³","sp³d","sp³d²","sp²"], a:2, why:"Six bonded fluorines and no lone pairs gives SN = 6, requiring sp³d² with two d orbitals mixed in." },
  { q:"Carbon in [[CO2]] is hybridized as", choices:["sp","sp²","sp³","not hybridized"], a:0, why:"Two double bonds count as two electron groups, so SN = 2, which is sp — consistent with the 180° linear shape." }
],
problems:[
  { q:"What is the hybridization of the central atom in [[BF3]]? Type it as **sp2** for sp².",
    answer:["sp2","sp²"], kind:"text",
    hint:"Boron has three bonds and no lone pairs.",
    solution:"Three bonded fluorines and no lone pairs on boron gives SN = 3, which corresponds to sp² hybridization and a trigonal planar shape." },
  { q:"What is the hybridization of xenon in [[XeF4]]? Type it as **sp3d2**.",
    answer:["sp3d2","sp³d²"], kind:"text",
    hint:"Four bonds plus two lone pairs.",
    solution:"Xenon has four bonded fluorines and two lone pairs, giving SN = 6. That requires sp³d² hybridization, with the two lone pairs opposite each other producing a square planar shape." }
]
},

/* ---------------- 10.4 ---------------- */
{
id:"10.4", title:"Multiple Bonds: Sigma and Pi",
objectives:["Distinguish sigma from pi bonds","Count sigma and pi bonds in a molecule","Explain restricted rotation around double bonds"],
blocks:[
  { t:"fig", v:"sigmaPi", cap:"Sigma bonds overlap head-on along the axis. Pi bonds overlap side-on, above and below it." },
  { t:"table", cap:"The two bond types", center:true, head:["","Sigma (σ)","Pi (π)"], rows:[
    ["Overlap","**head-on**, along the internuclear axis","**side-on**, parallel p orbitals"],
    ["Electron density","on the axis between the nuclei","above and below the axis"],
    ["Orbitals used","hybrid orbitals","**unhybridized p** orbitals"],
    ["Strength","stronger (better overlap)","weaker"],
    ["Rotation","free rotation","**rotation locked**"]
  ]},
  { t:"idea", title:"The counting rule", x:"**The first bond between any two atoms is always sigma. Every additional bond is pi.** So a single bond is 1σ, a double bond is 1σ + 1π, and a triple bond is 1σ + 2π. This rule never has exceptions and makes counting mechanical." },
  { t:"ex", label:"Counting sigma and pi bonds", q:"How many sigma and pi bonds are in [[C2H4]] (ethene)?",
    steps:[
      { do:"Draw the structure: H₂C=CH₂.", why:"Four C–H single bonds and one C=C double bond." },
      { do:"Each C–H single bond is one sigma.", math:"4 \\sigma" },
      { do:"The C=C double bond is one sigma plus one pi.", math:"1 \\sigma + 1 \\pi" },
      { do:"Total.", math:"5 \\sigma  and  1 \\pi" }
    ], ans:"5 sigma, 1 pi" },
  { t:"h", x:"Why double bonds cannot rotate" },
  { t:"p", x:"A sigma bond is cylindrically symmetric about the axis, so the atoms can spin freely without breaking anything. A pi bond depends on **two parallel p orbitals staying aligned**. Rotating by 90° would twist them perpendicular and destroy the overlap entirely — which means breaking the pi bond." },
  { t:"idea", title:"Why this matters beyond the exam", x:"Restricted rotation is what makes **cis-trans isomerism** possible, and that is the basis of vision. The retinal molecule in your eye absorbs a photon, which supplies exactly enough energy to break a pi bond, rotate, and reform it — converting light into a nerve signal." },
  { t:"p", x:"There is also a link back to hybridization. An sp² carbon uses three hybrid orbitals for sigma bonds and keeps **one unhybridized p orbital** perpendicular to the plane — that leftover p orbital is exactly what forms the pi bond. Similarly, an sp carbon keeps two unhybridized p orbitals, allowing two pi bonds and hence a triple bond." },
  { t:"tip", title:"Hybridization predicts pi bond count", x:"sp³ has **no** leftover p orbitals → only sigma bonds. sp² has **one** leftover p → can form one pi bond (a double bond). sp has **two** leftover p → can form two pi bonds (a triple bond)." }
],
cards:[
  { front:"Sigma vs pi bond overlap", back:"**Sigma**: head-on along the internuclear axis. **Pi**: side-on between parallel p orbitals, above and below the axis." },
  { front:"The sigma/pi counting rule", back:"The first bond between two atoms is always sigma; every additional bond is pi. Single = 1σ, double = 1σ+1π, triple = 1σ+2π." },
  { front:"Which bond type is stronger and why?", back:"Sigma. Head-on overlap is far more effective than the side-on overlap of a pi bond." },
  { front:"Why can't double bonds rotate?", back:"Rotation would twist the two parallel p orbitals out of alignment, destroying the pi overlap. That means breaking the pi bond." },
  { front:"Which orbitals form pi bonds?", back:"Unhybridized p orbitals — the ones left over after hybridization." },
  { front:"How many pi bonds can sp³, sp², and sp atoms form?", back:"sp³: none (no leftover p). sp²: one (one leftover p). sp: two (two leftover p)." },
  { front:"Sigma and pi count in ethene, C₂H₄", back:"5 sigma (four C–H plus one from C=C) and 1 pi." }
],
quiz:[
  { q:"A triple bond consists of", choices:["3 sigma bonds","3 pi bonds","1 sigma and 2 pi","2 sigma and 1 pi"], a:2, why:"The first bond is always sigma; the two additional bonds are pi." },
  { q:"How many sigma bonds are in [[C2H2]] (ethyne, H–C≡C–H)?", choices:["2","3","4","5"], a:1, why:"Two C–H sigma bonds plus one sigma in the triple bond = 3 sigma. The triple bond also contributes 2 pi bonds." },
  { q:"Pi bonds are formed by", choices:["hybrid orbitals overlapping head-on","unhybridized p orbitals overlapping side-on","s orbitals overlapping","d orbitals only"], a:1, why:"Hybrid orbitals make sigma bonds; the leftover unhybridized p orbitals make pi bonds." },
  { q:"Rotation is restricted around a double bond because", choices:[
    "the sigma bond is too strong",
    "rotating would misalign the p orbitals and break the pi bond",
    "the atoms are too large",
    "double bonds are ionic"
  ], a:1, why:"Pi overlap requires the p orbitals to stay parallel. Twisting destroys it." },
  { q:"An sp² hybridized carbon has how many unhybridized p orbitals left?", choices:["0","1","2","3"], a:1, why:"Carbon has three p orbitals total; sp² uses two of them, leaving one available for a pi bond." }
],
problems:[
  { q:"How many **pi bonds** are in [[CO2]] (O=C=O)?",
    answer:2, tol:0,
    hint:"Each double bond contributes one pi bond.",
    solution:"Two C=O double bonds. Each is 1σ + 1π, so the molecule has 2 sigma and 2 pi bonds total. Carbon is sp hybridized with two leftover p orbitals, exactly enough for two pi bonds." },
  { q:"How many total **sigma bonds** are in [[C3H8]] (propane)?",
    answer:10, tol:0,
    hint:"All single bonds. Count C–C bonds and C–H bonds.",
    solution:[
      { do:"Count the C–C bonds in the three-carbon chain.", math:"2 C-C bonds" },
      { do:"Count the C–H bonds.", math:"8 C-H bonds" },
      { do:"All single bonds are sigma.", math:"2 + 8 = 10 \\sigma bonds, 0 \\pi" }
    ] }
]
},

/* ---------------- 10.5 ---------------- */
{
id:"10.5", title:"Molecular Orbital Theory",
objectives:["Describe molecular orbital theory","Construct MO diagrams for diatomic molecules","Calculate bond order","Predict magnetic behavior"],
blocks:[
  { t:"p", x:"Valence bond theory treats electrons as belonging to individual bonds. **Molecular orbital theory** takes a different view: atomic orbitals combine to form new orbitals that span the **entire molecule**, and electrons fill those." },
  { t:"idea", title:"Why MO theory earns its keep", x:"Lewis structures predict [[O2]] should have all electrons paired. But liquid oxygen is visibly **attracted to a magnet** — it is paramagnetic, so it must have unpaired electrons. Only MO theory predicts this correctly, and that success is why the theory is taught." },
  { t:"steps", title:"How atomic orbitals combine", items:[
    { do:"Two atomic orbitals always produce **two** molecular orbitals.", why:"Orbitals are conserved in the combination." },
    { do:"**Constructive** overlap gives a **bonding** MO, lower in energy than the original atomic orbitals.", why:"Electron density concentrates between the nuclei, which is stabilizing." },
    { do:"**Destructive** overlap gives an **antibonding** MO (marked with *), higher in energy.", why:"A node appears between the nuclei — destabilizing." },
    { do:"Fill the MOs using aufbau, Pauli, and Hund — exactly as for atoms.", why:"Lowest energy first, two per orbital, spread out before pairing." }
  ]},
  { t:"eq", hero:true, eq:"bond order = \\frac{1}{2}(bonding e^- - antibonding e^-)",
    cap:"A bond order of 0 means the molecule does not exist. Higher bond order means a stronger, shorter bond." },
  { t:"fig", v:"moDiagram", opts:{which:"O2"}, cap:"Oxygen's MO diagram. The two unpaired electrons in the π* orbitals are exactly what makes O₂ paramagnetic." },
  { t:"ex", label:"Bond order and magnetism for O₂", q:"Use the MO diagram to find the bond order of [[O2]] and predict its magnetic behavior.",
    steps:[
      { do:"Count valence electrons: 6 from each oxygen.", math:"12 valence e^-" },
      { do:"Fill from the bottom. Bonding orbitals (σ2s, σ2p, π2p) take 8 electrons.", math:"bonding = 8" },
      { do:"Antibonding orbitals (σ*2s, π*2p) take the remaining 4.", math:"antibonding = 4" },
      { do:"Apply the bond order formula.", math:"BO = \\frac{1}{2}(8 - 4) = 2" },
      { do:"The last two electrons enter two separate π* orbitals with parallel spins (Hund's rule).", why:"Two unpaired electrons means O₂ is PARAMAGNETIC — confirmed experimentally." }
    ], ans:"bond order 2, paramagnetic" },
  { t:"fig", v:"moDiagram", opts:{which:"N2"}, cap:"Nitrogen. Note the orbital ordering differs from oxygen, and every electron is paired — N₂ is diamagnetic." },
  { t:"warn", title:"The orbital ordering switches", x:"For [[B2]], [[C2]], and [[N2]] the **π2p orbitals lie below σ2p**. For [[O2]], [[F2]], and [[Ne2]] the **σ2p lies below π2p**. The switch happens between N and O because s–p mixing decreases as nuclear charge rises. Use the correct diagram for your molecule or your unpaired-electron count will be wrong." },
  { t:"table", cap:"Bond order predicts real properties", center:true,
    head:["Species","Bond order","Bond length (pm)","Magnetism"], rows:[
    ["[[N2]]","3","110","diamagnetic"],
    ["[[O2]]","2","121","**paramagnetic**"],
    ["[[F2]]","1","142","diamagnetic"],
    ["[[Ne2]]","0","—","does not exist"]
  ]},
  { t:"tip", x:"Notice the pattern in that table: higher bond order gives a shorter bond, exactly as Chapter 9 predicted. And a bond order of zero explains why neon is monatomic — there is no net stabilization from bonding." }
],
cards:[
  { front:"What is a molecular orbital?", back:"An orbital formed by combining atomic orbitals, spanning the entire molecule rather than one bond." },
  { front:"Bonding vs antibonding MO", back:"**Bonding**: constructive overlap, lower energy, density between nuclei. **Antibonding** (*): destructive overlap, higher energy, node between nuclei." },
  { front:"Bond order formula", back:"BO = ½(bonding electrons − antibonding electrons). Zero means the molecule does not exist." },
  { front:"Why is MO theory needed for O₂?", back:"Lewis structures predict all electrons paired, but O₂ is experimentally paramagnetic. Only MO theory predicts the two unpaired π* electrons." },
  { front:"Bond order and magnetism of O₂", back:"Bond order 2, paramagnetic (two unpaired electrons in π* orbitals)." },
  { front:"Bond order and magnetism of N₂", back:"Bond order 3, diamagnetic (all electrons paired). The triple bond is why N₂ is so inert." },
  { front:"When does the σ2p / π2p ordering switch?", back:"π2p is below σ2p for B₂, C₂, N₂. σ2p is below π2p for O₂, F₂, Ne₂. The switch happens between N and O." },
  { front:"Why does Ne₂ not exist?", back:"Its bond order is zero — bonding and antibonding electrons exactly cancel, so there is no net stabilization." }
],
quiz:[
  { q:"The bond order of [[N2]] is", choices:["1","2","3","4"], a:2, why:"Ten valence electrons: 8 bonding and 2 antibonding. BO = ½(8 − 2) = 3, matching the Lewis triple bond." },
  { q:"[[O2]] is paramagnetic because", choices:[
    "it has a bond order of 2",
    "it has two unpaired electrons in π* orbitals",
    "oxygen is electronegative",
    "it contains a double bond"
  ], a:1, why:"Paramagnetism requires unpaired electrons. Hund's rule puts one electron in each of the two π* orbitals." },
  { q:"A species with a bond order of **zero**", choices:["is very stable","does not exist as a molecule","is paramagnetic","has a triple bond"], a:1, why:"Equal bonding and antibonding electrons means no net stabilization, so the molecule falls apart." },
  { q:"An antibonding molecular orbital", choices:[
    "is lower in energy than the atomic orbitals",
    "is higher in energy and has a node between the nuclei",
    "always stays empty",
    "holds four electrons"
  ], a:1, why:"Destructive interference creates a node between the nuclei, raising the energy above the original atomic orbitals." },
  { q:"Which species has the **shortest** bond?", choices:["N₂ (BO 3)","O₂ (BO 2)","F₂ (BO 1)","all equal"], a:0, why:"Higher bond order means shorter and stronger. N₂ at 110 pm is the shortest of the three." },
  { q:"Two atomic orbitals combining produce how many molecular orbitals?", choices:["1","2","3","4"], a:1, why:"Orbitals are conserved — two in gives two out, one bonding and one antibonding." }
],
problems:[
  { q:"Calculate the **bond order** of [[F2]], which has 8 bonding and 6 antibonding valence electrons.",
    answer:1, tol:0,
    hint:"BO = ½(bonding − antibonding).",
    solution:"BO = ½(8 − 6) = 1. A single bond, consistent with the Lewis structure F–F and its relatively long 142 pm bond." },
  { q:"The [[O2^+]] ion has 11 valence electrons: 8 bonding and 3 antibonding. What is its **bond order**?",
    answer:2.5, tol:0.02,
    hint:"Bond order can be a half-integer in MO theory.",
    solution:[
      { do:"Apply the formula.", math:"BO = \\frac{1}{2}(8 - 3) = 2.5" },
      { do:"Higher than neutral O₂ (BO = 2).", why:"Removing an electron from an ANTIBONDING orbital actually strengthens the bond — O₂⁺ has a shorter bond than O₂." }
    ] }
]
},

/* ---------------- 10.6 ---------------- */
{
id:"10.6", title:"Heteronuclear Diatomic Molecules",
objectives:["Construct MO diagrams for molecules of two different elements","Relate orbital energy to electronegativity","Interpret polar bonds in MO terms"],
blocks:[
  { t:"p", x:"When two **different** atoms bond, their atomic orbitals start at different energies. The more electronegative atom holds its electrons more tightly, so its atomic orbitals sit **lower** on the diagram." },
  { t:"idea", title:"How MO theory explains bond polarity", x:"The resulting molecular orbitals are no longer symmetric blends. The **bonding MO looks more like the lower-energy (more electronegative) atom's orbital**, so the shared electron density sits closer to that atom. That asymmetry *is* bond polarity, expressed in orbital language — the same δ+/δ− picture from Chapter 9, derived rather than asserted." },
  { t:"steps", title:"Building a heteronuclear MO diagram", items:[
    { do:"Put the more electronegative atom's orbitals **lower** on its side of the diagram.", why:"Greater nuclear pull means lower orbital energy." },
    { do:"Combine orbitals of **similar energy and matching symmetry**.", why:"Orbitals far apart in energy barely interact." },
    { do:"The bonding MO lies closer in energy to the **lower** atomic orbital.", why:"It resembles that atom more, so electron density shifts toward it." },
    { do:"Fill and compute bond order as usual.", math:"BO = \\frac{1}{2}(bonding - antibonding)" }
  ]},
  { t:"table", cap:"Some familiar heteronuclear species", center:true,
    head:["Molecule","Valence e⁻","Bond order","Note"], rows:[
    ["[[CO]]","10","3","isoelectronic with N₂ — also very stable and inert"],
    ["[[NO]]","11","2.5","odd electron, paramagnetic radical"],
    ["[[HF]]","8","1","strongly polar, bonding MO dominated by fluorine"],
    ["[[CN^-]]","10","3","isoelectronic with N₂ and CO"]
  ]},
  { t:"p", x:"Notice that [[CO]], [[CN^-]], and [[N2]] all have 10 valence electrons and a bond order of 3. **Isoelectronic species have the same MO diagram** and therefore very similar bonding — which is why carbon monoxide's triple bond is one of the strongest known." },
  { t:"exam", x:"Questions here usually ask one of three things: which atom's orbitals are lower (the more electronegative one), what the bond order is (fill and apply the formula), or whether the species is paramagnetic (look for an odd electron count or unpaired electrons in degenerate orbitals). [[NO]] with 11 electrons is the classic paramagnetic example." }
],
cards:[
  { front:"In a heteronuclear MO diagram, which atom's orbitals sit lower?", back:"The more electronegative atom's — it holds electrons more tightly, lowering their energy." },
  { front:"How does MO theory explain bond polarity?", back:"The bonding MO resembles the more electronegative atom's orbital more closely, so electron density shifts toward that atom." },
  { front:"Bond order of CO and why it matters", back:"3, the same as N₂ (both have 10 valence electrons). This makes CO's bond one of the strongest known." },
  { front:"What does **isoelectronic** mean for MO diagrams?", back:"Species with the same number of valence electrons have the same MO diagram and bond order. N₂, CO, and CN⁻ all have BO = 3." },
  { front:"Why is NO paramagnetic?", back:"It has 11 valence electrons — an odd number, so one electron must be unpaired. Its bond order is 2.5." }
],
quiz:[
  { q:"In the MO diagram for [[HF]], the fluorine atomic orbitals are drawn", choices:["higher than hydrogen's","lower than hydrogen's","at the same energy","not at all"], a:1, why:"Fluorine is far more electronegative, so it holds its electrons more tightly and its orbitals lie lower in energy." },
  { q:"[[CO]] has a bond order of 3 because it is isoelectronic with", choices:["O₂","N₂","F₂","NO"], a:1, why:"Both have 10 valence electrons and therefore identical MO filling, giving bond order 3." },
  { q:"[[NO]] is paramagnetic because it has", choices:["a bond order of 3","an odd number of valence electrons","two lone pairs","only sigma bonds"], a:1, why:"With 11 valence electrons, one must remain unpaired regardless of how the orbitals are filled." },
  { q:"In a polar covalent bond described by MO theory, the bonding electrons", choices:[
    "are shared exactly equally",
    "spend more time near the more electronegative atom",
    "are completely transferred",
    "occupy antibonding orbitals"
  ], a:1, why:"The bonding MO is weighted toward the lower-energy atomic orbital, shifting density toward the more electronegative atom." }
],
problems:[
  { q:"[[CN^-]] has 10 valence electrons, with 8 bonding and 2 antibonding. Calculate its **bond order**.",
    answer:3, tol:0,
    hint:"Same formula as always.",
    solution:"BO = ½(8 − 2) = 3. Cyanide is isoelectronic with N₂ and CO, and all three share a triple bond and unusual stability." }
]
}

]});
