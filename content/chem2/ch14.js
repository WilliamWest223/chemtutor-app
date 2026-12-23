/* Chapter 14 — Fundamental Equilibrium Concepts */
CT.chapter({
id: 14, course: 2,
title: "Chemical Equilibrium",
blurb: "The chapter everything else in Chem 2 is built on. Acids, bases, buffers, solubility, and electrochemistry are all equilibrium problems wearing different hats.",
sections: [

/* ---------------- 14.1 ---------------- */
{
id:"14.1", title:"The Equilibrium Constant",
objectives:["Describe dynamic equilibrium","Write equilibrium constant expressions","Interpret the magnitude of K","Relate Kc and Kp"],
blocks:[
  { t:"idea", title:"Equilibrium is dynamic, not static", x:"At equilibrium the forward and reverse reactions are **both still running**, at equal rates. Concentrations stop changing, but nothing has stopped happening. If you could label individual molecules you would see them converting in both directions continuously." },
  { t:"fig", v:"equilibriumApproach", cap:"Concentrations change, then level off. Once they are constant the system is at equilibrium — but both reactions continue." },
  { t:"eq", hero:true, eq:"aA + bB \\rightleftharpoons cC + dD",
    cap:"For this general reaction:" },
  { t:"eq", hero:true, eq:"K_c = \\frac{[C]^c[D]^d}{[A]^a[B]^b}",
    cap:"**Products over reactants**, each raised to its coefficient. This time the coefficients DO become exponents." },
  { t:"warn", title:"A useful contrast with Chapter 13", x:"In **rate laws** the exponents must be found experimentally. In **equilibrium expressions** the exponents are always the stoichiometric coefficients. Equilibrium is a thermodynamic state property, so only the overall equation matters — not the mechanism." },
  { t:"steps", title:"Writing any K expression", items:[
    { do:"**Products on top, reactants on the bottom.**", why:"Mnemonic: products are the 'prize', so they go up top." },
    { do:"**Raise each concentration to its coefficient.**", math:"2NH_3 gives [NH_3]^2" },
    { do:"**Omit pure solids and pure liquids.**", why:"Their concentration is a fixed property of the substance and does not change." },
    { do:"**Include all gases and all aqueous species.**", why:"These are the ones whose concentrations actually vary." }
  ]},
  { t:"warn", x:"Omitting solids and liquids is not a simplification — it is correct. The concentration of a pure solid is its density divided by molar mass, a constant. Adding more solid [[CaCO3]] to a container does not change the equilibrium at all, which surprises people until they see why." },
  { t:"fig", v:"kMagnitude", cap:"What the size of K tells you — and what it does not." },
  { t:"table", cap:"Reading the magnitude of K", center:true, head:["K value","Meaning"], rows:[
    ["K ≫ 1 (say > 10³)","**products favored** — reaction goes nearly to completion"],
    ["K ≈ 1","significant amounts of both at equilibrium"],
    ["K ≪ 1 (say < 10⁻³)","**reactants favored** — barely proceeds"]
  ]},
  { t:"warn", title:"K says nothing about speed", x:"A reaction with K = 10²⁰ may take a million years. K is **thermodynamics** (how far); rate is **kinetics** (how fast). They are completely independent. Diamond turning into graphite has a favorable K and an unmeasurably slow rate." },

  { t:"h", x:"Kp and the relationship to Kc" },
  { t:"p", x:"For gas-phase reactions you can write K in terms of **partial pressures** instead of concentrations. Call it **Kp**." },
  { t:"eq", hero:true, eq:"K_p = K_c (RT)^{\\Delta n}",
    vars:[["\\Delta n","(moles of gas products) − (moles of gas reactants)"],["R","0.08206 L·atm/mol·K"]],
    cap:"If Δn = 0 the gas moles are balanced and **Kp = Kc**." },
  { t:"ex", label:"Writing K and converting", q:"For [[N2]](g) + 3[[H2]](g) ⇌ 2[[NH3]](g) at 500 K, Kc = 0.0611. Write Kc and find Kp.",
    steps:[
      { do:"Write the expression: products over reactants, coefficients as exponents.", math:"K_c = \\frac{[NH_3]^2}{[N_2][H_2]^3}" },
      { do:"Compute Δn from the gas coefficients.", math:"\\Delta n = 2 - (1+3) = -2" },
      { do:"Apply the conversion.", math:"K_p = K_c(RT)^{\\Delta n} = 0.0611 \\times ((0.08206)(500))^{-2}" },
      { do:"Evaluate the RT term.", math:"(41.03)^{-2} = 5.94\\times10^{-4}" },
      { do:"Multiply.", math:"K_p = 3.63\\times10^{-5}" }
    ], ans:"K_c = [NH_3]^2/([N_2][H_2]^3),  K_p = 3.63 \\times 10^{-5}" },
  { t:"h", x:"Manipulating K" },
  { t:"table", cap:"What happens to K when you change the equation", center:true,
    head:["Operation","Effect on K"], rows:[
    ["**Reverse** the reaction","K becomes **1/K**"],
    ["**Multiply** coefficients by n","K becomes **Kⁿ**"],
    ["**Add** two reactions","K values **multiply**: K₁ × K₂"]
  ]},
  { t:"tip", x:"Compare with Hess's law in Chapter 5: there you added and negated ΔH values; here you multiply and invert K values. The reason is that ΔG relates to ln K, so adding logarithms corresponds to multiplying the constants. You will make this precise in Chapter 17." }
],
cards:[
  { front:"What does dynamic equilibrium mean?", back:"Forward and reverse reactions continue at equal rates. Concentrations are constant, but nothing has stopped." },
  { front:"General form of Kc", back:"Kc = [products]^coefficients / [reactants]^coefficients. Products on top." },
  { front:"What is omitted from a K expression?", back:"Pure solids and pure liquids. Their concentrations are fixed constants and cannot change." },
  { front:"Do equilibrium exponents come from the equation or experiment?", back:"From the balanced EQUATION — unlike rate law exponents, which are experimental." },
  { front:"What does a large K mean? A small K?", back:"K ≫ 1: products favored, nearly complete. K ≪ 1: reactants favored, barely proceeds." },
  { front:"Does K tell you how fast a reaction goes?", back:"No. K is thermodynamics (how far); rate is kinetics (how fast). They are independent." },
  { front:"Relationship between Kp and Kc", back:"Kp = Kc(RT)^Δn, where Δn = moles of gas product − moles of gas reactant. If Δn = 0, Kp = Kc." },
  { front:"What happens to K if you reverse a reaction?", back:"K becomes 1/K." },
  { front:"What happens to K if you multiply coefficients by n?", back:"K becomes Kⁿ." },
  { front:"What happens to K if you add two reactions?", back:"The K values multiply: K_overall = K₁ × K₂." }
],
quiz:[
  { q:"For [[CaCO3]](s) ⇌ [[CaO]](s) + [[CO2]](g), the equilibrium expression is", choices:["K = [CaO][CO₂]/[CaCO₃]","K = [CO₂]","K = [CaCO₃]/[CaO][CO₂]","K = 1/[CO₂]"], a:1, why:"Both solids are omitted, leaving only the gas. K = [CO₂] — which is why adding more limestone changes nothing." },
  { q:"A reaction has K = 1.0 × 10⁻⁸. At equilibrium", choices:[
    "products are strongly favored",
    "reactants are strongly favored",
    "both are present in equal amounts",
    "the reaction is very fast"
  ], a:1, why:"K far below 1 means the denominator dominates — very little product forms." },
  { q:"If a reaction has K = 25, the **reverse** reaction has K equal to", choices:["25","−25","0.040","625"], a:2, why:"Reversing inverts K: 1/25 = 0.040." },
  { q:"For [[N2]](g) + 3[[H2]](g) ⇌ 2[[NH3]](g), Δn equals", choices:["+2","−2","0","+4"], a:1, why:"Gas moles: 2 product − 4 reactant = −2." },
  { q:"Kp equals Kc when", choices:["temperature is 273 K","Δn = 0","the reaction is exothermic","K = 1"], a:1, why:"Kp = Kc(RT)^Δn, and anything to the zero power is 1." },
  { q:"At equilibrium", choices:[
    "the forward reaction stops",
    "forward and reverse rates are equal",
    "reactant and product concentrations are equal",
    "K = 1"
  ], a:1, why:"Equal rates, not equal concentrations. The concentrations are constant at whatever values satisfy K." }
],
problems:[
  { q:"For 2[[SO2]](g) + [[O2]](g) ⇌ 2[[SO3]](g), what is **Δn**?",
    answer:-1, tol:0,
    hint:"Gas moles of products minus gas moles of reactants.",
    solution:"Δn = 2 − (2 + 1) = −1." },
  { q:"A reaction has K = 4.0. What is K for the reaction written with all coefficients **doubled**?",
    answer:16, tol:0,
    hint:"Multiplying coefficients by n raises K to the nth power.",
    solution:"Doubling the coefficients means n = 2, so K becomes 4.0² = 16." }
]
},

/* ---------------- 14.2 ---------------- */
{
id:"14.2", title:"The Reaction Quotient",
objectives:["Write and calculate Q","Compare Q to K to predict the direction of shift","Distinguish Q from K"],
blocks:[
  { t:"p", x:"**Q**, the reaction quotient, has exactly the same formula as K — but you plug in the concentrations **at any moment**, not just at equilibrium. Comparing Q to K tells you which way the reaction must move." },
  { t:"fig", v:"qvsk", cap:"Three cases. The system always shifts so that Q moves toward K." },
  { t:"table", cap:"Reading Q versus K", center:true, head:["Comparison","Meaning","Shift"], rows:[
    ["**Q < K**","too few products relative to equilibrium","**forward** (right), making more product"],
    ["**Q = K**","at equilibrium","**no shift**"],
    ["**Q > K**","too many products","**reverse** (left), making more reactant"]
  ]},
  { t:"idea", title:"How to remember the direction", x:"The system always moves so that **Q chases K**. If Q is too small, the numerator (products) must grow — shift right. If Q is too big, the numerator must shrink — shift left. You never have to memorize a direction; just ask which way makes Q approach K." },
  { t:"ex", label:"Predicting the shift", q:"For [[H2]](g) + [[I2]](g) ⇌ 2[[HI]](g), K = 50.0. A vessel contains [H₂] = 0.20 M, [I₂] = 0.20 M, [HI] = 0.10 M. Which direction does the reaction go?",
    steps:[
      { do:"Write Q using the same form as K.", math:"Q = \\frac{[HI]^2}{[H_2][I_2]}" },
      { do:"Substitute the current concentrations.", math:"Q = \\frac{(0.10)^2}{(0.20)(0.20)} = \\frac{0.010}{0.040}" },
      { do:"Compute.", math:"Q = 0.25" },
      { do:"Compare with K = 50.0.", math:"Q < K" },
      { do:"Q is too small, so products must increase — the reaction shifts **forward**.", why:"[HI] rises while [H₂] and [I₂] fall until Q reaches 50.0." }
    ], ans:"Q = 0.25 < K, so the reaction shifts to the RIGHT" },
  { t:"warn", x:"Q and K use identical expressions, so it is easy to confuse them. **K is one specific value** for a reaction at a given temperature. **Q is whatever you happen to have right now** and changes continuously until it equals K. If a problem gives you concentrations and asks whether the system is at equilibrium, it is asking you to compute Q." },
  { t:"tip", title:"Q also predicts precipitation", x:"The same logic drives solubility in section 14.6. There Q is called the **ion product**, and comparing it to Ksp tells you whether a precipitate forms: Q > Ksp means too much dissolved, so solid crashes out." }
],
cards:[
  { front:"What is the reaction quotient Q?", back:"The same expression as K, evaluated with concentrations at any moment rather than at equilibrium." },
  { front:"Q < K means what?", back:"Too few products. The reaction shifts FORWARD (right) to make more product." },
  { front:"Q > K means what?", back:"Too many products. The reaction shifts REVERSE (left) to make more reactant." },
  { front:"Q = K means what?", back:"The system is already at equilibrium — no net shift." },
  { front:"Easy way to remember the shift direction", back:"The system moves so that Q chases K. If Q is too small the numerator must grow; if too big it must shrink." },
  { front:"How do Q and K differ?", back:"K is one fixed value at a given temperature. Q is the current value and changes until it equals K." }
],
quiz:[
  { q:"If Q < K, the reaction will", choices:["shift left","shift right","stay at equilibrium","stop"], a:1, why:"Too few products, so the forward reaction proceeds to raise Q toward K." },
  { q:"A system has Q = 150 and K = 12. The reaction will", choices:[
    "proceed forward",
    "proceed in reverse",
    "already be at equilibrium",
    "have no defined direction"
  ], a:1, why:"Q exceeds K, so there is too much product. The reverse reaction runs to lower Q." },
  { q:"Q and K differ in that", choices:[
    "Q includes solids",
    "Q uses concentrations at any moment; K uses equilibrium concentrations",
    "Q has different exponents",
    "Q is always larger"
  ], a:1, why:"The expressions are identical — only the concentrations you substitute differ." },
  { q:"When Q = K, the system", choices:["shifts right","shifts left","is at equilibrium","has stopped reacting"], a:2, why:"No net shift occurs, though both reactions continue at equal rates." },
  { q:"To determine whether a mixture is at equilibrium, you should", choices:[
    "measure the temperature",
    "calculate Q and compare it to K",
    "add a catalyst",
    "check the pressure"
  ], a:1, why:"Q versus K is exactly the test for whether a system is at equilibrium and, if not, which way it will move." }
],
problems:[
  { q:"For A ⇌ B with K = 8.0, a mixture has [A] = 0.50 M and [B] = 2.0 M. Calculate **Q**.",
    answer:4.0, tol:0.02,
    hint:"Q = [B]/[A].",
    solution:[
      { do:"Write and evaluate Q.", math:"Q = [B]/[A] = 2.0/0.50 = 4.0" },
      { do:"Compare to K = 8.0.", why:"Q < K, so the reaction shifts right, making more B." }
    ] }
]
},

/* ---------------- 14.3 ---------------- */
{
id:"14.3", title:"Le Châtelier's Principle",
objectives:["State Le Châtelier's principle","Predict the effect of concentration, pressure, and temperature changes","Explain why only temperature changes K"],
blocks:[
  { t:"idea", title:"Le Châtelier's principle", x:"If a system at equilibrium is disturbed, it **shifts in the direction that partially counteracts the disturbance**. The system opposes whatever you do to it — but only partially; it never fully undoes your change." },
  { t:"fig", v:"leChatelier", cap:"Every stress and its response for the ammonia synthesis. Only temperature changes the value of K." },
  { t:"h", x:"1. Concentration changes" },
  { t:"table", center:true, head:["Change","Shift"], rows:[
    ["**Add** a reactant","toward products (right)"],
    ["**Remove** a reactant","toward reactants (left)"],
    ["**Add** a product","toward reactants (left)"],
    ["**Remove** a product","toward products (right)"]
  ]},
  { t:"tip", x:"Simple rule: the system shifts **away from** whatever you add and **toward** whatever you remove. Industrially this is why ammonia is continuously condensed and removed from the reactor — it keeps pulling the equilibrium right." },

  { t:"h", x:"2. Pressure and volume changes (gases only)" },
  { t:"steps", title:"How to handle pressure changes", items:[
    { do:"**Count moles of gas** on each side of the equation.", why:"Only gases respond to pressure. Solids, liquids, and aqueous species do not." },
    { do:"**Increasing pressure** (decreasing volume) shifts toward the side with **FEWER** gas moles.", why:"Fewer molecules exert less pressure, partially relieving the stress." },
    { do:"**Decreasing pressure** shifts toward the side with **MORE** gas moles.", why:"Same logic in reverse." },
    { do:"If both sides have **equal** gas moles, pressure has **no effect**.", why:"Neither direction relieves the stress." }
  ]},
  { t:"warn", title:"Adding an inert gas does nothing", x:"Adding argon to a **rigid** container raises the total pressure but does not change the partial pressures or concentrations of the reacting gases. So there is **no shift**. Only changing the volume — or adding a participating gas — moves the equilibrium." },

  { t:"h", x:"3. Temperature changes" },
  { t:"idea", title:"Treat heat as a reactant or product", x:"For an **exothermic** reaction, write heat as a **product**. For an **endothermic** reaction, write it as a **reactant**. Then apply the concentration rule: adding heat (raising T) shifts away from heat; removing heat (lowering T) shifts toward it." },
  { t:"table", center:true, head:["Reaction","Heat goes","Raise T","Lower T"], rows:[
    ["**Exothermic** (ΔH < 0)","right side (product)","shift **left**, K **decreases**","shift right, K increases"],
    ["**Endothermic** (ΔH > 0)","left side (reactant)","shift **right**, K **increases**","shift left, K decreases"]
  ]},
  { t:"warn", title:"The one thing that actually changes K", x:"**Only a temperature change alters the value of K.** Concentration and pressure changes shift the *position* of equilibrium, but the system returns to the same K. This distinction is tested constantly — read carefully whether a question asks about the shift or about K." },
  { t:"h", x:"4. Catalysts" },
  { t:"p", x:"A catalyst speeds forward and reverse reactions **equally**, so it changes neither the position of equilibrium nor K. It only gets you there faster." },
  { t:"ex", label:"Applying the principle", q:"For [[N2]](g) + 3[[H2]](g) ⇌ 2[[NH3]](g), ΔH = −92 kJ. Predict the effect of (a) increasing pressure, (b) increasing temperature, (c) adding argon at constant volume.",
    steps:[
      { do:"(a) Count gas moles: 4 on the left, 2 on the right.", math:"4 -> 2" },
      { do:"Higher pressure favors fewer moles, so it shifts **right** — more ammonia.", why:"This is why industrial Haber synthesis runs at 200+ atm." },
      { do:"(b) The reaction is exothermic, so heat is a product.", math:"N_2 + 3H_2 \\rightleftharpoons 2NH_3 + heat" },
      { do:"Raising T adds heat, shifting **left**. K decreases.", why:"Which is why the Haber process is a compromise — higher T speeds the rate but lowers the yield." },
      { do:"(c) Argon does not appear in the equation and constant volume means partial pressures are unchanged.", math:"no shift" }
    ], ans:"(a) right  (b) left, K decreases  (c) no change" }
],
cards:[
  { front:"State Le Châtelier's principle", back:"A system at equilibrium responds to a disturbance by shifting in the direction that partially counteracts it." },
  { front:"Effect of adding a reactant", back:"Shifts toward products (right). The system shifts away from whatever you add." },
  { front:"Effect of increasing pressure on a gas equilibrium", back:"Shifts toward the side with FEWER moles of gas. No effect if both sides have equal gas moles." },
  { front:"Effect of adding an inert gas at constant volume", back:"No shift. Partial pressures of the reacting gases are unchanged." },
  { front:"How do you handle temperature with Le Châtelier?", back:"Treat heat as a product for exothermic reactions and a reactant for endothermic ones, then apply the concentration rule." },
  { front:"Raising temperature on an EXOTHERMIC reaction does what?", back:"Shifts left and DECREASES K." },
  { front:"Raising temperature on an ENDOTHERMIC reaction does what?", back:"Shifts right and INCREASES K." },
  { front:"What is the only change that alters the VALUE of K?", back:"Temperature. Concentration and pressure changes shift the position but K returns to the same value." },
  { front:"Effect of a catalyst on equilibrium", back:"None on position or K. It speeds both directions equally, reaching the same equilibrium faster." }
],
quiz:[
  { q:"For [[N2]](g) + 3[[H2]](g) ⇌ 2[[NH3]](g), increasing the pressure will", choices:["shift left","shift right","have no effect","decrease K"], a:1, why:"4 moles of gas on the left, 2 on the right. Higher pressure favors the side with fewer gas moles — the right." },
  { q:"For an exothermic reaction, increasing the temperature", choices:[
    "shifts right and increases K",
    "shifts left and decreases K",
    "shifts right and decreases K",
    "has no effect"
  ], a:1, why:"Heat is a product for an exothermic reaction. Adding heat shifts away from it, and K genuinely decreases." },
  { q:"Adding an inert gas at **constant volume** to a gaseous equilibrium", choices:[
    "shifts toward fewer moles",
    "shifts toward more moles",
    "causes no shift",
    "doubles K"
  ], a:2, why:"The partial pressures of the reacting gases are unchanged, so Q is unchanged and no shift occurs." },
  { q:"Which change alters the **value** of K?", choices:["adding a reactant","changing the volume","adding a catalyst","changing the temperature"], a:3, why:"Only temperature changes K. Everything else shifts the position while K stays the same." },
  { q:"For [[H2]](g) + [[I2]](g) ⇌ 2[[HI]](g), increasing the pressure will", choices:["shift left","shift right","have no effect","decrease K"], a:2, why:"2 moles of gas on each side. With Δn = 0, neither direction relieves the pressure, so nothing shifts." },
  { q:"Removing product from an equilibrium mixture causes the reaction to", choices:["shift left","shift right","stop","increase K"], a:1, why:"The system shifts toward whatever you remove, replacing the lost product." }
],
problems:[
  { q:"For 2[[SO2]](g) + [[O2]](g) ⇌ 2[[SO3]](g), ΔH = −198 kJ. Does increasing temperature shift the equilibrium **left** or **right**?",
    answer:["left"], kind:"text",
    hint:"Exothermic means heat is a product.",
    solution:"Since ΔH is negative the reaction is exothermic, so heat belongs on the product side. Raising the temperature adds heat, and the system shifts away from it — to the left. K also decreases." },
  { q:"For [[PCl5]](g) ⇌ [[PCl3]](g) + [[Cl2]](g), does decreasing the volume shift the equilibrium **left** or **right**?",
    answer:["left"], kind:"text",
    hint:"Decreasing volume raises pressure. Count gas moles on each side.",
    solution:"Gas moles: 1 on the left, 2 on the right. Decreasing the volume increases pressure, so the system shifts toward the side with fewer gas moles — to the left." }
]
},

/* ---------------- 14.4 ---------------- */
{
id:"14.4", title:"Equilibrium Calculations and ICE Tables",
objectives:["Set up an ICE table","Solve for equilibrium concentrations","Apply the small-x approximation and check it"],
blocks:[
  { t:"fig", v:"iceTable", cap:"The ICE table. Initial, Change, Equilibrium — and the Change row always uses the coefficients as multipliers on x." },
  { t:"steps", title:"The ICE method", items:[
    { do:"Write the **balanced equation** and its K expression.", why:"Everything depends on getting the coefficients right." },
    { do:"**I** — fill in initial concentrations. Products are often 0.", why:"Use molarity, converting from moles and volume if needed." },
    { do:"**C** — write the change in terms of x, using **coefficients as multipliers**. Reactants get −, products get +.", math:"-x,  -3x,  +2x" },
    { do:"**E** — add the I and C rows.", why:"These expressions go into the K expression." },
    { do:"Substitute into K and solve for x.", why:"Then plug x back to get each equilibrium concentration." }
  ]},
  { t:"warn", x:"The **direction** of change matters. If you are starting with only reactants, the reaction must go forward, so reactants are −x and products are +x. If you start with only products, reverse the signs. When you have both, compute **Q** first to decide which way it moves." },
  { t:"ex", label:"A full ICE problem", q:"For [[H2]](g) + [[I2]](g) ⇌ 2[[HI]](g), K = 50.0. Starting with 1.00 M each of H₂ and I₂ and no HI, find the equilibrium concentrations.",
    steps:[
      { do:"Set up the ICE table.", math:"I: 1.00, 1.00, 0 \\\\ C: -x, -x, +2x \\\\ E: 1.00-x, 1.00-x, 2x" },
      { do:"Substitute into K.", math:"50.0 = \\frac{(2x)^2}{(1.00-x)(1.00-x)} = \\frac{4x^2}{(1.00-x)^2}" },
      { do:"This is a perfect square, so take the square root of both sides.", math:"\\sqrt{50.0} = \\frac{2x}{1.00-x} \\Rightarrow 7.071 = \\frac{2x}{1.00-x}" },
      { do:"Solve the linear equation.", math:"7.071 - 7.071x = 2x \\Rightarrow 7.071 = 9.071x" },
      { do:"Find x.", math:"x = 0.7795" },
      { do:"Plug back for equilibrium concentrations.", math:"[H_2]=[I_2]=0.220 M,  [HI]=1.559 M" },
      { do:"Verify by computing K.", math:"(1.559)^2/(0.220)^2 = 50.2  \\checkmark" }
    ], ans:"[H_2]=[I_2]=0.220 M,  [HI]=1.56 M" },
  { t:"tip", title:"Look for a perfect square first", x:"Whenever the K expression comes out as a perfect square — same power top and bottom — you can **take the square root of both sides** and avoid the quadratic formula entirely. This shortcut appears often and saves real time on an exam." },

  { t:"h", x:"The small-x approximation" },
  { t:"idea", title:"When you can skip the quadratic", x:"If **K is very small** (roughly K < 10⁻⁴), then x is tiny compared with the initial concentration, and you can approximate **(0.100 − x) ≈ 0.100**. This turns a quadratic into a simple one-step calculation." },
  { t:"eq", hero:true, eq:"\\% error = \\frac{x}{[A]_0} \\times 100 \\leq 5\\%",
    cap:"**The 5% rule.** Always check afterward. If the error exceeds 5%, discard the approximation and solve the quadratic properly." },
  { t:"ex", label:"Using and checking the approximation", q:"For A ⇌ B + C with K = 1.0 × 10⁻⁵ and [A]₀ = 0.100 M, find x.",
    steps:[
      { do:"Set up the ICE expressions.", math:"E: 0.100-x, x, x" },
      { do:"Write K.", math:"1.0\\times10^{-5} = \\frac{x^2}{0.100-x}" },
      { do:"K is tiny, so assume x ≪ 0.100.", math:"1.0\\times10^{-5} \\approx \\frac{x^2}{0.100}" },
      { do:"Solve.", math:"x^2 = 1.0\\times10^{-6} \\Rightarrow x = 1.0\\times10^{-3}" },
      { do:"Check the 5% rule.", math:"(1.0\\times10^{-3}/0.100)\\times100 = 1.0\\%" },
      { do:"1.0% is well under 5%, so the approximation is valid.", why:"If it had come out at 12%, you would redo it with the quadratic formula." }
    ], ans:"x = 1.0 \\times 10^{-3} M, approximation valid at 1.0\\% error" },
  { t:"exam", x:"Exam problems are often designed so the approximation *just barely* fails — giving 6 or 7% error. Always run the check. If it fails, use the quadratic formula: x = [−b ± √(b² − 4ac)]/2a, and discard the root that gives a negative concentration." }
],
cards:[
  { front:"What do I, C, and E stand for in an ICE table?", back:"Initial, Change, Equilibrium. The Change row uses coefficients as multipliers on x." },
  { front:"How do you assign signs in the Change row?", back:"Reactants are negative, products positive, if the reaction goes forward. Compute Q first if you are unsure of the direction." },
  { front:"What shortcut works when the K expression is a perfect square?", back:"Take the square root of both sides. This turns a quadratic into a linear equation." },
  { front:"When can you use the small-x approximation?", back:"When K is very small (roughly below 10⁻⁴), so x is negligible compared with the initial concentration." },
  { front:"State the 5% rule", back:"(x / [A]₀) × 100 must be ≤ 5% for the approximation to be valid. Always check afterward." },
  { front:"What do you do if the 5% rule fails?", back:"Discard the approximation and solve the full quadratic with x = [−b ± √(b²−4ac)]/2a, taking the physically sensible root." },
  { front:"How do you verify an ICE table answer?", back:"Plug the equilibrium concentrations back into K and confirm you recover the given value." }
],
quiz:[
  { q:"In the Change row for [[N2]] + 3[[H2]] ⇌ 2[[NH3]], the entries are", choices:["−x, −x, +x","−x, −3x, +2x","+x, +3x, −2x","−2x, −3x, +x"], a:1, why:"Coefficients multiply x, reactants are negative and products positive." },
  { q:"The small-x approximation is appropriate when", choices:["K is very large","K is very small","K equals 1","the reaction is exothermic"], a:1, why:"A tiny K means the reaction barely proceeds, so x is small relative to the initial concentration." },
  { q:"After using the approximation you find x = 0.0080 and [A]₀ = 0.100. The approximation is", choices:["valid, 8.0% error","invalid, 8.0% error","valid, 0.80% error","invalid, 0.080% error"], a:1, why:"(0.0080/0.100) × 100 = 8.0%, which exceeds the 5% limit. Redo with the quadratic." },
  { q:"If you start with only products, the Change row signs should be", choices:[
    "reactants −, products +",
    "reactants +, products −",
    "all positive",
    "all negative"
  ], a:1, why:"The reaction must run in reverse, consuming products and forming reactants." },
  { q:"When the K expression is a perfect square, you can", choices:[
    "ignore K",
    "take the square root of both sides",
    "assume x = 0",
    "use the small-x approximation always"
  ], a:1, why:"Square-rooting both sides converts the quadratic into a linear equation that solves in one step." }
],
problems:[
  { q:"For A ⇌ B, K = 3.00, starting with [A]₀ = 1.00 M and no B. What is **[B]** at equilibrium (M)?",
    answer:0.750, unit:"M", tol:0.02,
    hint:"ICE gives [A] = 1.00 − x and [B] = x. Set K = x/(1.00 − x).",
    solution:[
      { do:"Set up the K expression.", math:"3.00 = \\frac{x}{1.00-x}" },
      { do:"Multiply through.", math:"3.00 - 3.00x = x" },
      { do:"Collect terms.", math:"3.00 = 4.00x" },
      { do:"Solve.", math:"x = 0.750 M = [B]" }
    ] },
  { q:"For A ⇌ B + C, K = 4.0 × 10⁻⁶ and [A]₀ = 0.200 M. Using the small-x approximation, what is **x** (M)?",
    answer:8.94e-4, unit:"M", tol:0.03,
    hint:"K ≈ x²/0.200. Solve for x, then check the 5% rule.",
    solution:[
      { do:"Apply the approximation.", math:"4.0\\times10^{-6} = \\frac{x^2}{0.200}" },
      { do:"Solve for x².", math:"x^2 = 8.0\\times10^{-7}" },
      { do:"Take the square root.", math:"x = 8.94\\times10^{-4} M" },
      { do:"Check the 5% rule.", math:"(8.94\\times10^{-4}/0.200)\\times100 = 0.45\\%  \\checkmark" }
    ] }
]
},

/* ---------------- 14.5 ---------------- */
{
id:"14.5", title:"Heterogeneous Equilibria",
objectives:["Identify heterogeneous equilibria","Write K expressions omitting solids and liquids","Explain why amount of solid does not matter"],
blocks:[
  { t:"defs", items:[
    ["Homogeneous equilibrium","All species in the same phase — typically all gases or all aqueous."],
    ["Heterogeneous equilibrium","Species in more than one phase, so at least one solid or pure liquid is involved."]
  ]},
  { t:"idea", title:"Why solids and liquids are omitted", x:"The concentration of a pure solid or pure liquid is **fixed** — it equals density divided by molar mass, a constant property of the substance. Adding more solid does not make it more concentrated; it just makes a bigger pile at the same density. Since the value never changes, it is folded into K rather than written out." },
  { t:"ex", label:"Writing a heterogeneous K", q:"Write the equilibrium expression for [[CaCO3]](s) ⇌ [[CaO]](s) + [[CO2]](g).",
    steps:[
      { do:"Identify the phase of each species.", why:"Two solids and one gas." },
      { do:"Omit both solids.", math:"CaCO_3(s) and CaO(s) are excluded" },
      { do:"Only the gas remains.", math:"K_c = [CO_2]  or  K_p = P_{CO_2}" },
      { do:"So the equilibrium is fully determined by the CO₂ pressure alone.", why:"At a given temperature, decomposing limestone always produces the same CO₂ pressure." }
    ], ans:"K_p = P_{CO_2}" },
  { t:"warn", title:"The counterintuitive consequence", x:"**Adding more solid does not shift a heterogeneous equilibrium.** Doubling the amount of [[CaCO3]] changes nothing about the CO₂ pressure. What *does* matter is whether **any** solid is present — if you run out of it completely, there is no equilibrium at all." },
  { t:"table", cap:"Examples", head:["Equilibrium","K expression"], rows:[
    ["[[CaCO3]](s) ⇌ [[CaO]](s) + [[CO2]](g)","K = [CO₂]"],
    ["[[H2O]](l) ⇌ [[H2O]](g)","K = [H₂O(g)] — this is just the vapor pressure"],
    ["[[C]](s) + [[CO2]](g) ⇌ 2[[CO]](g)","K = [CO]²/[CO₂]"],
    ["[[AgCl]](s) ⇌ [[Ag^+]](aq) + [[Cl^-]](aq)","K = [Ag⁺][Cl⁻] — this is Ksp"],
    ["[[NH4Cl]](s) ⇌ [[NH3]](g) + [[HCl]](g)","K = [NH₃][HCl]"]
  ]},
  { t:"tip", x:"Notice the third row: an equilibrium between a pure liquid and its vapor gives K = [vapor], which is exactly the **vapor pressure** from Chapter 11. And the fourth row is the **solubility product** you will study in the next section. Heterogeneous equilibria show up all over this course." }
],
cards:[
  { front:"Homogeneous vs heterogeneous equilibrium", back:"**Homogeneous**: all species in one phase. **Heterogeneous**: more than one phase, involving a solid or pure liquid." },
  { front:"Why are pure solids and liquids omitted from K?", back:"Their concentration is a fixed constant (density / molar mass) that cannot change, so it is folded into K." },
  { front:"Does adding more solid shift a heterogeneous equilibrium?", back:"No. The amount of solid is irrelevant — only its PRESENCE matters. Running out entirely destroys the equilibrium." },
  { front:"K expression for CaCO₃(s) ⇌ CaO(s) + CO₂(g)", back:"K = [CO₂], or Kp = P(CO₂). Both solids are omitted." },
  { front:"What is the K for a liquid in equilibrium with its vapor?", back:"K = [vapor], which is simply the vapor pressure of the liquid." }
],
quiz:[
  { q:"For [[C]](s) + [[H2O]](g) ⇌ [[CO]](g) + [[H2]](g), the K expression is", choices:[
    "[CO][H₂]/([C][H₂O])",
    "[CO][H₂]/[H₂O]",
    "[C][H₂O]/([CO][H₂])",
    "[CO][H₂]"
  ], a:1, why:"Carbon is a pure solid and is omitted. Everything else is a gas and appears." },
  { q:"Adding more solid [[CaCO3]] to the equilibrium [[CaCO3]](s) ⇌ [[CaO]](s) + [[CO2]](g) will", choices:[
    "shift right",
    "shift left",
    "cause no shift",
    "increase K"
  ], a:2, why:"Solids do not appear in K, so their amount cannot change Q. The CO₂ pressure is unaffected." },
  { q:"Pure liquids are omitted from K expressions because", choices:[
    "they do not react",
    "their concentration is a fixed constant",
    "they have no molecules",
    "they always evaporate"
  ], a:1, why:"Concentration of a pure liquid is density over molar mass, which does not vary." },
  { q:"For [[AgCl]](s) ⇌ [[Ag^+]](aq) + [[Cl^-]](aq), K equals", choices:["[Ag⁺][Cl⁻]/[AgCl]","[Ag⁺][Cl⁻]","[AgCl]/([Ag⁺][Cl⁻])","1/[Ag⁺][Cl⁻]"], a:1, why:"The solid is omitted, leaving the product of the ion concentrations — this is the solubility product Ksp." }
],
problems:[
  { q:"For [[NH4Cl]](s) ⇌ [[NH3]](g) + [[HCl]](g), how many species appear in the **K expression**?",
    answer:2, tol:0,
    hint:"Omit any solid.",
    solution:"The solid NH₄Cl is omitted, leaving the two gases: K = [NH₃][HCl]. So 2 species appear." }
]
},

/* ---------------- 14.6 ---------------- */
{
id:"14.6", title:"Solubility Equilibria",
objectives:["Write Ksp expressions","Calculate molar solubility from Ksp and vice versa","Use Q vs Ksp to predict precipitation"],
blocks:[
  { t:"p", x:"Even an insoluble salt dissolves a little. At saturation, dissolving and crystallizing occur at equal rates — a heterogeneous equilibrium whose constant is called the **solubility product, Ksp**." },
  { t:"eq", hero:true, eq:"M_aX_b(s) \\rightleftharpoons aM^{b+}(aq) + bX^{a-}(aq)",
    cap:"K_{sp} = [M^{b+}]^a [X^{a-}]^b — the solid is omitted, as always." },
  { t:"table", cap:"Ksp expressions by salt type", center:true, head:["Salt","Dissociation","Ksp"], rows:[
    ["[[AgCl]]","Ag⁺ + Cl⁻","[Ag⁺][Cl⁻]"],
    ["[[CaF2]]","Ca²⁺ + 2F⁻","[Ca²⁺][F⁻]²"],
    ["[[Ag2CrO4]]","2Ag⁺ + CrO₄²⁻","[Ag⁺]²[CrO₄²⁻]"],
    ["[[Ca3(PO4)2]]","3Ca²⁺ + 2PO₄³⁻","[Ca²⁺]³[PO₄³⁻]²"]
  ]},
  { t:"h", x:"Molar solubility from Ksp" },
  { t:"steps", title:"The method", items:[
    { do:"Write the dissociation equation and the Ksp expression.", why:"Get the coefficients right — they become exponents." },
    { do:"Let **s** = molar solubility, the moles of salt that dissolve per liter.", why:"This is what you are solving for." },
    { do:"Express each ion concentration in terms of s, using the coefficients.", math:"CaF_2 gives [Ca^{2+}]=s and [F^-]=2s" },
    { do:"Substitute into Ksp and solve for s.", why:"Watch the exponents — they generate factors like 4s³." }
  ]},
  { t:"ex", label:"Solubility of a 1:2 salt", q:"Ksp for [[CaF2]] is 3.9 × 10⁻¹¹. Calculate its molar solubility.",
    steps:[
      { do:"Write the dissociation.", math:"CaF_2(s) \\rightleftharpoons Ca^{2+} + 2F^-" },
      { do:"Let s be the molar solubility.", math:"[Ca^{2+}] = s,  [F^-] = 2s" },
      { do:"Substitute into Ksp.", math:"K_{sp} = (s)(2s)^2 = 4s^3" },
      { do:"Solve for s³.", math:"s^3 = 3.9\\times10^{-11}/4 = 9.75\\times10^{-12}" },
      { do:"Take the cube root.", math:"s = 2.1\\times10^{-4} M" }
    ], ans:"2.1 \\times 10^{-4} M" },
  { t:"warn", title:"The factor that everyone drops", x:"For a 1:2 salt, [F⁻] = **2s**, and squaring it gives **4s²**, not s². The full expression is 4s³. Forgetting that factor of 4 is the most common error in solubility calculations. Write the coefficients into your expression explicitly rather than doing it in your head." },
  { t:"warn", title:"Ksp alone does not rank solubility", x:"You can only compare Ksp values directly for salts with the **same ion ratio**. [[AgCl]] (Ksp = 1.8×10⁻¹⁰) and [[Ag2CrO4]] (Ksp = 1.1×10⁻¹²) look like AgCl is more soluble by Ksp — but Ag₂CrO₄ is actually **more** soluble, because its Ksp = 4s³ rather than s². Always convert to molar solubility before comparing across different salt types." },
  { t:"h", x:"Predicting precipitation" },
  { t:"eq", hero:true, eq:"Q = [M^{b+}]^a[X^{a-}]^b   compared to  K_{sp}",
    cap:"Q here is called the **ion product**." },
  { t:"table", center:true, head:["Comparison","Result"], rows:[
    ["**Q < Ksp**","unsaturated — no precipitate, more solid could dissolve"],
    ["**Q = Ksp**","saturated — exactly at equilibrium"],
    ["**Q > Ksp**","supersaturated — **a precipitate forms** until Q falls to Ksp"]
  ]},
  { t:"tip", x:"This is the same Q-versus-K logic from section 14.2. When mixing two solutions, remember to account for **dilution** — combining 50 mL of each halves both concentrations before you compute Q." }
],
cards:[
  { front:"What is Ksp?", back:"The solubility product — the equilibrium constant for a slightly soluble salt dissolving. The solid is omitted from the expression." },
  { front:"Ksp expression for CaF₂", back:"Ksp = [Ca²⁺][F⁻]². With molar solubility s, this becomes (s)(2s)² = 4s³." },
  { front:"What is molar solubility?", back:"The moles of a salt that dissolve per liter of saturated solution, usually written s." },
  { front:"Ksp expression for Ag₂CrO₄ in terms of s", back:"Ksp = [Ag⁺]²[CrO₄²⁻] = (2s)²(s) = 4s³." },
  { front:"Can you compare solubility using Ksp values directly?", back:"Only for salts with the same ion ratio. Otherwise convert each to molar solubility first." },
  { front:"How do you predict whether a precipitate forms?", back:"Compute the ion product Q and compare to Ksp. Q > Ksp means a precipitate forms." },
  { front:"What must you remember when mixing two solutions?", back:"Account for dilution — the combined volume lowers both concentrations before you compute Q." },
  { front:"Most common error in solubility calculations", back:"Dropping the coefficient factor. For a 1:2 salt, (2s)² = 4s², giving Ksp = 4s³ — not s³." }
],
quiz:[
  { q:"The Ksp expression for [[Mg(OH)2]] is", choices:["[Mg²⁺][OH⁻]","[Mg²⁺][OH⁻]²","[Mg²⁺]²[OH⁻]","[Mg(OH)₂]"], a:1, why:"Mg(OH)₂ → Mg²⁺ + 2OH⁻, so the hydroxide concentration is squared." },
  { q:"For a salt MX with molar solubility s, Ksp equals", choices:["s","s²","2s","4s³"], a:1, why:"MX → M⁺ + X⁻ gives [M⁺] = [X⁻] = s, so Ksp = s·s = s²." },
  { q:"For a salt MX₂ with molar solubility s, Ksp equals", choices:["s²","2s²","4s³","s³"], a:2, why:"[M²⁺] = s and [X⁻] = 2s, so Ksp = (s)(2s)² = 4s³." },
  { q:"If the ion product Q is **greater** than Ksp, then", choices:[
    "more solid will dissolve",
    "a precipitate will form",
    "the solution is unsaturated",
    "nothing happens"
  ], a:1, why:"Too much dissolved material. Solid precipitates until Q drops back to Ksp." },
  { q:"[[AgCl]] has Ksp = 1.8 × 10⁻¹⁰ and [[Ag2CrO4]] has Ksp = 1.1 × 10⁻¹². Which is more soluble?", choices:[
    "AgCl, because its Ksp is larger",
    "Ag₂CrO₄, despite the smaller Ksp",
    "they are equally soluble",
    "cannot be determined"
  ], a:1, why:"Different ion ratios. AgCl: s = √Ksp = 1.3×10⁻⁵. Ag₂CrO₄: s = ∛(Ksp/4) = 6.5×10⁻⁵ — five times more soluble." },
  { q:"A solution is described as **saturated**. This means", choices:["Q < Ksp","Q = Ksp","Q > Ksp","Ksp = 0"], a:1, why:"Saturated means exactly at equilibrium, with dissolved and undissolved solid in balance." }
],
problems:[
  { q:"Ksp for [[AgCl]] is 1.8 × 10⁻¹⁰. Calculate its **molar solubility** (M).",
    answer:1.34e-5, unit:"M", tol:0.03,
    hint:"For a 1:1 salt, Ksp = s².",
    solution:[
      { do:"Write the dissociation.", math:"AgCl \\rightleftharpoons Ag^+ + Cl^-,  [Ag^+]=[Cl^-]=s" },
      { do:"Set up Ksp.", math:"1.8\\times10^{-10} = s^2" },
      { do:"Take the square root.", math:"s = 1.34\\times10^{-5} M" }
    ] },
  { q:"Ksp for [[PbI2]] is 9.8 × 10⁻⁹. Calculate its **molar solubility** (M).",
    answer:1.35e-3, unit:"M", tol:0.04,
    hint:"PbI₂ → Pb²⁺ + 2I⁻, so Ksp = 4s³.",
    solution:[
      { do:"Express the ions in terms of s.", math:"[Pb^{2+}]=s,  [I^-]=2s" },
      { do:"Substitute.", math:"K_{sp} = (s)(2s)^2 = 4s^3" },
      { do:"Solve for s³.", math:"s^3 = 9.8\\times10^{-9}/4 = 2.45\\times10^{-9}" },
      { do:"Take the cube root.", math:"s = 1.35\\times10^{-3} M" }
    ] },
  { q:"A saturated solution of a salt MX has [M⁺] = 3.0 × 10⁻⁴ M. What is its **Ksp**?",
    answer:9.0e-8, tol:0.03,
    hint:"For MX, [M⁺] = [X⁻] = s.",
    solution:"Since MX gives one of each ion, [X⁻] also equals 3.0 × 10⁻⁴. Ksp = (3.0 × 10⁻⁴)² = 9.0 × 10⁻⁸." }
]
},

/* ---------------- 14.7 ---------------- */
{
id:"14.7", title:"Solubility and the Common Ion Effect",
objectives:["Explain the common ion effect","Calculate solubility in the presence of a common ion","Apply Le Châtelier to solubility equilibria"],
blocks:[
  { t:"fig", v:"commonIon", cap:"Adding a common ion pushes the dissolution equilibrium left, forcing more solid out of solution." },
  { t:"idea", title:"The common ion effect", x:"A salt is **less soluble** in a solution that already contains one of its ions. This is just Le Châtelier applied to [[AgCl]](s) ⇌ [[Ag^+]] + [[Cl^-]]: adding extra Cl⁻ raises Q above Ksp, so the equilibrium shifts **left** and solid precipitates out." },
  { t:"warn", x:"**Ksp itself does not change.** Only the position of the equilibrium — and therefore the solubility — changes. Ksp is a constant at a given temperature, regardless of what else is in the solution. Questions often try to catch you on this." },
  { t:"steps", title:"Solving a common ion problem", items:[
    { do:"Write the dissociation and the Ksp expression.", why:"Standard setup." },
    { do:"Build an ICE table where the **initial** concentration of the common ion is not zero.", why:"It comes from the other salt already in solution." },
    { do:"Let s be the new molar solubility, then write each ion in terms of s and the initial amount.", math:"[Cl^-] = 0.10 + s" },
    { do:"Because s is now very small, approximate **0.10 + s ≈ 0.10**.", why:"The common ion effect makes s much smaller than before, so this approximation is nearly always safe." },
    { do:"Solve for s and compare it with the solubility in pure water.", why:"The drop is often dramatic — several orders of magnitude." }
  ]},
  { t:"ex", label:"Solubility with a common ion", q:"Calculate the molar solubility of [[AgCl]] (Ksp = 1.8 × 10⁻¹⁰) in 0.10 M [[NaCl]], and compare with pure water.",
    steps:[
      { do:"In pure water, s = √Ksp.", math:"s = 1.34\\times10^{-5} M" },
      { do:"In 0.10 M NaCl the chloride is already present.", math:"[Ag^+]=s,  [Cl^-]=0.10+s" },
      { do:"Substitute into Ksp.", math:"1.8\\times10^{-10} = (s)(0.10+s)" },
      { do:"Approximate 0.10 + s ≈ 0.10.", math:"1.8\\times10^{-10} = 0.10s" },
      { do:"Solve.", math:"s = 1.8\\times10^{-9} M" },
      { do:"Compare the two results.", why:"Solubility dropped by a factor of about 7400 — a striking effect." }
    ], ans:"1.8 \\times 10^{-9} M, about 7400\\times less soluble than in pure water" },
  { t:"tip", title:"Why the approximation is safe here", x:"The whole point of the common ion effect is that it makes s **smaller**. So the approximation (0.10 + s ≈ 0.10) is even more justified than in an ordinary equilibrium problem. You can use it with confidence, though checking is still good practice." },
  { t:"p", x:"**Practical uses.** Chemists exploit this to force a precipitation to completion — adding excess precipitating agent drives nearly all of the target ion out of solution. It also explains why washing a precipitate with pure water loses product, while washing with a dilute solution of the common ion does not." },
  { t:"exam", x:"A standard question asks you to compare solubility in pure water versus in a solution of a common ion, then explain the difference. The explanation should name **Le Châtelier's principle**, state that the equilibrium shifts **left**, and note explicitly that **Ksp is unchanged**." }
],
cards:[
  { front:"What is the common ion effect?", back:"A salt is less soluble in a solution already containing one of its ions. Le Châtelier shifts the dissolution equilibrium left." },
  { front:"Does the common ion effect change Ksp?", back:"No. Ksp is constant at a given temperature. Only the position of equilibrium and the solubility change." },
  { front:"How do you set up a common ion problem?", back:"ICE table with a nonzero initial concentration of the common ion. Write [common ion] = initial + s, then approximate initial + s ≈ initial." },
  { front:"Why is the small-s approximation especially safe here?", back:"The common ion effect makes s smaller than it already was in pure water, so it is even more negligible." },
  { front:"Practical use of the common ion effect", back:"Adding excess precipitating agent to force a precipitation to completion, and washing precipitates with a common-ion solution instead of pure water." },
  { front:"AgCl solubility in water vs 0.10 M NaCl", back:"1.3 × 10⁻⁵ M in water versus 1.8 × 10⁻⁹ M in 0.10 M NaCl — roughly 7400 times less soluble." }
],
quiz:[
  { q:"[[AgCl]] is **less** soluble in 0.10 M [[NaCl]] than in pure water because", choices:[
    "Ksp decreases",
    "added Cl⁻ shifts the dissolution equilibrium left",
    "NaCl reacts with AgCl",
    "the temperature changes"
  ], a:1, why:"Extra chloride raises Q above Ksp, so the equilibrium shifts back toward solid. Ksp itself is unchanged." },
  { q:"In which solution would [[CaF2]] be **least** soluble?", choices:["pure water","0.10 M NaCl","0.10 M NaF","0.10 M KNO₃"], a:2, why:"NaF supplies the common ion F⁻. The other solutions contribute no ion shared with CaF₂." },
  { q:"The common ion effect changes", choices:[
    "the value of Ksp",
    "the solubility but not Ksp",
    "both Ksp and solubility",
    "neither"
  ], a:1, why:"Ksp is a temperature-dependent constant. Solubility is what shifts." },
  { q:"Adding excess [[AgNO3]] to a solution containing Cl⁻ is a way to", choices:[
    "increase AgCl solubility",
    "force AgCl precipitation to completion",
    "raise Ksp",
    "dissolve the precipitate"
  ], a:1, why:"Excess Ag⁺ is a common ion that drives essentially all the chloride out as solid — the basis of gravimetric analysis." },
  { q:"Which solution would have **no** common ion effect on [[BaSO4]]?", choices:["0.10 M Na₂SO₄","0.10 M BaCl₂","0.10 M KNO₃","0.10 M K₂SO₄"], a:2, why:"KNO₃ shares neither Ba²⁺ nor SO₄²⁻ with barium sulfate, so it does not affect the equilibrium." }
],
problems:[
  { q:"Calculate the molar solubility (M) of [[BaSO4]] (Ksp = 1.1 × 10⁻¹⁰) in **0.010 M** [[Na2SO4]].",
    answer:1.1e-8, unit:"M", tol:0.04,
    hint:"Sulfate is the common ion. [SO₄²⁻] ≈ 0.010, and [Ba²⁺] = s.",
    solution:[
      { do:"Write the Ksp expression.", math:"K_{sp} = [Ba^{2+}][SO_4^{2-}]" },
      { do:"Substitute with the common ion.", math:"1.1\\times10^{-10} = (s)(0.010 + s) \\approx (s)(0.010)" },
      { do:"Solve.", math:"s = 1.1\\times10^{-8} M" },
      { do:"Compare with pure water, where s = 1.05 × 10⁻⁵ M.", why:"About 1000 times less soluble." }
    ] }
]
}

]});
