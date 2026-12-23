/* Chapter 8 — The Periodic Table: Structure and Trends */
CT.chapter({
id: 8, course: 1,
title: "The Periodic Table: Structure and Trends",
blurb: "Four trends, one explanation. Almost everything in this chapter comes back to effective nuclear charge and how many shells are in the way.",
sections: [

/* ---------------- 8.1 ---------------- */
{
id:"8.1", title:"Electronic Structure and the Periodic Table",
objectives:["Write ground-state configurations from periodic table position","Identify valence orbitals and valence electrons","Relate block structure to configuration"],
blocks:[
  { t:"p", x:"The periodic table was assembled by grouping elements that behaved alike, long before electrons were discovered. It turned out those groupings mapped exactly onto **valence electron configurations**. That coincidence is the reason the table works." },
  { t:"table", cap:"The four blocks", center:true, head:["Block","Groups","Highest-energy electrons","Character"], rows:[
    ["**s**","1–2","ns","reactive metals, lose electrons easily"],
    ["**p**","13–18","np","nonmetals and metalloids on the right"],
    ["**d**","3–12","(n−1)d","transition metals, variable charge, colored ions"],
    ["**f**","bottom two rows","(n−2)f","lanthanides and actinides"]
  ]},
  { t:"idea", title:"Why a new period starts where it does", x:"A new row begins every time an electron enters a **new principal shell** (ns¹). That is why every period starts with an alkali metal — hydrogen aside, each one is the first element with an electron in a fresh shell." },
  { t:"defs", items:[
    ["Valence electrons","Electrons in the outermost shell (highest n). These do essentially all the chemistry."],
    ["Valence orbitals","The ns and np orbitals of the outermost shell — plus (n−1)d for transition metals."],
    ["Core electrons","Everything inside the noble gas core. They shield but do not participate in bonding."]
  ]},
  { t:"tip", x:"For main-group elements the **group number gives the valence electron count** directly: group 1A has 1, group 6A has 6, group 7A has 7. This is the fastest fact in the chapter and you will use it constantly for Lewis structures in Chapter 9." },
  { t:"warn", x:"For transition metals, valence electrons include **both** the ns and (n−1)d electrons — which is why they show multiple oxidation states. Iron can lose two 4s electrons to make [[Fe^2+]] or additionally a 3d electron to make [[Fe^3+]]. Main-group elements do not have this flexibility." }
],
cards:[
  { front:"The four blocks and their groups", back:"s-block groups 1–2 · p-block groups 13–18 · d-block groups 3–12 · f-block the two bottom rows." },
  { front:"Why does a new period begin where it does?", back:"Every period starts when an electron first enters a new principal shell (ns¹) — which is why each row begins with an alkali metal." },
  { front:"What are valence electrons?", back:"Electrons in the outermost shell (highest n). They determine chemical behavior." },
  { front:"How do you find valence electrons for a main-group element?", back:"The group number gives it directly: group 6A has 6 valence electrons." },
  { front:"Why do transition metals have variable charges?", back:"Both ns and (n−1)d electrons are close in energy and available for bonding, so different numbers can be removed." }
],
quiz:[
  { q:"Which block does an element with configuration [Ar]4s²3d⁷ belong to?", choices:["s-block","p-block","d-block","f-block"], a:2, why:"The highest-energy electrons being added are in a d subshell, so it is a transition metal (cobalt)." },
  { q:"How many valence electrons does selenium (group 16) have?", choices:["4","6","10","16"], a:1, why:"For main-group elements the group number gives the valence count. Group 16 means 6, from 4s²4p⁴." },
  { q:"Every period on the periodic table begins with an element whose configuration ends in", choices:["np⁶","ns¹","(n−1)d¹","ns²"], a:1, why:"A new row starts when an electron first occupies a new principal shell, which is an ns¹ configuration." },
  { q:"Which of these is a valence orbital for bromine?", choices:["3s","3d","4p","2p"], a:2, why:"Bromine is [Ar]4s²3d¹⁰4p⁵. The outermost shell is n = 4, so 4s and 4p are the valence orbitals. The filled 3d is core-like." }
],
problems:[]
},

/* ---------------- 8.2 ---------------- */
{
id:"8.2", title:"Electron Configurations of Ions",
objectives:["Write configurations for main-group and transition metal ions","Predict common ion charges","Identify isoelectronic species"],
blocks:[
  { t:"p", x:"Ions form because atoms are chasing a **filled valence shell** — the noble gas configuration. Which way they go depends on which route is shorter." },
  { t:"fig", v:"ionFormation", cap:"Sodium loses one electron to reach neon's configuration. Chlorine gains one to reach argon's. Both end up with a full outer shell." },
  { t:"table", cap:"Predicting main-group ion charges", center:true,
    head:["Group","Valence e⁻","Easier route","Ion"], rows:[
    ["1A","1","lose 1","**+1**"],
    ["2A","2","lose 2","**+2**"],
    ["3A","3","lose 3","**+3**"],
    ["5A","5","gain 3","**−3**"],
    ["6A","6","gain 2","**−2**"],
    ["7A","7","gain 1","**−1**"],
    ["8A","8","already full","**none**"]
  ]},
  { t:"steps", title:"Writing an ion configuration", items:[
    { do:"**Anions:** add electrons to the next available orbital.", math:"O: 1s^2 2s^2 2p^4  ->  O^{2-}: 1s^2 2s^2 2p^6 = [Ne]" },
    { do:"**Main-group cations:** remove from the outermost shell.", math:"Mg: [Ne]3s^2  ->  Mg^{2+}: [Ne]" },
    { do:"**Transition metal cations:** remove **ns before (n−1)d**.", math:"Cu: [Ar]3d^{10}4s^1  ->  Cu^{2+}: [Ar]3d^9" }
  ]},
  { t:"warn", title:"Say it again: 4s fills first, empties first", x:"This is the most-missed idea in the chapter. Once 3d orbitals are occupied they drop below 4s in energy, making the 4s electrons the outermost. So they leave first. [[Fe]] is [Ar]3d⁶4s²; [[Fe^2+]] is [Ar]3d⁶, **not** [Ar]3d⁴4s²." },
  { t:"h", x:"Isoelectronic species" },
  { t:"p", x:"**Isoelectronic** species have the same number of electrons but different numbers of protons. [[N^3-]], [[O^2-]], [[F^-]], [[Ne]], [[Na^+]], [[Mg^2+]], and [[Al^3+]] all have exactly 10 electrons." },
  { t:"fig", v:"isoelectronic", cap:"Same electron count, different proton count. More protons pulling the same ten electrons means a smaller ion." },
  { t:"exam", x:"A standard question asks you to rank an isoelectronic series by size. The rule is simple: **more protons means smaller**. So the order is [[N^3-]] > [[O^2-]] > [[F^-]] > [[Ne]] > [[Na^+]] > [[Mg^2+]] > [[Al^3+]]. Rank by atomic number, largest Z gives the smallest ion." }
],
cards:[
  { front:"Why do atoms form ions?", back:"To reach a filled valence shell — the stable noble gas configuration. They take whichever route (losing or gaining) is shorter." },
  { front:"Typical charges for groups 1A through 7A", back:"1A +1 · 2A +2 · 3A +3 · 5A −3 · 6A −2 · 7A −1 · 8A none" },
  { front:"How do you write a transition metal cation configuration?", back:"Remove ns electrons first, then (n−1)d if more are needed. Fe [Ar]3d⁶4s² → Fe²⁺ [Ar]3d⁶ → Fe³⁺ [Ar]3d⁵." },
  { front:"Define **isoelectronic**", back:"Having the same number of electrons but different numbers of protons. Example: O²⁻, F⁻, Ne, Na⁺ all have 10 electrons." },
  { front:"How do you rank an isoelectronic series by size?", back:"More protons means smaller. The pull on a fixed electron count increases with Z, so radius shrinks as Z rises." },
  { front:"Configuration of Cu²⁺", back:"[Ar]3d⁹. Copper is [Ar]3d¹⁰4s¹; remove the 4s electron first, then one 3d." }
],
quiz:[
  { q:"The configuration of [[Ti^2+]] (Ti is Z = 22, [Ar]3d²4s²) is", choices:["[Ar]3d⁰4s²","[Ar]3d²","[Ar]4s²","[Ar]3d⁴"], a:1, why:"Remove the two 4s electrons first, leaving [Ar]3d²." },
  { q:"Which species is **isoelectronic** with argon?", choices:["Na⁺","Cl⁻","F⁻","Mg²⁺"], a:1, why:"Argon has 18 electrons. Cl (Z = 17) gaining one electron gives 18. The other three all have 10 electrons, matching neon." },
  { q:"In the isoelectronic series O²⁻, F⁻, Na⁺, Mg²⁺, which is **largest**?", choices:["O²⁻","F⁻","Na⁺","Mg²⁺"], a:0, why:"All have 10 electrons. O²⁻ has the fewest protons (8), so it pulls those electrons least tightly and is the largest." },
  { q:"Nitrogen forms an ion with charge", choices:["+3","+5","−3","−5"], a:2, why:"Nitrogen is group 5A with 5 valence electrons. Gaining 3 to reach 8 is shorter than losing 5, so it forms N³⁻." },
  { q:"When zinc ([Ar]3d¹⁰4s²) forms Zn²⁺, the electrons removed come from", choices:["3d","4s","4p","3p"], a:1, why:"ns electrons are removed before (n−1)d. Zn²⁺ is [Ar]3d¹⁰ — a filled d subshell, which is why zinc only forms +2." }
],
problems:[
  { q:"How many electrons are in the 3d subshell of [[Co^3+]]? (Co is Z = 27, [Ar]3d⁷4s²)",
    answer:6, tol:0,
    hint:"Remove the two 4s electrons first, then one 3d electron.",
    solution:[
      { do:"Neutral cobalt.", math:"[Ar]3d^7 4s^2" },
      { do:"Remove both 4s electrons for a +2 charge.", math:"[Ar]3d^7" },
      { do:"Remove one more, this time from 3d.", math:"[Ar]3d^6" }
    ] },
  { q:"How many electrons does [[Al^3+]] have? (Al is Z = 13)",
    answer:10, tol:0,
    hint:"Cations lose electrons equal to the positive charge.",
    solution:"13 − 3 = 10 electrons, matching neon. Al³⁺ is [Ne]." }
]
},

/* ---------------- 8.3 ---------------- */
{
id:"8.3", title:"Sizes of Atoms and Ions",
objectives:["Describe periodic trends in atomic radius","Explain the trends using Z_eff and shell count","Compare ionic to atomic radii"],
blocks:[
  { t:"fig", v:"periodicTrends", opts:{which:"radius"}, cap:"Atomic radius **decreases** left to right and **increases** down a group." },
  { t:"steps", title:"The two competing factors", items:[
    { do:"**Across a period (left to right): radius DECREASES.**", why:"Protons are added but electrons go into the SAME shell. Z_eff rises, pulling that shell in tighter." },
    { do:"**Down a group: radius INCREASES.**", why:"Each period adds an entirely new shell. That new shell is farther out, and inner electrons shield it. Shell count wins decisively over Z_eff." }
  ]},
  { t:"fig", v:"radiusChart", cap:"Real data. The sawtooth pattern resets at every alkali metal, where a new shell begins." },
  { t:"idea", title:"Which factor wins, and when", x:"Going **across**, shell count is constant, so Z_eff decides and atoms shrink. Going **down**, both factors change, but adding a whole new shell overwhelms the extra nuclear charge, so atoms grow. Whenever you are unsure about a trend, ask which factor is actually changing." },
  { t:"h", x:"Ionic radii" },
  { t:"table", cap:"How ionization changes size", center:true, head:["","Compared to the neutral atom","Why"], rows:[
    ["**Cations**","**smaller**, often dramatically","Losing electrons often removes the entire outer shell; fewer electrons also means less repulsion and a stronger pull per electron."],
    ["**Anions**","**larger**","Added electrons increase repulsion while Z stays fixed, so the cloud expands."]
  ]},
  { t:"p", x:"The size change can be striking. [[Na]] has a radius of 190 pm; [[Na^+]] is 95 pm — half the size, because the entire third shell was removed. Meanwhile [[Cl]] at 79 pm becomes [[Cl^-]] at 181 pm." },
  { t:"exam", x:"Three rankings to be ready for: (1) neutral atoms across a period — decreasing; (2) neutral atoms down a group — increasing; (3) an isoelectronic series — decreasing as Z increases. Also remember any cation is smaller than its parent atom and any anion is larger." }
],
cards:[
  { front:"Atomic radius trend across a period", back:"DECREASES left to right. Protons are added to the same shell, raising Z_eff and pulling electrons in tighter." },
  { front:"Atomic radius trend down a group", back:"INCREASES. Each period adds a new principal shell, which outweighs the added nuclear charge." },
  { front:"Which factor dominates going down a group?", back:"Shell count. Adding an entire new shell overwhelms the increased nuclear charge." },
  { front:"Are cations larger or smaller than their parent atoms?", back:"Smaller — often dramatically, because losing electrons frequently removes the whole outer shell. Na is 190 pm; Na⁺ is 95 pm." },
  { front:"Are anions larger or smaller than their parent atoms?", back:"Larger. Extra electrons increase repulsion with no increase in nuclear charge, so the cloud expands." },
  { front:"Rank an isoelectronic series by size", back:"More protons means smaller. N³⁻ > O²⁻ > F⁻ > Ne > Na⁺ > Mg²⁺ > Al³⁺." }
],
quiz:[
  { q:"Which atom has the **largest** atomic radius?", choices:["Li","Na","K","Rb"], a:3, why:"Radius increases down a group as shells are added. Rubidium is lowest in group 1A among these." },
  { q:"Which atom is **smallest**?", choices:["Na","Mg","Al","Cl"], a:3, why:"All are in period 3, so radius decreases left to right. Chlorine is farthest right and therefore smallest." },
  { q:"Atomic radius decreases across a period because", choices:[
    "electrons are removed",
    "Z_eff increases while electrons stay in the same shell",
    "a new shell is added",
    "atomic mass increases"
  ], a:1, why:"More protons pulling on the same shell contracts it. No new shell is being added within a period." },
  { q:"Which is larger, [[K]] or [[K^+]]?", choices:["K","K⁺","They are the same","Cannot be determined"], a:0, why:"K⁺ has lost its entire 4s shell, so it is much smaller. Cations are always smaller than their parent atoms." },
  { q:"Which is larger, [[S]] or [[S^2-]]?", choices:["S","S²⁻","They are the same","Cannot be determined"], a:1, why:"S²⁻ has two extra electrons but the same 16 protons, so electron–electron repulsion expands the cloud." },
  { q:"Rank by increasing size: Mg²⁺, Na⁺, F⁻", choices:["F⁻ < Na⁺ < Mg²⁺","Mg²⁺ < Na⁺ < F⁻","Na⁺ < Mg²⁺ < F⁻","Mg²⁺ < F⁻ < Na⁺"], a:1, why:"All three are isoelectronic with 10 electrons. More protons means smaller, so Mg²⁺ (12 p) < Na⁺ (11 p) < F⁻ (9 p)." }
],
problems:[]
},

/* ---------------- 8.4 ---------------- */
{
id:"8.4", title:"Ionization Energy",
objectives:["Define ionization energy","Describe and explain the periodic trends","Interpret successive ionization energies","Explain the exceptions"],
blocks:[
  { t:"defs", items:[
    ["Ionization energy (IE)","The energy required to remove one electron from a gaseous atom or ion. **Always positive** — you always have to pull against the nucleus."],
    ["First ionization energy (IE₁)","Removing the first, most loosely held electron."],
    ["Successive ionization energies","IE₂, IE₃, and so on. Each is larger than the last."]
  ]},
  { t:"eq", eq:"X(g) -> X^+(g) + e^-     \\Delta E = IE_1", cap:"Note the (g) — ionization energy is defined for isolated gaseous atoms." },
  { t:"fig", v:"periodicTrends", opts:{which:"ie"}, cap:"Ionization energy runs **opposite** to atomic radius: it increases across a period and decreases down a group." },
  { t:"idea", title:"IE is the mirror image of radius", x:"A small atom holds its electrons close and tight, so it is hard to remove one — high IE. A large atom holds its outermost electron far away and shielded, so it comes off easily — low IE. **Wherever radius is small, IE is high.** Learn one trend and you get the other free." },
  { t:"fig", v:"ieChart", cap:"Real first ionization energies. Peaks at noble gases (full shells), troughs at alkali metals (one loose electron)." },
  { t:"h", x:"The two exceptions you will be asked about" },
  { t:"fig", v:"ieExceptions", cap:"Small dips at group 3A and group 6A break the otherwise steady increase across a period." },
  { t:"table", cap:"Why the dips happen", head:["Dip","Comparison","Reason"], rows:[
    ["**Be → B**","899 → 801 kJ/mol","Boron's electron leaves a **2p** orbital, which is higher in energy and easier to remove than beryllium's filled 2s."],
    ["**N → O**","1402 → 1314 kJ/mol","Oxygen's fourth 2p electron must **pair up** in an already-occupied orbital. That electron–electron repulsion makes it easier to remove."]
  ]},
  { t:"h", x:"Successive ionization energies" },
  { t:"p", x:"Every successive ionization is harder than the last, because you are pulling a negative electron away from an increasingly positive ion. But the increase is not smooth — there is a **huge jump** at one specific point." },
  { t:"table", cap:"Magnesium's ionization energies (kJ/mol)", center:true,
    head:["IE₁","IE₂","IE₃","IE₄"], rows:[
    ["738","1451","**7733**","10 540"]
  ]},
  { t:"idea", title:"The big jump reveals the group number", x:"Magnesium's IE₃ is more than **five times** IE₂. That is because the first two electrons were valence electrons, but the third has to come out of the stable neon core. **The jump occurs right after all valence electrons are gone** — so counting the electrons removed before the jump tells you the group number." },
  { t:"exam", x:"A classic exam item gives you a table of successive IEs and asks which group the element belongs to. Find the largest jump. If it comes between IE₂ and IE₃, the element has 2 valence electrons and is in group 2A." }
],
cards:[
  { front:"Define **ionization energy**", back:"Energy required to remove an electron from a gaseous atom or ion. Always positive." },
  { front:"IE trend across a period", back:"INCREASES left to right. Higher Z_eff and smaller radius mean electrons are held more tightly." },
  { front:"IE trend down a group", back:"DECREASES. The outer electron is farther from the nucleus and better shielded." },
  { front:"How do IE and atomic radius relate?", back:"They are inverse. Small atoms hold electrons tightly (high IE); large atoms release them easily (low IE)." },
  { front:"Why does IE dip from Be to B?", back:"Boron's outermost electron is in a 2p orbital, higher in energy than beryllium's filled 2s, so it is easier to remove." },
  { front:"Why does IE dip from N to O?", back:"Oxygen's fourth 2p electron must pair in an already-occupied orbital. The repulsion in that pair makes it easier to remove." },
  { front:"What does a large jump in successive IEs indicate?", back:"You have finished removing valence electrons and started on the noble gas core. The position of the jump reveals the group number." },
  { front:"Which elements have the highest and lowest IE?", back:"Highest: noble gases, especially helium. Lowest: alkali metals, especially francium/caesium." }
],
quiz:[
  { q:"Which element has the **highest** first ionization energy?", choices:["Na","Mg","Al","Ar"], a:3, why:"IE increases across a period and argon is a noble gas with a full shell — the hardest configuration to disturb." },
  { q:"Which element has the **lowest** first ionization energy?", choices:["Li","Na","K","Cs"], a:3, why:"IE decreases down a group. Caesium's single 6s electron is far out and heavily shielded." },
  { q:"An element has IE values (kJ/mol): 578, 1817, 2745, **11 577**. Which group is it in?", choices:["1A","2A","3A","4A"], a:2, why:"The enormous jump comes at IE₄, meaning three valence electrons were removed easily. That is group 3A — these are aluminium's values." },
  { q:"Ionization energy is always positive because", choices:[
    "electrons are negative",
    "energy must be supplied to overcome the nucleus's attraction",
    "atoms want to gain electrons",
    "it is measured in the gas phase"
  ], a:1, why:"Pulling a negative electron away from a positive nucleus requires work, so the process is always endothermic." },
  { q:"Oxygen has a **lower** first ionization energy than nitrogen because", choices:[
    "oxygen has fewer protons",
    "oxygen's fourth 2p electron is paired, and repulsion makes it easier to remove",
    "oxygen is larger",
    "nitrogen is a noble gas"
  ], a:1, why:"Nitrogen's half-filled 2p³ set has no paired electrons. Oxygen's 2p⁴ forces one pair, and that repulsion lowers the removal energy." },
  { q:"IE₂ is always greater than IE₁ because", choices:[
    "the second electron is closer to the nucleus",
    "you are removing an electron from a now-positive ion",
    "the atom gets larger",
    "shielding increases"
  ], a:1, why:"After the first removal the species carries a positive charge, which attracts the remaining electrons more strongly." }
],
problems:[
  { q:"An element has successive IEs (kJ/mol) of 738, 1451, 7733, 10540. How many **valence electrons** does it have?",
    answer:2, tol:0,
    hint:"Find where the enormous jump occurs — that marks the boundary between valence and core.",
    solution:[
      { do:"Compare consecutive values.", math:"738 -> 1451 is roughly double; 1451 -> 7733 is over 5\\times" },
      { do:"The huge jump is between IE₂ and IE₃.", why:"So two electrons came off easily before hitting the core." },
      { do:"Two valence electrons means group 2A — this is magnesium.", math:"2 valence electrons" }
    ] }
]
},

/* ---------------- 8.5 ---------------- */
{
id:"8.5", title:"Electron Affinity",
objectives:["Define electron affinity","Describe its periodic trends","Distinguish electron affinity from ionization energy and electronegativity"],
blocks:[
  { t:"defs", items:[
    ["Electron affinity (EA)","The energy change when a gaseous atom **gains** an electron."]
  ]},
  { t:"eq", eq:"X(g) + e^- -> X^-(g)     \\Delta E = EA", cap:"Usually **negative**, because most atoms release energy when they pick up an electron." },
  { t:"warn", title:"The sign convention that confuses everyone", x:"A **more negative** electron affinity means the atom wants the electron **more**. Chlorine's EA is −349 kJ/mol and it is the most eager acceptor in its period. When a question asks for the *most negative* EA, it is asking which element most wants an electron. Some textbooks flip the sign convention — read the question's wording carefully." },
  { t:"fig", v:"periodicTrends", opts:{which:"ea"}, cap:"Electron affinity becomes more negative across a period and less negative down a group — the same general direction as ionization energy." },
  { t:"table", cap:"Comparing the three related properties", head:["Property","What it measures","Direction across a period"], rows:[
    ["**Ionization energy**","Energy to REMOVE an electron from a gaseous atom","increases"],
    ["**Electron affinity**","Energy change when ADDING an electron to a gaseous atom","becomes more negative"],
    ["**Electronegativity**","Tendency to attract a SHARED pair within a bond","increases"]
  ]},
  { t:"idea", title:"How to keep these three straight", x:"**IE** and **EA** are properties of an isolated atom in the gas phase — they involve a full electron transfer and are measured in kJ/mol. **Electronegativity** is a property of an atom *in a bond*, describing how it pulls on a shared pair. It is a unitless relative scale, not an energy." },
  { t:"p", x:"**Halogens** have the most negative electron affinities — adding one electron gives them a complete octet, which is a large stabilization. **Noble gases** have positive (unfavorable) electron affinities, because the added electron would have to start a whole new shell." },
  { t:"warn", x:"Group 2A elements also have near-zero or positive EA values. Their ns subshell is already full, so an incoming electron must enter a higher-energy np orbital. The same logic applies to nitrogen's half-filled 2p³ set, which makes its EA anomalously unfavorable compared to carbon's." }
],
cards:[
  { front:"Define **electron affinity**", back:"The energy change when a gaseous atom gains an electron. Usually negative because energy is released." },
  { front:"What does a MORE NEGATIVE electron affinity mean?", back:"The atom wants the electron more. Chlorine at −349 kJ/mol is a very eager acceptor." },
  { front:"EA trend across a period", back:"Becomes more negative (more favorable) left to right, as atoms get closer to a full octet." },
  { front:"Which group has the most negative EA and why?", back:"The halogens. Gaining one electron completes their octet, a large stabilization." },
  { front:"Why do noble gases have positive electron affinities?", back:"Their shells are already full, so an added electron would have to begin a new, higher-energy shell." },
  { front:"IE vs EA vs electronegativity", back:"**IE**: energy to remove an electron (gas phase). **EA**: energy change on gaining one (gas phase). **Electronegativity**: pull on a SHARED pair within a bond — unitless, not an energy." },
  { front:"Why is group 2A's electron affinity unfavorable?", back:"The ns subshell is already full, so the incoming electron must enter a higher-energy np orbital." }
],
quiz:[
  { q:"Which element has the **most negative** electron affinity?", choices:["Na","Mg","Si","Cl"], a:3, why:"Chlorine needs just one electron for a full octet, so it releases a large amount of energy on gaining one." },
  { q:"A more negative electron affinity means the atom", choices:[
    "resists gaining an electron",
    "releases more energy when gaining an electron",
    "loses electrons easily",
    "has a larger radius"
  ], a:1, why:"More negative means more energy released, which means the process is more favorable." },
  { q:"Noble gases have positive (unfavorable) electron affinities because", choices:[
    "they have no protons",
    "an added electron would have to enter a new higher-energy shell",
    "they are too small",
    "they already have negative charge"
  ], a:1, why:"Their valence shell is complete, so there is no low-energy vacancy for another electron." },
  { q:"Electronegativity differs from electron affinity in that electronegativity", choices:[
    "is measured in kJ/mol",
    "describes an atom's pull on a shared pair within a bond",
    "applies only to metals",
    "is always negative"
  ], a:1, why:"Electronegativity is a unitless relative scale for atoms in bonds. EA is an actual energy for isolated gaseous atoms." },
  { q:"Which property increases across a period AND is a property of isolated gaseous atoms?", choices:["atomic radius","ionization energy","electronegativity","metallic character"], a:1, why:"IE increases across a period and is defined for gaseous atoms. Electronegativity also increases but describes atoms within bonds." }
],
problems:[]
},

/* ---------------- 8.6 ---------------- */
{
id:"8.6", title:"Trends in the Chemistry of the Elements",
objectives:["Relate periodic trends to metallic and nonmetallic character","Describe acid-base behavior of oxides","Summarize group chemistry"],
blocks:[
  { t:"h", x:"Metallic character" },
  { t:"p", x:"**Metallic character** means the tendency to lose electrons. It **decreases** across a period and **increases** down a group — exactly the opposite of ionization energy, which makes sense: metals are the elements that give up electrons easily." },
  { t:"table", cap:"Summary of all the trends together", center:true,
    head:["Property","← Across a period →","↓ Down a group ↓"], rows:[
    ["Atomic radius","decreases","increases"],
    ["Ionization energy","increases","decreases"],
    ["Electron affinity","more negative","less negative"],
    ["Electronegativity","increases","decreases"],
    ["Metallic character","**decreases**","**increases**"],
    ["Z_eff","increases","roughly constant"]
  ]},
  { t:"tip", title:"One picture for all five trends", x:"Draw an arrow pointing toward **fluorine** (upper right). Radius, metallic character, and everything metal-flavored **decrease** along that arrow. Ionization energy, electronegativity, and nonmetallic character **increase** along it. Francium (lower left) is the opposite corner. Two corners, five trends." },

  { t:"h", x:"Acid–base character of oxides" },
  { t:"p", x:"An element's oxide reveals its character. This is a favorite exam connection because it links periodic position to actual reactions." },
  { t:"table", cap:"Oxides across period 3", head:["Oxide","Element type","Behavior in water"], rows:[
    ["[[Na2O]], [[MgO]]","metal","**Basic** — forms hydroxides: [[Na2O]] + [[H2O]] → 2[[NaOH]]"],
    ["[[Al2O3]]","metalloid-ish","**Amphoteric** — reacts with both acids and bases"],
    ["[[SO3]], [[P4O10]], [[Cl2O7]]","nonmetal","**Acidic** — forms oxyacids: [[SO3]] + [[H2O]] → [[H2SO4]]"]
  ]},
  { t:"idea", x:"The pattern: **metal oxides are basic, nonmetal oxides are acidic**, and the ones near the staircase are amphoteric. So oxide acidity increases left to right across a period, tracking the shift from metal to nonmetal." },

  { t:"h", x:"Group chemistry in brief" },
  { t:"defs", items:[
    ["Alkali metals (1A)","Softest, most reactive metals. React violently with water: 2[[Na]] + 2[[H2O]] → 2[[NaOH]] + [[H2]]. Reactivity **increases** down the group as IE falls."],
    ["Alkaline earth metals (2A)","Reactive but less so. Form +2 ions. Also more reactive going down."],
    ["Halogens (7A)","Most reactive nonmetals, exist as diatomic molecules, form −1 ions. Reactivity **decreases** down the group as EA becomes less favorable."],
    ["Noble gases (8A)","Full valence shells, essentially unreactive, monatomic. The heavier ones (Xe, Kr) do form a few compounds with fluorine."]
  ]},
  { t:"warn", x:"Note the opposite directions: **metal reactivity increases down a group** (easier to lose electrons), while **nonmetal reactivity decreases down a group** (harder to gain them). Both follow from the same underlying trend in how tightly the outer shell is held." }
],
cards:[
  { front:"Metallic character trend", back:"DECREASES across a period, INCREASES down a group. It is the inverse of ionization energy." },
  { front:"Name the five trends that all point toward fluorine", back:"Ionization energy ↑, electronegativity ↑, electron affinity more negative, nonmetallic character ↑, atomic radius ↓." },
  { front:"Are metal oxides acidic or basic?", back:"Basic. Na₂O + H₂O → 2NaOH." },
  { front:"Are nonmetal oxides acidic or basic?", back:"Acidic. SO₃ + H₂O → H₂SO₄." },
  { front:"What does **amphoteric** mean?", back:"Reacts with both acids and bases. Al₂O₃ is the classic example, sitting near the metal/nonmetal boundary." },
  { front:"How does alkali metal reactivity change down the group?", back:"INCREASES. Ionization energy falls, so the outer electron is lost more easily." },
  { front:"How does halogen reactivity change down the group?", back:"DECREASES. Electron affinity becomes less favorable as the added electron sits farther from the nucleus." },
  { front:"Why do metals and nonmetals show opposite reactivity trends down a group?", back:"Both stem from the outer shell being held less tightly. That helps metals (which lose electrons) and hurts nonmetals (which gain them)." }
],
quiz:[
  { q:"Which element has the greatest **metallic character**?", choices:["Be","Mg","Ca","Ba"], a:3, why:"Metallic character increases down a group. Barium is lowest in group 2A among these and loses electrons most readily." },
  { q:"[[SO3]] dissolved in water produces a solution that is", choices:["basic","acidic","neutral","amphoteric"], a:1, why:"Sulfur is a nonmetal, so its oxide is acidic: SO₃ + H₂O → H₂SO₄." },
  { q:"Which oxide is **amphoteric**?", choices:["Na₂O","MgO","Al₂O₃","Cl₂O₇"], a:2, why:"Aluminium sits near the metal/nonmetal boundary, so Al₂O₃ reacts with both acids and bases." },
  { q:"Reactivity of the halogens down the group", choices:["increases","decreases","stays constant","peaks at bromine"], a:1, why:"Fluorine is the most reactive halogen. Going down, the added electron enters a shell farther from the nucleus, so electron affinity becomes less favorable." },
  { q:"Moving from left to right across period 3, the oxides change from", choices:["acidic to basic","basic to acidic","neutral to basic","acidic to neutral"], a:1, why:"The elements shift from metals (basic oxides) through metalloids (amphoteric) to nonmetals (acidic oxides)." },
  { q:"Which correctly pairs a trend with its direction across a period?", choices:[
    "atomic radius increases",
    "ionization energy decreases",
    "electronegativity increases",
    "metallic character increases"
  ], a:2, why:"Electronegativity increases toward fluorine. Radius, IE, and metallic character all go the other way from what the wrong options claim." }
],
problems:[]
}

]});
