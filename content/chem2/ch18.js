/* Chapter 18 — Electrochemistry */
CT.chapter({
id: 18, course: 2,
title: "Electrochemistry",
blurb: "Redox reactions harnessed to move electrons through a wire. The last chapter of Chem 2, and it ties together equilibrium, thermodynamics, and stoichiometry.",
sections: [

/* ---------------- 18.1 ---------------- */
{
id:"18.1", title:"Oxidation Numbers",
objectives:["Tell what is oxidized and what is reduced","Work out oxidation numbers","Identify redox reactions"],
blocks:[
  { t:"fig", v:"oxidationNumbers", cap:"The rules, applied in order. Earlier rules win when two conflict." },
  { t:"defs", items:[
    ["Oxidation","**Loss** of electrons. The oxidation number **increases**."],
    ["Reduction","**Gain** of electrons. The oxidation number **decreases**."],
    ["Oxidizing agent","The species that **causes** oxidation by accepting electrons — so it is itself **reduced**."],
    ["Reducing agent","The species that **causes** reduction by donating electrons — so it is itself **oxidized**."]
  ]},
  { t:"tip", title:"OIL RIG and the agent trap", x:"**O**xidation **I**s **L**oss, **R**eduction **I**s **G**ain — of electrons. The trap is the agents: the **oxidizing agent gets reduced** and the **reducing agent gets oxidized**. They are named for what they do to the *other* species, not what happens to them." },
  { t:"steps", title:"The oxidation number rules, in priority order", items:[
    { do:"**Free element = 0.**", math:"Na, O_2, P_4, Fe  all zero" },
    { do:"**Monatomic ion = its charge.**", math:"Na^+ = +1,  S^{2-} = -2" },
    { do:"**Fluorine = −1** in every compound.", why:"The most electronegative element has no exceptions." },
    { do:"**Oxygen = −2**, except −1 in peroxides and +2 in [[OF2]].", why:"Fluorine outranks oxygen, hence OF₂." },
    { do:"**Hydrogen = +1** with nonmetals, **−1** in metal hydrides like [[NaH]].", why:"Metals are less electronegative than hydrogen." },
    { do:"**Sum = 0** in a neutral compound, **= charge** in a polyatomic ion.", why:"This is the equation you actually solve." }
  ]},
  { t:"ex", label:"Assigning oxidation numbers", q:"Find the oxidation number of chromium in [[Cr2O7^2-]].",
    steps:[
      { do:"Assign oxygen by the rules.", math:"O = -2 each, and there are 7" },
      { do:"Total oxygen contribution.", math:"7(-2) = -14" },
      { do:"Set the sum equal to the ion charge.", math:"2(Cr) + (-14) = -2" },
      { do:"Solve.", math:"2(Cr) = +12 \\Rightarrow Cr = +6" }
    ], ans:"Cr = +6" },
  { t:"h", x:"Recognizing a redox reaction" },
  { t:"p", x:"A reaction is redox if **any element's oxidation number changes**. Assign numbers to every element on both sides and look for a change. If nothing changes, it is not redox — most acid-base and precipitation reactions fall into that category." },
  { t:"ex", label:"Identifying the agents", q:"For [[Zn]](s) + [[Cu^2+]](aq) → [[Zn^2+]](aq) + [[Cu]](s), identify what is oxidized, reduced, and each agent.",
    steps:[
      { do:"Assign oxidation numbers on the left.", math:"Zn = 0,  Cu^{2+} = +2" },
      { do:"Assign them on the right.", math:"Zn^{2+} = +2,  Cu = 0" },
      { do:"Zinc went 0 → +2, an increase.", math:"Zn is OXIDIZED, losing 2 e^-" },
      { do:"Copper went +2 → 0, a decrease.", math:"Cu^{2+} is REDUCED, gaining 2 e^-" },
      { do:"Now assign the agents — remember they are named for what they do to the other.", math:"Zn = reducing agent,  Cu^{2+} = oxidizing agent" }
    ], ans:"Zn oxidized (reducing agent); Cu^{2+} reduced (oxidizing agent)" },
  { t:"warn", x:"Oxidation number is **not** the same as formal charge or actual charge. Oxidation number assigns **both** bonding electrons to the more electronegative atom; formal charge splits them evenly. In [[CO2]] carbon's oxidation number is +4 but its formal charge is 0. Use oxidation numbers for redox, formal charge for Lewis structures." }
],
cards:[
  { front:"Define oxidation and reduction", back:"**Oxidation**: loss of electrons, oxidation number increases. **Reduction**: gain of electrons, oxidation number decreases. OIL RIG." },
  { front:"What happens to an oxidizing agent?", back:"It is REDUCED. It causes oxidation in something else by accepting electrons." },
  { front:"What happens to a reducing agent?", back:"It is OXIDIZED. It causes reduction in something else by donating electrons." },
  { front:"Oxidation number rules: free element, monatomic ion, fluorine", back:"Free element 0 · monatomic ion equals its charge · fluorine always −1." },
  { front:"Oxidation number of oxygen and its exceptions", back:"Usually −2. Exceptions: −1 in peroxides, +2 in OF₂ (because fluorine outranks oxygen)." },
  { front:"Oxidation number of hydrogen and its exception", back:"+1 with nonmetals, −1 in metal hydrides like NaH." },
  { front:"Sum rule for oxidation numbers", back:"Sum to 0 in a neutral compound, or to the ion charge in a polyatomic ion." },
  { front:"How do you recognize a redox reaction?", back:"Assign oxidation numbers to both sides. If any element's number changes, it is redox." },
  { front:"Oxidation number vs formal charge", back:"Oxidation number gives BOTH bonding electrons to the more electronegative atom; formal charge splits them evenly. In CO₂, C is +4 by oxidation number and 0 by formal charge." }
],
quiz:[
  { q:"What is the oxidation number of sulfur in [[SO4^2-]]?", choices:["+2","+4","+6","−2"], a:2, why:"Four oxygens at −2 give −8. S + (−8) = −2, so S = +6." },
  { q:"In [[Zn]] + [[Cu^2+]] → [[Zn^2+]] + [[Cu]], the **reducing agent** is", choices:["Zn","Cu²⁺","Zn²⁺","Cu"], a:0, why:"Zinc donates electrons, causing the copper to be reduced. The reducing agent is itself oxidized." },
  { q:"An element whose oxidation number **decreases** has been", choices:["oxidized","reduced","neither","both"], a:1, why:"A decrease means electrons were gained — that is reduction." },
  { q:"The oxidation number of hydrogen in [[CaH2]] is", choices:["+1","0","−1","+2"], a:2, why:"Calcium is a metal at +2. For the neutral compound to sum to zero, each of the two hydrogens must be −1 — a metal hydride." },
  { q:"Which reaction is NOT a redox reaction?", choices:[
    "2Na + Cl₂ → 2NaCl",
    "HCl + NaOH → NaCl + H₂O",
    "Zn + 2HCl → ZnCl₂ + H₂",
    "2H₂ + O₂ → 2H₂O"
  ], a:1, why:"In the neutralization every element keeps its oxidation number. The other three all involve elements going to or from oxidation state 0." },
  { q:"The oxidation number of oxygen in [[H2O2]] is", choices:["−2","−1","0","+1"], a:1, why:"Hydrogen peroxide is a peroxide, the standard exception where oxygen is −1." }
],
problems:[
  { q:"What is the oxidation number of **nitrogen** in [[HNO3]]?",
    answer:5, tol:0,
    hint:"H is +1 and each O is −2. The compound is neutral.",
    solution:[
      { do:"Assign the known atoms.", math:"H = +1,  3 O = -6" },
      { do:"Set the sum to zero.", math:"+1 + N - 6 = 0" },
      { do:"Solve.", math:"N = +5" }
    ] },
  { q:"What is the oxidation number of **manganese** in [[MnO2]]?",
    answer:4, tol:0,
    hint:"Two oxygens at −2 each, neutral compound.",
    solution:"2(−2) = −4. For neutrality, Mn − 4 = 0, so Mn = +4." }
]
},

/* ---------------- 18.2 ---------------- */
{
id:"18.2", title:"Balancing Redox Reactions",
objectives:["Balance redox reactions by the half-reaction method","Balance in acidic solution","Balance in basic solution"],
blocks:[
  { t:"p", x:"Redox equations are often impossible to balance by inspection. The **half-reaction method** splits the reaction into its oxidation and reduction halves, balances each separately, then recombines them." },
  { t:"steps", title:"The half-reaction method in ACIDIC solution", items:[
    { do:"**Split** into oxidation and reduction half-reactions.", why:"Use oxidation numbers to see which is which." },
    { do:"Balance all elements **except O and H**.", why:"Get the main skeleton right first." },
    { do:"Balance **oxygen by adding [[H2O]]**.", why:"Water is freely available in solution." },
    { do:"Balance **hydrogen by adding [[H^+]]**.", why:"Acidic solution supplies protons." },
    { do:"Balance **charge by adding electrons** to the more positive side.", why:"Electrons go on the left for reduction, right for oxidation." },
    { do:"**Multiply** each half-reaction so the electrons cancel.", why:"Electrons lost must equal electrons gained." },
    { do:"**Add** the halves and cancel anything appearing on both sides.", why:"Then verify both mass and charge balance." }
  ]},
  { t:"ex", label:"Balancing in acid", q:"Balance [[MnO4^-]] + [[Fe^2+]] → [[Mn^2+]] + [[Fe^3+]] in acidic solution.",
    steps:[
      { do:"Split into half-reactions.", math:"MnO_4^- -> Mn^{2+}  (reduction) \\\\ Fe^{2+} -> Fe^{3+}  (oxidation)" },
      { do:"Balance O in the manganese half by adding water.", math:"MnO_4^- -> Mn^{2+} + 4H_2O" },
      { do:"Balance H by adding H⁺ to the left.", math:"8H^+ + MnO_4^- -> Mn^{2+} + 4H_2O" },
      { do:"Balance charge: left is +7, right is +2, so add 5 electrons to the left.", math:"5e^- + 8H^+ + MnO_4^- -> Mn^{2+} + 4H_2O" },
      { do:"The iron half needs 1 electron on the right.", math:"Fe^{2+} -> Fe^{3+} + e^-" },
      { do:"Multiply the iron half by 5 so electrons cancel.", math:"5Fe^{2+} -> 5Fe^{3+} + 5e^-" },
      { do:"Add and cancel the electrons.", math:"8H^+ + MnO_4^- + 5Fe^{2+} -> Mn^{2+} + 4H_2O + 5Fe^{3+}" },
      { do:"Verify: charge is +17 on each side, and all atoms balance.", why:"Always check both." }
    ], ans:"8H^+ + MnO_4^- + 5Fe^{2+} -> Mn^{2+} + 4H_2O + 5Fe^{3+}" },
  { t:"ex", label:"Balancing with an organic", q:"Balance [[Cr2O7^2-]] + [[C2H5OH]] → [[Cr3+]] + [[CO2]] in acid.",
    steps:[
      { do:"Reduction: 6 e⁻ for two Cr (+6 → +3).", math:"14H^+ + Cr_2O_7^{2-} + 6e^- -> 2Cr^{3+} + 7H_2O" },
      { do:"Oxidation: C goes −2 → +4 per C, 12 e⁻ total.", math:"C_2H_5OH + 3H_2O -> 2CO_2 + 12H^+ + 12e^-" },
      { do:"Double the reduction half, add, cancel 12e⁻, 12H⁺ and 3H₂O.", math:"2Cr_2O_7^{2-} + C_2H_5OH + 16H^+ -> 4Cr^{3+} + 2CO_2 + 11H_2O" },
      { do:"Check charge: +12 both sides. O: 15 both sides.", why:"n = 12 electrons transferred." }
    ], ans:"2Cr_2O_7^{2-} + C_2H_5OH + 16H^+ -> 4Cr^{3+} + 2CO_2 + 11H_2O" },
  { t:"h", x:"Balancing in basic solution" },
  { t:"steps", title:"The extra step for base", items:[
    { do:"**Balance completely as if the solution were acidic.**", why:"Use the full seven-step method above." },
    { do:"Count the H⁺ in your final equation. Add that many **[[OH^-]] to BOTH sides**.", why:"Adding equally to both sides keeps the equation balanced." },
    { do:"On the side with H⁺, combine them: **H⁺ + OH⁻ becomes H₂O**.", why:"That side now has water instead of protons." },
    { do:"**Cancel water** appearing on both sides.", why:"Simplify to the final form." }
  ]},
  { t:"ex", label:"Acid to base", q:"Convert 3ClO⁻ + 2MnO₂ + H₂O → 3Cl⁻ + 2MnO₄⁻ + 2H⁺ to basic solution.",
    steps:[
      { do:"Two H⁺, so add 2OH⁻ to both sides.", math:"3ClO^- + 2MnO_2 + H_2O + 2OH^- -> 3Cl^- + 2MnO_4^- + 2H^+ + 2OH^-" },
      { do:"Combine 2H⁺ + 2OH⁻ → 2H₂O on the right.", math:"... + H_2O + 2OH^- -> ... + 2H_2O" },
      { do:"Cancel one H₂O.", math:"3ClO^- + 2MnO_2 + 2OH^- -> 3Cl^- + 2MnO_4^- + H_2O" },
      { do:"Check charge: −5 both sides.", why:"O: 9 both sides." }
    ], ans:"3ClO^- + 2MnO_2 + 2OH^- -> 3Cl^- + 2MnO_4^- + H_2O" },
  { t:"tip", title:"Why this trick works", x:"You are adding the same thing to both sides, which never changes an equation's validity. The H⁺ gets converted to water, eliminating protons from a basic solution where they should not appear. This is far more reliable than trying to balance in base directly." },
  { t:"warn", x:"Two checks before you call a redox equation balanced: **atoms** must balance for every element, and **total charge** must be equal on both sides. Charge balance is the one people skip, and it catches most errors." }
],
cards:[
  { front:"The half-reaction method — first three steps", back:"1) Split into oxidation and reduction halves. 2) Balance all elements except O and H. 3) Balance O by adding H₂O." },
  { front:"The half-reaction method — remaining steps", back:"4) Balance H with H⁺. 5) Balance charge with electrons. 6) Multiply so electrons cancel. 7) Add and simplify." },
  { front:"How do you balance a redox equation in BASIC solution?", back:"Balance as if acidic, then add OH⁻ to both sides equal to the number of H⁺, combine H⁺ + OH⁻ into H₂O, and cancel excess water." },
  { front:"Where do electrons go in each half-reaction?", back:"Left side for reduction (gained), right side for oxidation (lost)." },
  { front:"What two things must you verify in a balanced redox equation?", back:"Atom balance for every element AND total charge balance on both sides." },
  { front:"Why does the basic-solution trick work?", back:"Adding the same amount of OH⁻ to both sides never changes an equation's validity, and it converts H⁺ into water." }
],
quiz:[
  { q:"In the half-reaction method for acidic solution, oxygen is balanced by adding", choices:["O₂","H⁺","H₂O","OH⁻"], a:2, why:"Water supplies oxygen. Hydrogen is then balanced afterward with H⁺." },
  { q:"In an oxidation half-reaction, electrons appear on the", choices:["left side","right side","both sides","neither side"], a:1, why:"Oxidation is loss of electrons, so they appear as a product on the right." },
  { q:"To balance in **basic** solution you first", choices:[
    "add OH⁻ immediately",
    "balance as if acidic, then convert",
    "ignore hydrogen",
    "reverse the reaction"
  ], a:1, why:"Balancing in acid first is far more reliable, then the OH⁻ trick converts it." },
  { q:"The half-reaction [[MnO4^-]] → [[Mn^2+]] in acid requires how many electrons?", choices:["2","3","5","7"], a:2, why:"Mn goes from +7 to +2, a change of 5. So 5 electrons are added to the left." },
  { q:"Balanced in base: 3ClO⁻ + 2MnO₂ + __OH⁻ → 3Cl⁻ + 2MnO₄⁻ + H₂O. The blank is", choices:["1","2","3","4"], a:1, why:"Charge: right is −5, so left −3 + x(−1) = −5, x = 2." },
  { q:"After balancing, you must verify that", choices:[
    "only atoms balance",
    "only charge balances",
    "both atoms and total charge balance",
    "the equation has no water"
  ], a:2, why:"Both are required. Charge balance is the check most often skipped." }
],
problems:[
  { q:"For the half-reaction [[Cr2O7^2-]] → 2[[Cr^3+]] in acidic solution, how many **electrons** are required?",
    answer:6, tol:0,
    hint:"Find chromium's oxidation number change and multiply by the number of Cr atoms.",
    solution:[
      { do:"Cr in dichromate is +6; in Cr³⁺ it is +3.", math:"change of 3 per Cr" },
      { do:"There are two chromium atoms.", math:"2 \\times 3 = 6 electrons" },
      { do:"The full half-reaction is 14H⁺ + Cr₂O₇²⁻ + 6e⁻ → 2Cr³⁺ + 7H₂O.", why:"Seven waters balance the seven oxygens." }
    ] },
  { q:"[[Cu]] + [[NO3^-]] → [[Cu^2+]] + [[NO]] (acid). Balanced, the coefficient of H⁺ is", answer:8, tol:0,
    hint:"3Cu + 2NO₃⁻ + 8H⁺ → 3Cu²⁺ + 2NO + 4H₂O. Cu loses 2 e⁻, N gains 3 (+5 → +2); LCM 6.",
    solution:"Oxidation: Cu → Cu²⁺ + 2e⁻ (×3). Reduction: NO₃⁻ + 4H⁺ + 3e⁻ → NO + 2H₂O (×2). Sum: 3Cu + 2NO₃⁻ + 8H⁺ → 3Cu²⁺ + 2NO + 4H₂O. Charge +6 both sides." },
  { q:"In the balanced half-reaction 8H⁺ + [[MnO4^-]] + 5e⁻ → [[Mn^2+]] + 4H₂O, how many **water molecules** are produced?",
    answer:4, tol:0,
    hint:"Count the oxygens in permanganate.",
    solution:"Permanganate has four oxygens, and each must end up in a water molecule, so 4 H₂O are produced. The 8 H⁺ then supply the hydrogen for those four waters." }
]
},

/* ---------------- 18.3 ---------------- */
{
id:"18.3", title:"Voltaic Cells",
objectives:["Describe the parts of a voltaic cell","Identify anode and cathode","Explain the salt bridge","Write cell notation"],
blocks:[
  { t:"fig", v:"voltaicCell", cap:"A zinc-copper voltaic cell. Electrons flow through the wire; ions flow through the salt bridge." },
  { t:"idea", title:"What a voltaic cell does", x:"In a beaker, zinc metal dropped into copper sulfate transfers electrons directly and just gets warm. A **voltaic (galvanic) cell** separates the two half-reactions into different containers, forcing the electrons to travel through an external **wire** to get from one to the other. That flow is an electric current you can use." },
  { t:"table", cap:"The two electrodes", center:true, head:["","Anode","Cathode"], rows:[
    ["Reaction","**oxidation**","**reduction**"],
    ["Sign (voltaic)","**negative**","**positive**"],
    ["Electron flow","electrons leave here","electrons arrive here"],
    ["Electrode mass","**decreases** (dissolves)","**increases** (plates out)"],
    ["Example","Zn → Zn²⁺ + 2e⁻","Cu²⁺ + 2e⁻ → Cu"]
  ]},
  { t:"tip", title:"Three mnemonics that cover everything", x:"**AN OX** — **AN**ode is **OX**idation. **RED CAT** — **RED**uction at the **CAT**hode. And **FAT CAT** — **F**rom **A**node **T**o **CAT**hode is the direction electrons flow. These hold for both voltaic and electrolytic cells." },
  { t:"warn", title:"The electrode signs flip between cell types", x:"In a **voltaic** cell the anode is **negative**. In an **electrolytic** cell the anode is **positive**. What never changes is that **oxidation always happens at the anode** and electrons always flow anode → cathode. Anchor on those facts, not on the signs." },
  { t:"h", x:"The salt bridge" },
  { t:"p", x:"Without a salt bridge, the anode compartment accumulates positive charge (Zn²⁺ forming) and the cathode compartment accumulates negative charge (Cu²⁺ being consumed). That charge buildup stops the reaction almost immediately." },
  { t:"steps", title:"What the salt bridge does", items:[
    { do:"Provides **anions** that migrate toward the anode.", why:"Balancing the excess positive charge there." },
    { do:"Provides **cations** that migrate toward the cathode.", why:"Balancing the excess negative charge there." },
    { do:"Maintains **electrical neutrality** in both compartments.", why:"Without it the cell dies in moments." },
    { do:"Completes the circuit without letting the solutions mix.", why:"If they mixed, electrons would transfer directly and no current would flow through the wire." }
  ]},
  { t:"h", x:"Cell notation" },
  { t:"eq", hero:true, eq:"Zn(s) | Zn^{2+}(1 M) || Cu^{2+}(1 M) | Cu(s)",
    cap:"**Anode on the left, cathode on the right.** Single bar = phase boundary, double bar = salt bridge." },
  { t:"steps", title:"Reading cell notation", items:[
    { do:"Everything left of the double bar is the **anode** compartment (oxidation).", why:"Convention, always." },
    { do:"Everything right is the **cathode** compartment (reduction).", why:"Same convention." },
    { do:"A single vertical bar marks a **phase boundary**.", math:"Zn(s) | Zn^{2+}(aq)" },
    { do:"A double bar marks the **salt bridge**.", math:"||" },
    { do:"If a half-reaction has no solid conductor, an **inert electrode** like Pt is listed.", math:"Pt | Fe^{2+}, Fe^{3+} ||" }
  ]},
  { t:"p", x:"**Inert electrodes** are needed when both members of a redox couple are dissolved. In the Fe²⁺/Fe³⁺ couple there is no metal to serve as an electrode, so platinum or graphite provides the conducting surface without participating chemically." }
],
cards:[
  { front:"What does a voltaic cell do?", back:"Separates the two halves of a spontaneous redox reaction so electrons must travel through an external wire, producing usable current." },
  { front:"Anode vs cathode — reaction type", back:"**Anode**: oxidation. **Cathode**: reduction. AN OX and RED CAT." },
  { front:"Electrode signs in a voltaic cell", back:"Anode is NEGATIVE, cathode is POSITIVE. (These flip in an electrolytic cell.)" },
  { front:"Which direction do electrons flow?", back:"Always from anode to cathode through the external wire. FAT CAT — From Anode To CAThode." },
  { front:"What happens to electrode mass?", back:"Anode mass DECREASES (metal dissolves). Cathode mass INCREASES (metal plates out)." },
  { front:"What does a salt bridge do?", back:"Supplies ions to maintain electrical neutrality in both compartments, completing the circuit without letting the solutions mix." },
  { front:"What happens without a salt bridge?", back:"Charge builds up in each compartment and the cell stops almost immediately." },
  { front:"Cell notation conventions", back:"Anode | anode ion || cathode ion | cathode. Single bar is a phase boundary, double bar is the salt bridge." },
  { front:"When do you need an inert electrode?", back:"When both members of a redox couple are dissolved, like Fe²⁺/Fe³⁺. Platinum or graphite conducts without reacting." }
],
quiz:[
  { q:"In a voltaic cell, oxidation occurs at the", choices:["cathode","anode","salt bridge","wire"], a:1, why:"AN OX — oxidation is always at the anode, in both voltaic and electrolytic cells." },
  { q:"In a voltaic cell, electrons flow", choices:[
    "from cathode to anode through the wire",
    "from anode to cathode through the wire",
    "through the salt bridge",
    "in both directions equally"
  ], a:1, why:"Electrons are produced at the anode by oxidation and consumed at the cathode by reduction." },
  { q:"The anode in a **voltaic** cell is labeled", choices:["positive","negative","neutral","either"], a:1, why:"In a voltaic cell the anode is negative. Note this reverses in an electrolytic cell." },
  { q:"The purpose of the salt bridge is to", choices:[
    "carry electrons between compartments",
    "maintain electrical neutrality by allowing ion migration",
    "hold the electrodes in place",
    "increase the voltage"
  ], a:1, why:"Ions migrate through it to offset charge buildup. Electrons travel through the wire, not the bridge." },
  { q:"In the notation Zn(s) | Zn²⁺ || Cu²⁺ | Cu(s), the cathode is", choices:["Zn(s)","Zn²⁺","Cu²⁺ | Cu(s)","the salt bridge"], a:2, why:"The cathode is always written on the right of the double bar." },
  { q:"During operation of a Zn/Cu voltaic cell, the zinc electrode", choices:[
    "gains mass",
    "loses mass",
    "stays the same",
    "becomes a cathode"
  ], a:1, why:"Zinc is oxidized to Zn²⁺ and dissolves into solution, so the electrode loses mass." }
],
problems:[
  { q:"In a voltaic cell using [[Mg]]/[[Mg^2+]] and [[Ag^+]]/[[Ag]], which metal is the **anode**? Give the symbol.",
    answer:["Mg","mg","magnesium"], kind:"text",
    hint:"The more easily oxidized metal (more negative reduction potential) is the anode.",
    solution:"Magnesium has a much more negative standard reduction potential (−2.37 V) than silver (+0.80 V), so magnesium is the one that gets oxidized. Oxidation occurs at the anode, so Mg is the anode and it dissolves as the cell runs." }
]
},

/* ---------------- 18.4 ---------------- */
{
id:"18.4", title:"Cell Potential",
objectives:["Use standard reduction potentials","Calculate standard cell potential","Predict reaction spontaneity from E°","Rank oxidizing and reducing agents"],
blocks:[
  { t:"defs", items:[
    ["Standard reduction potential (E°)","The tendency of a half-reaction to occur as a **reduction**, measured in volts against the standard hydrogen electrode at 1 M, 1 atm, 25 °C."],
    ["Standard hydrogen electrode (SHE)","The reference point, defined as exactly **0.00 V**. Every other potential is measured relative to it."]
  ]},
  { t:"eq", hero:true, eq:"E^\\circ_{cell} = E^\\circ_{cathode} - E^\\circ_{anode}",
    cap:"Both values taken from the reduction table as written. **Cathode minus anode.**" },
  { t:"warn", title:"Do not flip the sign yourself", x:"When you use **E°cathode − E°anode**, you look up both values in the reduction table exactly as printed and subtract. The subtraction already accounts for the anode running backward. Flipping the anode's sign *and* subtracting double-counts and gives the wrong answer." },
  { t:"warn", title:"E° is intensive — never multiply it", x:"If you double a half-reaction to balance electrons, you **do not** double E°. Potential is energy per charge, so it does not scale with amount. This differs from ΔH and ΔG, which are extensive and do scale. It is one of the most-tested traps in the chapter." },
  { t:"table", cap:"Reading the reduction potential table", center:true,
    head:["Position","E° value","Meaning"], rows:[
    ["**Top**","large positive","strong **oxidizing agents** — easily reduced ([[F2]], [[MnO4^-]])"],
    ["**Bottom**","large negative","strong **reducing agents** — easily oxidized ([[Li]], [[K]], [[Ca]])"]
  ]},
  { t:"idea", title:"Predicting whether a reaction happens", x:"A redox reaction is spontaneous when **E°cell is positive**. Practically: the species higher in the reduction table will be reduced, and the one lower will be oxidized. If the pairing you are given runs the other way, the reaction does not occur spontaneously." },
  { t:"ex", label:"Calculating E°cell", q:"Calculate E°cell for a Zn/Cu cell. E°(Cu²⁺/Cu) = +0.34 V, E°(Zn²⁺/Zn) = −0.76 V.",
    steps:[
      { do:"Identify which is reduced. Copper has the higher (more positive) E°, so it is the cathode.", math:"cathode: Cu^{2+} + 2e^- -> Cu,  E^\\circ = +0.34" },
      { do:"Zinc is therefore oxidized at the anode.", math:"anode: Zn -> Zn^{2+} + 2e^-,  table value E^\\circ = -0.76" },
      { do:"Apply the formula using both table values as printed.", math:"E^\\circ_{cell} = 0.34 - (-0.76)" },
      { do:"Compute.", math:"= 0.34 + 0.76 = +1.10 V" },
      { do:"Positive, so the reaction is spontaneous.", why:"This is the classic Daniell cell." }
    ], ans:"E^\\circ_{cell} = +1.10 V, spontaneous" },
  { t:"ex", label:"Choose cathode and anode", q:"Zn²⁺/Co²⁺ cell: E°(Zn²⁺/Zn) = −0.76 V, E°(Co²⁺/Co) = −0.28 V. Write the spontaneous reaction and E°cell.",
    steps:[
      { do:"Higher (less negative) E° is the cathode.", math:"cathode: Co^{2+} + 2e^- -> Co" },
      { do:"Zn is the anode.", math:"anode: Zn -> Zn^{2+} + 2e^-" },
      { do:"Overall and E°.", math:"Zn + Co^{2+} -> Zn^{2+} + Co,  E^\\circ = -0.28 - (-0.76) = +0.48 V" }
    ], ans:"E^\\circ_{cell} = +0.48 V" },
  { t:"table", cap:"Sign relationships worth memorizing together", center:true,
    head:["E°cell","ΔG°","K","Spontaneous?"], rows:[
    ["**positive**","**negative**","**> 1**","**yes**"],
    ["zero","zero","= 1","at equilibrium"],
    ["**negative**","**positive**","**< 1**","no (reverse is)"]
  ]},
  { t:"tip", title:"How to rank agents", x:"**Strongest oxidizing agent** = the species with the most **positive** E° (top of the table). Fluorine at +2.87 V is the strongest common one. **Strongest reducing agent** = the species with the most **negative** E° (bottom). Lithium at −3.04 V is the strongest. When ranking, read the table position rather than reasoning from scratch." }
],
cards:[
  { front:"What is a standard reduction potential?", back:"The tendency of a half-reaction to occur as a reduction, in volts, measured against the standard hydrogen electrode at 1 M, 1 atm, 25 °C." },
  { front:"What is the standard hydrogen electrode worth?", back:"Exactly 0.00 V by definition. All other potentials are relative to it." },
  { front:"Formula for standard cell potential", back:"E°cell = E°cathode − E°anode, using both values straight from the reduction table." },
  { front:"Do you multiply E° when you scale a half-reaction?", back:"NO. E° is intensive (energy per charge) and never scales. This differs from ΔH and ΔG, which do." },
  { front:"What does a positive E°cell mean?", back:"The reaction is spontaneous, ΔG° is negative, and K > 1." },
  { front:"Where are strong oxidizing agents on the table?", back:"At the top, with large positive E°. They are easily reduced. F₂ at +2.87 V is the strongest common one." },
  { front:"Where are strong reducing agents on the table?", back:"At the bottom, with large negative E°. They are easily oxidized. Li at −3.04 V is the strongest." },
  { front:"How do you tell which species gets reduced?", back:"The one higher in the reduction table (more positive E°) is reduced; the lower one is oxidized." },
  { front:"Sign relationships among E°, ΔG°, and K", back:"E° positive ⟷ ΔG° negative ⟷ K > 1 ⟷ spontaneous." }
],
quiz:[
  { q:"Given E°(Ag⁺/Ag) = +0.80 V and E°(Ni²⁺/Ni) = −0.25 V, the E°cell for a cell combining them is", choices:["+0.55 V","+1.05 V","−1.05 V","+0.25 V"], a:1, why:"Silver has the higher E° so it is the cathode. E°cell = 0.80 − (−0.25) = +1.05 V." },
  { q:"The cell notation Zn | Zn²⁺ || Co²⁺ | Co. Electrons flow", choices:["Co to Zn through wire","Zn to Co through wire","through the salt bridge","not at all"], a:1, why:"Zn is the anode (left); electrons go anode to cathode." },
  { q:"If you double a half-reaction to balance electrons, E°", choices:["doubles","halves","stays the same","becomes negative"], a:2, why:"E° is intensive — energy per unit charge — so it never scales with the amount of substance." },
  { q:"A cell has E°cell = −0.45 V. The reaction as written is", choices:[
    "spontaneous",
    "nonspontaneous; the reverse is spontaneous",
    "at equilibrium",
    "impossible"
  ], a:1, why:"Negative E° means positive ΔG°, so the forward direction is nonspontaneous while the reverse is favorable." },
  { q:"Which is the **strongest oxidizing agent**?", choices:["F₂ (E° = +2.87 V)","Cu²⁺ (+0.34 V)","Zn²⁺ (−0.76 V)","Li⁺ (−3.04 V)"], a:0, why:"The most positive reduction potential means the greatest tendency to be reduced, which is what an oxidizing agent does." },
  { q:"Which is the **strongest reducing agent**?", choices:["F₂","Cu","Zn","Li"], a:3, why:"Lithium's very negative reduction potential (−3.04 V) means it is the most easily oxidized, so it is the best electron donor." },
  { q:"E°cell is positive. Therefore ΔG° is", choices:["positive","negative","zero","undefined"], a:1, why:"ΔG° = −nFE°, so a positive E° gives a negative ΔG° — a spontaneous reaction." }
],
problems:[
  { q:"Calculate **E°cell** (V) for a cell with cathode E° = +1.36 V and anode E° = −0.76 V.",
    answer:2.12, unit:"V", tol:0.02,
    hint:"E°cell = E°cathode − E°anode. Watch the double negative.",
    solution:[
      { do:"Apply the formula.", math:"E^\\circ_{cell} = 1.36 - (-0.76)" },
      { do:"Compute.", math:"= 1.36 + 0.76 = +2.12 V" }
    ] },
  { q:"Given E°(Cu²⁺/Cu) = +0.34 V and E°(Fe²⁺/Fe) = −0.45 V, what is **E°cell** (V) for the spontaneous cell?",
    answer:0.79, unit:"V", tol:0.02,
    hint:"The more positive E° is the cathode.",
    solution:[
      { do:"Copper is higher, so it is the cathode; iron is the anode.", why:"That arrangement gives a positive E°cell." },
      { do:"Apply the formula.", math:"E^\\circ_{cell} = 0.34 - (-0.45) = +0.79 V" }
    ] }
]
},

/* ---------------- 18.5 ---------------- */
{
id:"18.5", title:"Cell Potential, Free Energy, and Equilibrium",
objectives:["Relate E°, ΔG°, and K","Calculate any one from the others","Apply Faraday's constant"],
blocks:[
  { t:"fig", v:"cellRelations", cap:"Three descriptions of the same underlying reality, with a bridge between each pair." },
  { t:"eq", hero:true, eq:"\\Delta G^\\circ = -nFE^\\circ_{cell}",
    vars:[["n","moles of electrons transferred in the balanced equation"],["F","96 485 C/mol — the Faraday constant"]],
    cap:"Gives ΔG° in **joules** when E° is in volts. Note 1 V·C = 1 J." },
  { t:"eq", hero:true, eq:"E^\\circ_{cell} = \\frac{RT}{nF}\\ln K = \\frac{0.0592}{n}\\log K   at 25 degC",
    cap:"The direct link between cell potential and the equilibrium constant." },
  { t:"warn", title:"Where n comes from", x:"**n is the number of moles of electrons transferred in the balanced overall equation** — not the charge on an ion, and not a coefficient you can read off directly. Balance the redox equation first and count how many electrons cancel. Getting n wrong is the most common error in these calculations." },
  { t:"ex", label:"From E° to ΔG° and K", q:"A cell has E°cell = +1.10 V with n = 2. Calculate ΔG° and K at 298 K.",
    steps:[
      { do:"Apply ΔG° = −nFE°.", math:"\\Delta G^\\circ = -(2)(96{,}485)(1.10)" },
      { do:"Compute in joules.", math:"= -212{,}267 J/mol" },
      { do:"Convert to kJ.", math:"= -212 kJ/mol" },
      { do:"Now find K using the log form.", math:"\\log K = nE^\\circ/0.0592 = (2)(1.10)/0.0592" },
      { do:"Evaluate.", math:"\\log K = 37.2" },
      { do:"Exponentiate.", math:"K = 10^{37.2} = 1.6\\times10^{37}" },
      { do:"An enormous K, matching the strongly negative ΔG°.", why:"This reaction goes essentially to completion." }
    ], ans:"\\Delta G^\\circ = -212 kJ/mol,  K = 1.6\\times10^{37}" },
  { t:"ex", label:"ΔG° and K from table values", q:"Ag is oxidized and Al³⁺ is reduced. E°(Ag⁺/Ag) = +0.80 V, E°(Al³⁺/Al) = −1.66 V. Find E°cell and ΔG°.",
    steps:[
      { do:"Al³⁺ is the cathode, Ag the anode. Balance: 3Ag + Al³⁺ → 3Ag⁺ + Al, so n = 3. Do not multiply E°.", math:"E^\\circ = -1.66 - 0.80 = -2.46 V" },
      { do:"ΔG° = −nFE°.", math:"-(3)(96{,}485)(-2.46) = +712 kJ" },
      { do:"Positive ΔG°, negative E°: nonspontaneous.", why:"K ≈ 10^(−125)." }
    ], ans:"E^\\circ = -2.46 V, \\Delta G^\\circ = +712 kJ, nonspontaneous" },
  { t:"table", cap:"The full sign correspondence — worth memorizing as one block", center:true,
    head:["E°cell","ΔG°","K","Direction"], rows:[
    ["> 0","< 0","> 1","spontaneous forward"],
    ["= 0","= 0","= 1","at equilibrium"],
    ["< 0","> 0","< 1","spontaneous in reverse"]
  ]},
  { t:"tip", title:"A useful sanity check", x:"These three quantities must always agree. If you compute a positive E° but a positive ΔG°, you made an arithmetic error — probably a dropped negative sign in ΔG° = −nFE°. Check the trio against each other before moving on." },
  { t:"p", x:"The Faraday constant deserves a moment. **F = 96 485 C/mol** is the charge carried by one mole of electrons — it is simply Avogadro's number times the elementary charge: (6.022 × 10²³)(1.602 × 10⁻¹⁹) = 96 485. It converts between the chemist's world of moles and the electrician's world of coulombs." }
],
cards:[
  { front:"Relationship between ΔG° and E°cell", back:"ΔG° = −nFE°cell, where n is moles of electrons and F = 96 485 C/mol. Result is in joules." },
  { front:"Relationship between E°cell and K at 25 °C", back:"E° = (0.0592/n) log K, or equivalently E° = (RT/nF) ln K." },
  { front:"What is n in these equations?", back:"The moles of electrons transferred in the BALANCED overall equation. Balance first, then count the electrons that cancel." },
  { front:"What is the Faraday constant and where does it come from?", back:"F = 96 485 C/mol, the charge on one mole of electrons. It equals Avogadro's number times the elementary charge." },
  { front:"The full sign correspondence", back:"E° > 0 ⟷ ΔG° < 0 ⟷ K > 1 ⟷ spontaneous. All three must agree." },
  { front:"How can you check your electrochemistry arithmetic?", back:"Verify that E°, ΔG°, and K all point the same direction. A mismatch usually means a dropped negative sign." }
],
quiz:[
  { q:"For a cell with E°cell = +0.50 V and n = 2, ΔG° is approximately", choices:["−96.5 kJ","+96.5 kJ","−48.2 kJ","+193 kJ"], a:0, why:"ΔG° = −(2)(96485)(0.50) = −96 485 J = −96.5 kJ." },
  { q:"In ΔG° = −nFE°, the value **n** represents", choices:[
    "the charge on the metal ion",
    "moles of electrons transferred in the balanced equation",
    "the number of half-reactions",
    "the cell voltage"
  ], a:1, why:"You must balance the overall redox equation and count the electrons that cancel between the halves." },
  { q:"The Faraday constant equals", choices:["8.314 J/mol·K","96 485 C/mol","6.022 × 10²³","0.0592 V"], a:1, why:"F is the charge per mole of electrons — Avogadro's number times the elementary charge." },
  { q:"If E°cell = 0, then K equals", choices:["0","1","10","infinity"], a:1, why:"E° = (0.0592/n) log K, so E° = 0 requires log K = 0, meaning K = 1." },
  { q:"A cell has a large positive E°cell. This means", choices:[
    "ΔG° is large and positive, K is small",
    "ΔG° is large and negative, K is large",
    "the reaction is at equilibrium",
    "n must be 1"
  ], a:1, why:"Positive E° gives negative ΔG° and a large K — a strongly product-favored reaction." },
  { q:"At 25 °C, the equation E° = (0.0592/n) log K is derived from", choices:[
    "the ideal gas law",
    "ΔG° = −nFE° combined with ΔG° = −RT ln K",
    "Hess's law",
    "the Arrhenius equation"
  ], a:1, why:"Setting the two expressions for ΔG° equal and solving for E° produces exactly this relationship." }
],
problems:[
  { q:"Fe is oxidized to Fe²⁺ and Zn²⁺ is reduced to Zn. E°(Fe²⁺/Fe) = −0.44 V, E°(Zn²⁺/Zn) = −0.76 V. Calculate **ΔG°** (kJ/mol).",
    answer:61.8, unit:"kJ/mol", tol:0.03,
    hint:"E°cell = cathode − anode; n = 2.",
    solution:[
      { do:"Zn²⁺ cathode, Fe anode.", math:"E^\\circ = -0.76 - (-0.44) = -0.32 V" },
      { do:"Apply the formula.", math:"\\Delta G^\\circ = -(2)(96{,}485)(-0.32) = +61.8 kJ, nonspontaneous" }
    ] },
  { q:"A redox reaction has E°cell = +0.76 V with n = 2. Calculate **ΔG°** in kJ/mol.",
    answer:-147, unit:"kJ/mol", tol:0.03,
    hint:"ΔG° = −nFE°. Convert joules to kilojoules at the end.",
    solution:[
      { do:"Apply the formula.", math:"\\Delta G^\\circ = -(2)(96{,}485)(0.76)" },
      { do:"Compute in joules.", math:"= -146{,}657 J/mol" },
      { do:"Convert.", math:"= -147 kJ/mol" }
    ] },
  { q:"Cu + 2Ag⁺ → Cu²⁺ + 2Ag, E° = 0.80 − 0.34 = +0.46 V, n = 2. Calculate **log K** at 25 °C.",
    answer:15.5, tol:0.03,
    hint:"log K = nE°/0.0592. n = 2; do not double E°.",
    solution:[
      { do:"Substitute.", math:"\\log K = (2)(0.46)/0.0592 = 15.5,  K \\approx 3\\times10^{15}" },
      { do:"Large K, forward spontaneous, products favored." }
    ] },
  { q:"A cell has E°cell = +0.30 V with n = 2 at 25 °C. Calculate **log K**.",
    answer:10.1, tol:0.03,
    hint:"log K = nE°/0.0592.",
    solution:[
      { do:"Rearrange the relationship.", math:"\\log K = nE^\\circ/0.0592" },
      { do:"Substitute.", math:"= (2)(0.30)/0.0592" },
      { do:"Compute.", math:"= 10.1,  so K \\approx 1.3\\times10^{10}" }
    ] }
]
},

/* ---------------- 18.6 ---------------- */
{
id:"18.6", title:"The Nernst Equation and Electrolysis",
objectives:["Apply the Nernst equation to non-standard conditions","Explain why batteries die","Describe electrolytic cells","Perform electrolysis stoichiometry"],
blocks:[
  { t:"p", x:"Standard potentials assume 1 M concentrations and 1 atm pressures. Real cells rarely operate there, and concentrations change as the cell runs. The **Nernst equation** handles non-standard conditions." },
  { t:"eq", hero:true, eq:"E = E^\\circ - \\frac{0.0592}{n}\\log Q    at 25 degC",
    cap:"Q is the ordinary reaction quotient, products over reactants." },
  { t:"fig", v:"nernst", cap:"Voltage falls as products accumulate. When Q reaches K, E hits zero and the battery is dead." },
  { t:"idea", title:"Why batteries die", x:"As a cell operates, reactants are consumed and products build up, so **Q increases**. From the Nernst equation, rising Q lowers E. Eventually **Q = K and E = 0** — no driving force remains, and the battery is dead. A dead battery is a redox reaction that has reached equilibrium." },
  { t:"ex", label:"Nernst calculation", q:"For a Zn/Cu cell (E° = 1.10 V, n = 2), find E when [Zn²⁺] = 1.0 M and [Cu²⁺] = 0.010 M.",
    steps:[
      { do:"Write the reaction and Q.", math:"Zn + Cu^{2+} -> Zn^{2+} + Cu,  Q = [Zn^{2+}]/[Cu^{2+}]" },
      { do:"Substitute the concentrations. Solids are omitted.", math:"Q = 1.0/0.010 = 100" },
      { do:"Apply the Nernst equation.", math:"E = 1.10 - (0.0592/2)\\log(100)" },
      { do:"Evaluate the log term.", math:"= 1.10 - (0.0296)(2) = 1.10 - 0.059" },
      { do:"Compute.", math:"= 1.04 V" },
      { do:"Lower than standard, because product exceeds reactant.", why:"Consistent with Le Châtelier — the reaction has less driving force." }
    ], ans:"E = 1.04 V" },
  { t:"ex", label:"Nernst from cell notation", q:"Zn | Zn²⁺(0.500 M) || Cu²⁺(1.500 M) | Cu at 298 K. E° = 1.10 V. Find E.",
    steps:[
      { do:"Q = [anode ion]/[cathode ion], n = 2.", math:"Q = 0.500/1.500 = 0.333" },
      { do:"Nernst.", math:"E = 1.10 - (0.0592/2)\\log(0.333) = 1.10 + 0.0141" },
      { do:"Q < 1, so E > E°: more spontaneous.", math:"E = 1.114 V" }
    ], ans:"E = 1.11 V, more spontaneous than standard" },
  { t:"h", x:"Electrolytic cells" },
  { t:"fig", v:"electrolysis", cap:"An electrolytic cell uses an external power supply to force a nonspontaneous reaction. Note that the electrode signs are reversed." },
  { t:"table", cap:"Voltaic versus electrolytic", center:true,
    head:["","Voltaic","Electrolytic"], rows:[
    ["Reaction","**spontaneous**","**nonspontaneous**, forced"],
    ["E°cell","positive","negative"],
    ["ΔG","negative","positive"],
    ["Energy","**produces** electrical energy","**consumes** electrical energy"],
    ["Anode sign","**negative**","**positive**"],
    ["Cathode sign","**positive**","**negative**"],
    ["Oxidation at","anode","anode (unchanged)"]
  ]},
  { t:"warn", x:"The **signs flip** but the **chemistry does not**. Oxidation is at the anode and reduction at the cathode in **both** cell types, and electrons always flow anode → cathode. Only the sign labels reverse, because in an electrolytic cell the power supply is pushing electrons rather than the reaction driving them." },
  { t:"h", x:"Electrolysis stoichiometry" },
  { t:"steps", title:"From current and time to mass", items:[
    { do:"**Charge from current and time.**", math:"q = I \\times t    (amperes \\times seconds = coulombs)" },
    { do:"**Moles of electrons from charge.**", math:"mol\\ e^- = q / 96{,}485" },
    { do:"**Moles of substance from the half-reaction.**", math:"divide by n, the electrons per formula unit" },
    { do:"**Mass from moles.**", math:"\\times molar mass" }
  ]},
  { t:"ex", label:"Electroplating calculation", q:"How many grams of copper plate out when 2.50 A flows for 1.00 hour through a [[Cu^2+]] solution? (Cu = 63.55 g/mol)",
    steps:[
      { do:"Convert time to seconds.", math:"1.00 h = 3600 s" },
      { do:"Find total charge.", math:"q = (2.50)(3600) = 9000 C" },
      { do:"Convert to moles of electrons.", math:"9000/96{,}485 = 0.09328 mol e^-" },
      { do:"The half-reaction is Cu²⁺ + 2e⁻ → Cu, so divide by 2.", math:"0.09328/2 = 0.04664 mol Cu" },
      { do:"Convert to grams.", math:"0.04664 \\times 63.55 = 2.96 g" }
    ], ans:"2.96 g of copper" },
  { t:"tip", title:"The chain to remember", x:"**amps × seconds → coulombs → moles of electrons → moles of substance → grams.** Four conversions, each straightforward. The only place to stumble is dividing by n, so always write out the half-reaction to see how many electrons each ion needs." },
  { t:"p", x:"This chemistry is genuinely everywhere: electroplating jewelry and car parts, refining copper to 99.99% purity, producing aluminium from bauxite, chlorine and sodium hydroxide from brine, and recharging every lithium-ion battery you own — recharging is electrolysis, forcing a spent battery's reaction backward." }
],
cards:[
  { front:"The Nernst equation at 25 °C", back:"E = E° − (0.0592/n) log Q. It corrects the standard potential for actual concentrations." },
  { front:"Why do batteries die?", back:"As the cell runs, Q increases, lowering E. When Q reaches K, E = 0 — the reaction has reached equilibrium." },
  { front:"Voltaic vs electrolytic cell", back:"**Voltaic**: spontaneous, E° positive, produces energy. **Electrolytic**: nonspontaneous, E° negative, consumes energy from an external supply." },
  { front:"How do electrode signs compare between cell types?", back:"Voltaic: anode negative, cathode positive. Electrolytic: anode positive, cathode negative. The signs flip." },
  { front:"What stays the same in both cell types?", back:"Oxidation at the anode, reduction at the cathode, and electrons flowing anode → cathode." },
  { front:"The electrolysis stoichiometry chain", back:"amps × seconds → coulombs → ÷96 485 → moles of electrons → ÷n → moles of substance → × molar mass → grams." },
  { front:"Formula for charge from current and time", back:"q = I × t, where I is in amperes and t in seconds, giving coulombs." },
  { front:"Name four industrial uses of electrolysis", back:"Electroplating, copper refining, aluminium production from bauxite, chlorine and NaOH from brine — plus recharging batteries." },
  { front:"What is a dead battery, thermodynamically?", back:"A redox reaction that has reached equilibrium: Q = K, E = 0, ΔG = 0." }
],
quiz:[
  { q:"According to the Nernst equation, as a cell operates and Q increases, E", choices:["increases","decreases","stays constant","becomes infinite"], a:1, why:"E = E° − (0.0592/n) log Q, so rising Q lowers E. This is why batteries weaken as they discharge." },
  { q:"Zn | Zn²⁺(0.500 M) || Cu²⁺(1.500 M) | Cu has E° = 1.10 V. The cell potential E is", choices:["less than 1.10 V","1.11 V","1.10 V exactly","0 V"], a:1, why:"Q = 0.333 < 1, so log Q is negative and E = 1.10 + 0.014 = 1.11 V." },
  { q:"A dead battery has", choices:["E = E°","Q = K and E = 0","Q = 0","a negative E°"], a:1, why:"The reaction has reached equilibrium, so there is no remaining driving force." },
  { q:"In an **electrolytic** cell, the anode is", choices:["negative","positive","neutral","not present"], a:1, why:"The signs reverse compared to a voltaic cell, though oxidation still occurs at the anode." },
  { q:"How many coulombs pass when 3.00 A flows for 200. s?", choices:["66.7 C","600. C","96 485 C","0.0150 C"], a:1, why:"q = It = (3.00)(200.) = 600. C." },
  { q:"How many moles of electrons are in 96 485 C of charge?", choices:["0.5 mol","1 mol","2 mol","6.022 × 10²³ mol"], a:1, why:"That is exactly the Faraday constant — the charge on one mole of electrons." },
  { q:"Recharging a lithium-ion battery is an example of", choices:[
    "a voltaic cell operating",
    "electrolysis — forcing a nonspontaneous reaction",
    "a catalytic process",
    "a precipitation reaction"
  ], a:1, why:"An external power supply drives the discharge reaction backward, which is exactly what an electrolytic cell does." }
],
problems:[
  { q:"A cell has E° = 1.20 V and n = 2. Calculate **E** (V) when Q = 1000 at 25 °C.",
    answer:1.11, unit:"V", tol:0.02,
    hint:"E = E° − (0.0592/n) log Q, and log(1000) = 3.",
    solution:[
      { do:"Evaluate the log.", math:"\\log(1000) = 3" },
      { do:"Apply the Nernst equation.", math:"E = 1.20 - (0.0592/2)(3)" },
      { do:"Compute the correction.", math:"= 1.20 - 0.0888" },
      { do:"Result.", math:"= 1.11 V" }
    ] },
  { q:"Zn | Zn²⁺(0.100 M) || Cu²⁺(1.00 M) | Cu, E° = 1.10 V, n = 2. Calculate **E** (V) at 25 °C.",
    answer:1.13, unit:"V", tol:0.02,
    hint:"Q = 0.100/1.00 = 0.100; log Q = −1.",
    solution:[
      { do:"Nernst.", math:"E = 1.10 - (0.0592/2)(-1) = 1.10 + 0.0296 = 1.13 V" }
    ] },
  { q:"How many **grams of silver** (107.87 g/mol) plate out when 1.50 A flows for 30.0 minutes through [[Ag^+]] solution? (Ag⁺ + e⁻ → Ag)",
    answer:3.02, unit:"g", tol:0.03,
    hint:"n = 1 for silver. Convert minutes to seconds first.",
    solution:[
      { do:"Convert time.", math:"30.0 min = 1800 s" },
      { do:"Find charge.", math:"q = (1.50)(1800) = 2700 C" },
      { do:"Moles of electrons.", math:"2700/96{,}485 = 0.02798 mol e^-" },
      { do:"n = 1, so moles of silver equals moles of electrons.", math:"0.02798 mol Ag" },
      { do:"Convert to grams.", math:"0.02798 \\times 107.87 = 3.02 g" }
    ] },
  { q:"How long (in **seconds**) must 2.00 A flow to deposit 5.00 g of copper (63.55 g/mol) from [[Cu^2+]]?",
    answer:7590, unit:"s", tol:0.03,
    hint:"Work backward: grams → moles → moles of electrons → coulombs → time.",
    solution:[
      { do:"Moles of copper.", math:"5.00/63.55 = 0.07868 mol" },
      { do:"Copper needs 2 electrons each.", math:"0.07868 \\times 2 = 0.15736 mol e^-" },
      { do:"Convert to charge.", math:"q = 0.15736 \\times 96{,}485 = 15{,}182 C" },
      { do:"Solve t = q/I.", math:"t = 15{,}182/2.00 = 7591 s  (about 2.1 hours)" }
    ] }
]
}

]});
