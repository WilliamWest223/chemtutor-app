/* Chapter 13 — Chemical Kinetics */
CT.chapter({
id: 13, course: 2,
title: "Chemical Kinetics",
blurb: "How fast reactions go and why. Rate laws must be found experimentally — you cannot read them off a balanced equation, and that single fact drives most of the chapter.",
sections: [

/* ---------------- 13.1 ---------------- */
{
id:"13.1", title:"Rates of Reactions",
objectives:["Express reaction rate in terms of concentration change","Relate rates of different species using coefficients","Distinguish average from instantaneous rate"],
blocks:[
  { t:"p", x:"**Reaction rate** is how fast concentration changes with time. Thermodynamics tells you whether a reaction *can* happen; kinetics tells you whether it happens in a second or a millennium. They are independent questions." },
  { t:"eq", hero:true, eq:"rate = -\\frac{1}{a}\\frac{\\Delta[A]}{\\Delta t} = +\\frac{1}{b}\\frac{\\Delta[B]}{\\Delta t}",
    cap:"For aA → bB. **Reactants get a minus sign; every species is divided by its coefficient.**" },
  { t:"idea", title:"Why the minus signs and coefficients", x:"Reactant concentrations **decrease**, so Δ[A] is negative — the minus sign makes the rate positive. Dividing by the coefficient makes the rate a single number for the whole reaction rather than a different value for each species. In 2[[H2]] + [[O2]] → 2[[H2O]], hydrogen disappears twice as fast as oxygen, but dividing by the coefficients makes both give the same rate." },
  { t:"fig", v:"rateDefinition", cap:"Reactant falls, product rises. The instantaneous rate is the slope of the tangent at a given moment." },
  { t:"defs", items:[
    ["Average rate","Change in concentration over a finite time interval. The slope of a straight line between two points."],
    ["Instantaneous rate","The rate at one specific moment — the slope of the tangent to the curve."],
    ["Initial rate","The instantaneous rate at t = 0. This is what rate-law experiments measure, because no product has built up yet to interfere."]
  ]},
  { t:"warn", x:"Reaction rate is **not constant**. It starts fast and slows as reactants are consumed. That is why the initial rate is used for determining rate laws — it is the one rate you can measure cleanly, before products accumulate and possibly react back." },
  { t:"ex", label:"Relating rates of different species", q:"For 2[[N2O5]] → 4[[NO2]] + [[O2]], oxygen is forming at 0.0250 M/s. At what rate is [[N2O5]] disappearing?",
    steps:[
      { do:"Write the rate expression with all coefficients.", math:"rate = -\\frac{1}{2}\\frac{\\Delta[N_2O_5]}{\\Delta t} = \\frac{1}{4}\\frac{\\Delta[NO_2]}{\\Delta t} = \\frac{\\Delta[O_2]}{\\Delta t}" },
      { do:"The overall rate equals the O₂ rate, since its coefficient is 1.", math:"rate = 0.0250 M/s" },
      { do:"Solve for the N₂O₅ term.", math:"-\\frac{1}{2}\\frac{\\Delta[N_2O_5]}{\\Delta t} = 0.0250" },
      { do:"Multiply through.", math:"\\frac{\\Delta[N_2O_5]}{\\Delta t} = -0.0500 M/s" },
      { do:"N₂O₅ disappears at 0.0500 M/s — twice the O₂ rate, matching its coefficient of 2.", why:"Bigger coefficient means faster change." }
    ], ans:"0.0500 M/s" },
  { t:"table", cap:"Factors that affect reaction rate", head:["Factor","Effect","Why"], rows:[
    ["**Concentration**","higher usually means faster","more collisions per second"],
    ["**Temperature**","higher means much faster","more molecules exceed the activation energy"],
    ["**Surface area**","more means faster","more contact points for heterogeneous reactions"],
    ["**Catalyst**","faster","provides a lower-activation-energy pathway"],
    ["**Nature of reactants**","varies","ionic reactions in solution are typically fast; covalent bond breaking is slow"]
  ]}
],
cards:[
  { front:"How is reaction rate defined?", back:"rate = −(1/a)Δ[A]/Δt = +(1/b)Δ[B]/Δt. Reactants get a minus sign; everything is divided by its coefficient." },
  { front:"Why divide by the stoichiometric coefficient?", back:"So the rate is one number for the whole reaction rather than a different value for each species." },
  { front:"Average vs instantaneous rate", back:"**Average**: change over a finite interval (slope of a secant). **Instantaneous**: at one moment (slope of the tangent)." },
  { front:"Why do rate law experiments use the INITIAL rate?", back:"At t = 0 no product has accumulated, so there is no reverse reaction or product interference to complicate the measurement." },
  { front:"Is reaction rate constant over time?", back:"No. It starts fastest and slows as reactants are consumed." },
  { front:"Name five factors that affect reaction rate", back:"Concentration, temperature, surface area, catalyst, and the nature of the reactants." }
],
quiz:[
  { q:"For [[N2]] + 3[[H2]] → 2[[NH3]], if H₂ disappears at 0.30 M/s, NH₃ forms at", choices:["0.10 M/s","0.20 M/s","0.30 M/s","0.90 M/s"], a:1, why:"The H₂:NH₃ ratio is 3:2, so 0.30 × (2/3) = 0.20 M/s." },
  { q:"Why do reactant terms in a rate expression carry a negative sign?", choices:[
    "Because rates are always negative",
    "Because reactant concentration decreases, and the sign makes the rate positive",
    "Because of the coefficients",
    "To match the products"
  ], a:1, why:"Δ[reactant] is negative; the minus sign converts it to a positive rate." },
  { q:"The **instantaneous rate** at a point on a concentration-vs-time curve is", choices:[
    "the slope of a line between two points",
    "the slope of the tangent at that point",
    "the y-intercept",
    "always zero"
  ], a:1, why:"Instantaneous means at a single moment, which is the tangent slope." },
  { q:"Increasing temperature speeds up a reaction primarily because", choices:[
    "molecules collide more gently",
    "a larger fraction of molecules exceed the activation energy",
    "concentration increases",
    "the activation energy decreases"
  ], a:1, why:"Temperature shifts the Maxwell-Boltzmann distribution so far more molecules have enough energy to react. It does not change Ea." },
  { q:"Grinding a solid reactant into powder speeds up a reaction by increasing", choices:["temperature","concentration","surface area","activation energy"], a:2, why:"More exposed surface means more contact points where collisions can occur." },
  { q:"For A + B → C + D, [A] falls from 1.00 M to 0.14 M between 0 and 20 s. The average rate of disappearance of A is", choices:["0.043 M/s","0.86 M/s","0.14 M/s","0.0070 M/s"], a:0, calc:0.043, why:"rate = −Δ[A]/Δt = (1.00 − 0.14)/20 = 0.043 M/s, reported positive." },
  { q:"For 2[[O3]] → 3[[O2]], O₂ appears at 6.1×10⁻⁵ M/s. The reaction rate (rate of reaction as defined with coefficients) is", choices:["2.0×10⁻⁵ M/s","4.1×10⁻⁵ M/s","6.1×10⁻⁵ M/s","1.8×10⁻⁴ M/s"], a:0, calc:2.03e-5, why:"Divide by the coefficient: 6.1×10⁻⁵ / 3 = 2.0×10⁻⁵ M/s. O₃ disappears at 2 × 2.03×10⁻⁵ = 4.1×10⁻⁵ M/s." }
],
problems:[
  { q:"For 2[[HI]] → [[H2]] + [[I2]], HI disappears at 0.0400 M/s. At what rate (M/s) does [[I2]] form?",
    answer:0.0200, unit:"M/s", tol:0.02,
    hint:"The HI:I₂ ratio is 2:1.",
    solution:[
      { do:"Write the relationship.", math:"-\\frac{1}{2}\\frac{\\Delta[HI]}{\\Delta t} = \\frac{\\Delta[I_2]}{\\Delta t}" },
      { do:"Substitute.", math:"\\frac{1}{2}(0.0400) = 0.0200 M/s" }
    ] },
  { q:"For 2[[O3]] → 3[[O2]], O₂ appears at 6.1×10⁻⁵ M/s. At what rate (M/s) does O₃ disappear?",
    answer:4.07e-5, unit:"M/s", tol:0.02,
    hint:"O₃:O₂ ratio is 2:3.",
    solution:[
      { do:"Relate the species.", math:"-\\frac{1}{2}\\frac{\\Delta[O_3]}{\\Delta t} = \\frac{1}{3}\\frac{\\Delta[O_2]}{\\Delta t}" },
      { do:"Solve.", math:"\\frac{\\Delta[O_3]}{\\Delta t} = -\\frac{2}{3}(6.1\\times10^{-5}) = -4.07\\times10^{-5} M/s" }
    ] },
  { q:"[[A]] falls 1.00 M to 0.14 M from t = 0 to 20 s (A + B → C + D). What is the **average rate** (M/s) of appearance of C over that interval?",
    answer:0.043, unit:"M/s", tol:0.02,
    hint:"Coefficients are all 1, so C forms as fast as A disappears.",
    solution:[
      { do:"A and C have equal coefficients.", math:"rate_C = rate_A = (1.00 - 0.14)/20" },
      { do:"Compute.", math:"= 0.043 M/s" }
    ] }
]
},

/* ---------------- 13.2 ---------------- */
{
id:"13.2", title:"Rate Laws and Reaction Order",
objectives:["Write a rate law","Determine reaction order from experimental data","Calculate the rate constant","Interpret units of k"],
blocks:[
  { t:"eq", hero:true, eq:"rate = k[A]^m[B]^n",
    vars:[["k","rate constant"],["m, n","reaction orders"]],
    cap:"The **overall order** is m + n." },
  { t:"warn", title:"The single most important warning in this chapter", x:"**The exponents m and n are NOT the stoichiometric coefficients.** They must be determined **experimentally**. For 2[[NO]] + [[O2]] → 2[[NO2]] the rate law happens to be rate = k[NO]²[O₂], but that is a coincidence you could not have predicted. Reading exponents off the balanced equation is the classic Chapter 13 mistake." },
  { t:"idea", title:"Why exponents cannot come from the equation", x:"A balanced equation describes the **overall** transformation. The rate depends only on the **slowest elementary step** in the mechanism, which may involve entirely different species and numbers. Only experiment reveals it." },
  { t:"h", x:"Determining order from initial-rate data" },
  { t:"steps", title:"The method of initial rates", items:[
    { do:"Find two experiments where **only one** reactant concentration changes.", why:"Everything else must be held constant to isolate one variable." },
    { do:"Compute the ratio of rates and the ratio of that concentration.", math:"rate_2/rate_1  and  [A]_2/[A]_1" },
    { do:"Solve for the exponent.", math:"(rate ratio) = (conc ratio)^m" },
    { do:"Repeat for each reactant, then substitute any experiment back to find k.", why:"k should come out the same for every experiment — a good check." }
  ]},
  { t:"table", cap:"Recognizing orders by inspection", center:true,
    head:["Concentration change","Rate change","Order"], rows:[
    ["doubled","**unchanged**","0"],
    ["doubled","**doubles** (×2)","1"],
    ["doubled","**quadruples** (×4)","2"],
    ["tripled","×9","2"],
    ["doubled","×8","3"]
  ]},
  { t:"tip", x:"Most exam problems use clean doubling or tripling, so you can read the order straight off the table above without any logarithms. If the ratios are messy, use m = log(rate ratio) / log(concentration ratio)." },
  { t:"ex", label:"Finding a rate law from data", q:"For A + B → products:  Exp 1: [A]=0.10, [B]=0.10, rate=2.0×10⁻³.  Exp 2: [A]=0.20, [B]=0.10, rate=8.0×10⁻³.  Exp 3: [A]=0.10, [B]=0.20, rate=2.0×10⁻³.  Find the rate law.",
    steps:[
      { do:"Compare experiments 1 and 2 — only [A] changed.", math:"[A] doubled, rate went 2.0\\times10^{-3} -> 8.0\\times10^{-3} = 4\\times" },
      { do:"Doubling gave a fourfold rate increase, so the order in A is 2.", math:"2^m = 4 \\Rightarrow m = 2" },
      { do:"Compare experiments 1 and 3 — only [B] changed.", math:"[B] doubled, rate unchanged" },
      { do:"No change means order zero in B.", math:"n = 0" },
      { do:"Write the rate law.", math:"rate = k[A]^2" },
      { do:"Find k using experiment 1.", math:"k = 2.0\\times10^{-3}/(0.10)^2 = 0.20 M^{-1}s^{-1}" }
    ], ans:"rate = k[A]^2 with k = 0.20 M^{-1}s^{-1}" },
  { t:"ex", label:"Two-reactant data, non-trivial ratios", q:"2NO + 2H₂ → N₂ + 2H₂O.  Trial 1: [NO]=0.00570, [H₂]=0.140, rate=7.01×10⁻⁵.  Trial 2: [NO]=0.00570, [H₂]=0.280, rate=1.40×10⁻⁴.  Trial 3: [NO]=0.0114, [H₂]=0.140, rate=2.81×10⁻⁴.  Find rate law and k.",
    steps:[
      { do:"Trials 1 and 2: only [H₂] doubles.", math:"1.40\\times10^{-4}/7.01\\times10^{-5} = 2.00 \\Rightarrow 2^n = 2,\\ n = 1" },
      { do:"Trials 1 and 3: only [NO] doubles.", math:"2.81\\times10^{-4}/7.01\\times10^{-5} = 4.01 \\Rightarrow 2^m = 4,\\ m = 2" },
      { do:"Rate law (overall third order).", math:"rate = k[NO]^2[H_2]" },
      { do:"Solve for k from trial 1.", math:"k = 7.01\\times10^{-5}/[(0.00570)^2(0.140)] = 15.4 M^{-2}s^{-1}" }
    ], ans:"rate = k[NO]^2[H_2], k = 15.4 M^{-2}s^{-1}" },
  { t:"p", x:"Orders are usually 0, 1, or 2 but can be **negative or fractional** (found only by experiment). A negative order means the species *slows* the reaction. Once you have the rate law and k, you can also compute the rate for any new set of concentrations by plugging in directly." },
  { t:"h", x:"Units of k" },
  { t:"table", cap:"The units of k reveal the overall order", center:true,
    head:["Overall order","Units of k"], rows:[
    ["0","M·s⁻¹"],
    ["1","s⁻¹"],
    ["2","M⁻¹·s⁻¹"],
    ["3","M⁻²·s⁻¹"]
  ]},
  { t:"tip", title:"A free consistency check", x:"The general pattern is **M^(1−order)·s⁻¹**. If a problem gives you k with units of s⁻¹, the reaction must be first order overall — you know the answer before doing any work. Conversely, if you derive an order but your k units disagree, you made an error." }
],
cards:[
  { front:"General form of a rate law", back:"rate = k[A]^m[B]^n. Overall order is m + n." },
  { front:"Can you get rate law exponents from the balanced equation?", back:"NO. They must be determined experimentally. The rate depends on the mechanism's slow step, not the overall stoichiometry." },
  { front:"How do you determine order by the method of initial rates?", back:"Compare two experiments where only one concentration changes. Solve (rate ratio) = (concentration ratio)^m for m." },
  { front:"Doubling a concentration changes the rate ×1, ×2, ×4 — what orders?", back:"×1 (unchanged) = zero order · ×2 = first order · ×4 = second order." },
  { front:"Units of k for zero, first, and second order", back:"Zero: M·s⁻¹ · First: s⁻¹ · Second: M⁻¹·s⁻¹. General pattern: M^(1−order)·s⁻¹." },
  { front:"What does it mean if a reactant has order zero?", back:"Its concentration does not affect the rate at all — it does not appear in the rate-determining step." },
  { front:"How can the units of k check your work?", back:"They uniquely identify the overall order. If k is in s⁻¹ the reaction is first order overall." }
],
quiz:[
  { q:"For rate = k[A][B]², the overall order is", choices:["1","2","3","4"], a:2, why:"Add the exponents: 1 + 2 = 3." },
  { q:"Doubling [A] causes the rate to increase by a factor of 4. The order in A is", choices:["0","1","2","4"], a:2, why:"2^m = 4 gives m = 2, second order in A." },
  { q:"A rate constant has units of s⁻¹. The reaction is", choices:["zero order","first order","second order","third order"], a:1, why:"Units follow M^(1−order)·s⁻¹, so an exponent of zero on M means order 1." },
  { q:"Tripling [B] leaves the rate unchanged. The order in B is", choices:["0","1","2","3"], a:0, why:"No effect on rate means the exponent is zero — B does not appear in the rate-determining step." },
  { q:"For 2[[NO]] + [[O2]] → 2[[NO2]], the rate law", choices:[
    "must be rate = k[NO]²[O₂] because of the coefficients",
    "must be determined experimentally",
    "is always first order",
    "cannot be determined"
  ], a:1, why:"Exponents come from experiment. In this case they happen to match the coefficients, but that could not be predicted in advance." },
  { q:"If tripling [A] increases the rate ninefold, the order in A is", choices:["1","2","3","9"], a:1, why:"3^m = 9 gives m = 2." },
  { q:"Data for F₂ + 2ClO₂ → 2FClO₂: (0.10, 0.010) → 0.0012 M/s; (0.10, 0.040) → 0.0048 M/s; (0.20, 0.010) → 0.0024 M/s. The rate law is", choices:["rate = k[F₂][ClO₂]","rate = k[F₂]²[ClO₂]","rate = k[F₂][ClO₂]²","rate = k[F₂]"], a:0, why:"Quadrupling [ClO₂] quadruples the rate (order 1); doubling [F₂] doubles it (order 1)." },
  { q:"A rate constant has units of M⁻²·s⁻¹. The overall order is", choices:["1","2","3","4"], a:2, why:"Units are M^(1−order)·s⁻¹; 1 − order = −2 gives order 3." },
  { q:"Halving [A] cuts the rate to one-eighth of its value. The order in A is", choices:["1","2","3","8"], a:2, why:"(1/2)^m = 1/8 gives m = 3." }
],
problems:[
  { q:"For a reaction, doubling [A] increases the rate 4×, and doubling [B] increases the rate 2×. What is the **overall order**?",
    answer:3, tol:0,
    hint:"Find each order separately, then add.",
    solution:[
      { do:"Order in A: 2^m = 4.", math:"m = 2" },
      { do:"Order in B: 2^n = 2.", math:"n = 1" },
      { do:"Overall order is the sum.", math:"2 + 1 = 3" }
    ] },
  { q:"A reaction is first order in A with rate = 0.0150 M/s when [A] = 0.300 M. What is **k** (in s⁻¹)?",
    answer:0.0500, unit:"s^-1", tol:0.02,
    hint:"For first order, k = rate / [A].",
    solution:[
      { do:"Rearrange rate = k[A].", math:"k = rate/[A]" },
      { do:"Substitute.", math:"k = 0.0150/0.300 = 0.0500 s^{-1}" }
    ] },
  { q:"For F₂ + 2ClO₂ → 2FClO₂, the rate law is rate = k[F₂][ClO₂] and trial (0.10 M F₂, 0.010 M ClO₂) gives 0.0012 M/s. What is **k** (M⁻¹s⁻¹)?",
    answer:1.2, unit:"M^-1 s^-1", tol:0.02,
    hint:"k = rate / ([F₂][ClO₂]).",
    solution:[
      { do:"Rearrange and substitute.", math:"k = 0.0012/[(0.10)(0.010)] = 1.2 M^{-1}s^{-1}" }
    ] },
  { q:"For 2NO + 2H₂ → N₂ + 2H₂O, rate = k[NO]²[H₂] with k = 15.4 M⁻²s⁻¹. What is the initial rate (M/s) when [NO] = 0.010 M and [H₂] = 0.300 M?",
    answer:4.62e-4, unit:"M/s", tol:0.02,
    hint:"Plug into the rate law.",
    solution:[
      { do:"Substitute.", math:"rate = (15.4)(0.010)^2(0.300) = 4.62\\times10^{-4} M/s" }
    ] },
  { q:"Rate data: doubling [A] gives ×4 rate; tripling [B] gives ×3 rate. With [A]=0.20 M, [B]=0.10 M, rate = 1.6×10⁻³ M/s. What is **k**?",
    answer:0.40, unit:"M^-2 s^-1", tol:0.02,
    hint:"Orders are 2 and 1, so k = rate/([A]²[B]).",
    solution:[
      { do:"Orders.", math:"m = 2,\\ n = 1" },
      { do:"Solve for k.", math:"k = 1.6\\times10^{-3}/[(0.20)^2(0.10)] = 0.40 M^{-2}s^{-1}" }
    ] }
]
},

/* ---------------- 13.3 ---------------- */
{
id:"13.3", title:"Dependence of Concentration on Time",
objectives:["Use integrated rate laws","Identify reaction order from linear plots","Calculate half-life"],
blocks:[
  { t:"p", x:"Rate laws tell you the rate *right now*. **Integrated rate laws** tell you the concentration at any time t — which is what you actually need to answer questions like *how much is left after an hour?*" },
  { t:"fig", v:"integratedRates", cap:"Each order gives a straight line for a different plot. That is how you identify the order from experimental data." },
  { t:"table", cap:"The three integrated rate laws — worth memorizing as a block", center:true,
    head:["Order","Rate law","Integrated form","Linear plot","Slope","Half-life"], rows:[
    ["**0**","rate = k","[A] = −kt + [A]₀","[A] vs t","−k","t½ = [A]₀/2k"],
    ["**1**","rate = k[A]","ln[A] = −kt + ln[A]₀","ln[A] vs t","−k","**t½ = 0.693/k**"],
    ["**2**","rate = k[A]²","1/[A] = kt + 1/[A]₀","1/[A] vs t","+k","t½ = 1/(k[A]₀)"]
  ]},
  { t:"idea", title:"How to identify order from data", x:"Take your concentration-vs-time data and make **three plots**: [A] vs t, ln[A] vs t, and 1/[A] vs t. **Whichever one comes out as a straight line tells you the order.** This is the standard experimental method and a very common exam question." },
  { t:"warn", title:"Watch the sign of the slope", x:"Zero and first order have slope **−k** (concentration is decreasing). Second order has slope **+k** (because 1/[A] increases as [A] falls). If you report a negative k, you have almost certainly mixed these up." },
  { t:"h", x:"Half-life" },
  { t:"defs", items:[
    ["Half-life (t½)","The time for the concentration to fall to half its value."]
  ]},
  { t:"idea", title:"The special property of first order", x:"**For first order only, half-life is constant** — it does not depend on the starting concentration. Every half-life takes the same amount of time regardless of how much you began with. This is why radioactive decay (always first order) can be quoted as a single number, and it is the most-tested fact in this section." },
  { t:"table", cap:"How half-life depends on starting concentration", center:true,
    head:["Order","t½ formula","Effect of doubling [A]₀"], rows:[
    ["0","[A]₀/2k","half-life **doubles**"],
    ["1","0.693/k","half-life **unchanged**"],
    ["2","1/(k[A]₀)","half-life **halves**"]
  ]},
  { t:"ex", label:"First-order calculation", q:"A first-order reaction has k = 0.0250 s⁻¹ and [A]₀ = 0.800 M. What is [A] after 60.0 s, and what is the half-life?",
    steps:[
      { do:"Use the integrated first-order law.", math:"ln[A] = -kt + ln[A]_0" },
      { do:"Substitute.", math:"ln[A] = -(0.0250)(60.0) + ln(0.800)" },
      { do:"Evaluate each term.", math:"ln[A] = -1.500 + (-0.2231) = -1.723" },
      { do:"Exponentiate to recover [A].", math:"[A] = e^{-1.723} = 0.179 M" },
      { do:"Half-life from the formula.", math:"t_{1/2} = 0.693/0.0250 = 27.7 s" },
      { do:"Check: 60 s is about 2.2 half-lives, and 0.800/2^{2.2} \\approx 0.17.", why:"Consistent — always sanity-check with half-lives." }
    ], ans:"[A] = 0.179 M,  t_{1/2} = 27.7 s" },
  { t:"ex", label:"Time to reach a target concentration", q:"Sucrose hydrolysis is first order with k = 6.2×10⁻⁵ s⁻¹. How long for [sucrose] to drop from 0.40 M to 0.30 M?",
    steps:[
      { do:"Rearrange the first-order law for t.", math:"t = \\frac{\\ln([A]_0/[A])}{k}" },
      { do:"Substitute.", math:"t = \\ln(0.40/0.30)/(6.2\\times10^{-5}) = 0.2877/6.2\\times10^{-5}" },
      { do:"Compute.", math:"= 4.64\\times10^{3} s \\approx 77 min" }
    ], ans:"4.6 x 10^3 s" },
  { t:"ex", label:"Second-order concentration", q:"2NOCl → 2NO + Cl₂ has rate = (0.020 M⁻¹s⁻¹)[NOCl]². Starting from 0.050 M, find [NOCl] after 30 min.",
    steps:[
      { do:"Use the second-order law; convert 30 min to 1800 s.", math:"\\frac{1}{[A]} = \\frac{1}{[A]_0} + kt" },
      { do:"Substitute.", math:"1/[A] = 1/0.050 + (0.020)(1800) = 20 + 36 = 56" },
      { do:"Invert.", math:"[A] = 0.0179 M" }
    ], ans:"0.0179 M" },
  { t:"ex", label:"Radiocarbon dating", q:"A wood sample has 58% of its original ¹⁴C. Half-life 5730 y. Find its age.",
    steps:[
      { do:"First-order decay; k from the half-life.", math:"k = 0.693/5730 = 1.21\\times10^{-4} y^{-1}" },
      { do:"Solve for t with [A]/[A]₀ = 0.58.", math:"t = \\ln(1/0.58)/k = 0.5447/(1.21\\times10^{-4})" },
      { do:"Compute.", math:"t = 4.5\\times10^{3} y" }
    ], ans:"about 4500 y" },
  { t:"tip", title:"The half-life shortcut", x:"When the elapsed time is a whole number of half-lives, skip the logarithms entirely. After n half-lives the fraction remaining is **(½)ⁿ**. After 3 half-lives, 12.5% remains; after 4, 6.25%. Many exam questions are designed around exactly this." }
],
cards:[
  { front:"Integrated rate law for **zero** order", back:"[A] = −kt + [A]₀. Plot [A] vs t for a straight line with slope −k." },
  { front:"Integrated rate law for **first** order", back:"ln[A] = −kt + ln[A]₀. Plot ln[A] vs t for a straight line with slope −k." },
  { front:"Integrated rate law for **second** order", back:"1/[A] = kt + 1/[A]₀. Plot 1/[A] vs t for a straight line with slope +k." },
  { front:"How do you determine order from concentration-time data?", back:"Make three plots — [A], ln[A], and 1/[A] versus t. Whichever is linear identifies the order." },
  { front:"Half-life formulas for the three orders", back:"Zero: [A]₀/2k · First: 0.693/k · Second: 1/(k[A]₀)." },
  { front:"What is special about first-order half-life?", back:"It is CONSTANT — independent of starting concentration. This is why radioactive decay has a single quoted half-life." },
  { front:"What fraction remains after n half-lives?", back:"(½)ⁿ. After 3 half-lives 12.5% remains; after 4, 6.25%." },
  { front:"Which order has a POSITIVE slope on its linear plot?", back:"Second order. Slope is +k because 1/[A] increases as [A] decreases." }
],
quiz:[
  { q:"A plot of ln[A] vs time is linear. The reaction is", choices:["zero order","first order","second order","third order"], a:1, why:"The first-order integrated law is ln[A] = −kt + ln[A]₀, which is linear in ln[A] versus t." },
  { q:"For a first-order reaction with k = 0.0693 s⁻¹, the half-life is", choices:["0.10 s","1.0 s","10. s","100 s"], a:2, why:"t½ = 0.693/k = 0.693/0.0693 = 10.0 s." },
  { q:"After **3 half-lives**, what fraction of the original reactant remains?", choices:["1/2","1/4","1/8","1/16"], a:2, why:"(½)³ = 1/8 = 12.5%." },
  { q:"For which order is half-life **independent** of the starting concentration?", choices:["zero","first","second","all of them"], a:1, why:"t½ = 0.693/k contains no concentration term. Zero and second order both depend on [A]₀." },
  { q:"A plot of 1/[A] vs t is linear with a positive slope. The rate constant equals", choices:["the negative of the slope","the slope","the y-intercept","1/slope"], a:1, why:"The second-order integrated law is 1/[A] = kt + 1/[A]₀, so the slope is directly +k." },
  { q:"A first-order reaction has k = 6.82×10⁻³ s⁻¹. A 2.00 L vessel starts with 0.0250 mol N₂O₅. How many moles remain after 150 s?", choices:["0.00899 mol","0.0100 mol","0.0180 mol","0.256 mol"], a:0, calc:0.00899, why:"Moles follow the same law: n = 0.0250·e^(−(6.82e-3)(150)) = 0.0250·e^(−1.023) = 0.00899 mol (volume cancels in the ratio)." },
  { q:"A second-order reaction has t½ = 20 s at [A]₀ = 0.10 M. At [A]₀ = 0.20 M the half-life is", choices:["5.0 s","10. s","20. s","40. s"], a:1, why:"t½ = 1/(k[A]₀) is inversely proportional to [A]₀: doubling [A]₀ halves it." },
  { q:"A 14C sample has decayed by 22.0% of its original amount. The age (t½ = 5730 y) is", choices:["2050 y","1260 y","4500 y","6300 y"], a:0, calc:2054, why:"78.0% remains: t = ln(1/0.780)/(0.693/5730) = 0.2485/1.21e-4 = 2.05×10³ y." },
  { q:"For a **zero-order** reaction, doubling the initial concentration", choices:[
    "halves the half-life",
    "doubles the half-life",
    "leaves the half-life unchanged",
    "makes it first order"
  ], a:1, why:"t½ = [A]₀/2k is directly proportional to [A]₀." }
],
problems:[
  { q:"A first-order reaction has a half-life of 25.0 s. What is **k** in s⁻¹?",
    answer:0.0277, unit:"s^-1", tol:0.03,
    hint:"Rearrange t½ = 0.693/k.",
    solution:"k = 0.693 / 25.0 = 0.0277 s⁻¹." },
  { q:"A first-order reaction has k = 0.100 s⁻¹ and [A]₀ = 1.00 M. What is **[A]** (M) after 10.0 s?",
    answer:0.368, unit:"M", tol:0.03,
    hint:"ln[A] = −kt + ln[A]₀, then exponentiate.",
    solution:[
      { do:"Substitute into the integrated law.", math:"\\ln[A] = -(0.100)(10.0) + \\ln(1.00) = -1.00 + 0" },
      { do:"Exponentiate.", math:"[A] = e^{-1.00} = 0.368 M" },
      { do:"Note that kt = 1 always leaves 1/e = 36.8% remaining.", why:"A useful landmark." }
    ] },
  { q:"A radioactive isotope has a half-life of 8.00 days. What **percent** remains after 24.0 days?",
    answer:12.5, unit:"%", tol:0.02,
    hint:"How many half-lives is 24 days? Use (½)ⁿ.",
    solution:[
      { do:"Count half-lives.", math:"24.0/8.00 = 3 half-lives" },
      { do:"Apply the fraction formula.", math:"(1/2)^3 = 1/8 = 0.125" },
      { do:"Convert to percent.", math:"= 12.5 \\%" }
    ] },
  { q:"Sucrose hydrolysis is first order, k = 6.2×10⁻⁵ s⁻¹, [A]₀ = 0.40 M. What is [A] (M) after 2.00 h?",
    answer:0.256, unit:"M", tol:0.02,
    hint:"Convert 2.00 h to seconds first.",
    solution:[
      { do:"Time in seconds.", math:"t = 7200 s" },
      { do:"Exponent.", math:"kt = (6.2\\times10^{-5})(7200) = 0.446" },
      { do:"Evaluate.", math:"[A] = 0.40e^{-0.446} = 0.256 M" }
    ] },
  { q:"A first-order reaction has k = 6.2×10⁻⁵ s⁻¹. How long (s) for [A] to fall from 0.40 M to 0.30 M?",
    answer:4640, unit:"s", tol:0.02,
    hint:"t = ln([A]₀/[A])/k.",
    solution:[
      { do:"Substitute.", math:"t = \\ln(0.40/0.30)/(6.2\\times10^{-5}) = 0.2877/6.2\\times10^{-5} = 4.64\\times10^{3} s" }
    ] },
  { q:"2NOCl → 2NO + Cl₂ with rate = (0.020 M⁻¹s⁻¹)[NOCl]². Starting at 0.050 M, what is [NOCl] (M) after 30.0 min?",
    answer:0.0179, unit:"M", tol:0.02,
    hint:"Second-order: 1/[A] = 1/[A]₀ + kt, t in seconds.",
    solution:[
      { do:"Substitute.", math:"1/[A] = 20 + (0.020)(1800) = 56" },
      { do:"Invert.", math:"[A] = 0.0179 M" }
    ] },
  { q:"A first-order reaction has k = 6.2×10⁻⁵ s⁻¹. What is the half-life in **hours**?",
    answer:3.10, unit:"h", tol:0.02,
    hint:"t½ = 0.693/k, then divide by 3600.",
    solution:[
      { do:"Compute in seconds.", math:"t_{1/2} = 0.693/6.2\\times10^{-5} = 1.118\\times10^{4} s" },
      { do:"Convert.", math:"= 3.10 h" }
    ] },
  { q:"A wood sample retains 58% of its original ¹⁴C (t½ = 5730 y). What is its age in years?",
    answer:4500, unit:"y", tol:0.02,
    hint:"Find k from t½, then t = ln(1/0.58)/k.",
    solution:[
      { do:"k.", math:"k = 0.693/5730 = 1.21\\times10^{-4} y^{-1}" },
      { do:"t.", math:"t = \\ln(1/0.58)/k = 4.5\\times10^{3} y" }
    ] },
  { q:"A second-order reaction has k = 0.020 M⁻¹s⁻¹ and [A]₀ = 0.050 M. What is the half-life (s)?",
    answer:1000, unit:"s", tol:0.02,
    hint:"t½ = 1/(k[A]₀).",
    solution:[
      { do:"Substitute.", math:"t_{1/2} = 1/[(0.020)(0.050)] = 1.0\\times10^{3} s" }
    ] }
]
},

/* ---------------- 13.4 ---------------- */
{
id:"13.4", title:"Temperature and the Arrhenius Equation",
objectives:["Explain how temperature affects rate","Define activation energy","Use the Arrhenius equation","Interpret an Arrhenius plot"],
blocks:[
  { t:"fig", v:"energyProfile", cap:"The reaction energy profile. Activation energy is the barrier from reactants to the transition state." },
  { t:"defs", items:[
    ["Activation energy (Ea)","The minimum energy a collision must have to react. The barrier height."],
    ["Transition state (activated complex)","The highest-energy arrangement along the path — partially broken and partially formed bonds. It exists for femtoseconds and cannot be isolated."]
  ]},
  { t:"warn", title:"Ea and ΔH are completely different quantities", x:"**Ea** is the barrier height from reactants up to the peak — it controls the **rate**. **ΔH** is the difference between reactant and product levels — it controls the **energetics**. A reaction can be strongly exothermic (very negative ΔH) and still be immeasurably slow if Ea is large. Diamond converting to graphite is thermodynamically favorable and takes geological time." },
  { t:"eq", hero:true, eq:"k = A e^{-E_a/RT}",
    vars:[["A","frequency factor — collision rate and orientation"],["E_a","activation energy, J/mol"],["R","8.314 J/mol·K"],["T","kelvin"]],
    cap:"The **Arrhenius equation**. Note that R here is 8.314, not 0.08206." },
  { t:"eq", hero:true, eq:"\\ln k = -\\frac{E_a}{R}\\left(\\frac{1}{T}\\right) + \\ln A",
    cap:"The linear form. Plot **ln k vs 1/T** to get a straight line with slope **−Ea/R**." },
  { t:"fig", v:"arrhenius", cap:"An Arrhenius plot. The steeper the slope, the larger the activation energy." },
  { t:"eq", eq:"\\ln\\left(\\frac{k_2}{k_1}\\right) = \\frac{E_a}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)",
    cap:"The two-point form, for when you have k at two temperatures. Note the order: **1/T₁ − 1/T₂**." },
  { t:"warn", x:"Two unit traps in every Arrhenius problem: use **R = 8.314 J/mol·K** (not 0.08206), and if Ea is given in kJ/mol **convert it to J/mol** first. Getting an Ea of 50 000 kJ/mol is the signature of skipping that conversion." },
  { t:"ex", label:"Two-point Arrhenius", q:"A reaction has k = 0.0100 s⁻¹ at 300. K and k = 0.0800 s⁻¹ at 320. K. Find Ea.",
    steps:[
      { do:"Write the two-point form.", math:"\\ln(k_2/k_1) = \\frac{E_a}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)" },
      { do:"Compute the left side.", math:"\\ln(0.0800/0.0100) = \\ln(8.00) = 2.079" },
      { do:"Compute the temperature term.", math:"\\frac{1}{300} - \\frac{1}{320} = 0.003333 - 0.003125 = 2.083\\times10^{-4}" },
      { do:"Solve for Ea.", math:"E_a = (2.079)(8.314)/(2.083\\times10^{-4})" },
      { do:"Compute.", math:"= 8.30\\times10^4 J/mol = 83.0 kJ/mol" }
    ], ans:"E_a = 83.0 kJ/mol" },
  { t:"ex", label:"Ea from lnk vs 1/T data (3 points)", q:"2NO₂ → 2NO + O₂: k = 0.00300 (500 K), 0.291 (600 K), 7.39 (700 K). Find Ea.",
    steps:[
      { do:"Use the endpoints (a plot through all three gives the same line).", math:"\\ln(7.39/0.00300) = 7.809" },
      { do:"Temperature term.", math:"\\frac{1}{500} - \\frac{1}{700} = 5.714\\times10^{-4}" },
      { do:"Solve.", math:"E_a = (7.809)(8.314)/(5.714\\times10^{-4}) = 1.136\\times10^{5} J/mol = 114 kJ/mol" }
    ], ans:"E_a = 114 kJ/mol" },
  { t:"h", x:"Collision theory" },
  { t:"p", x:"A collision gives product only if it has (1) enough **energy** (≥ Ea), (2) the right **orientation** (steric factor), and (3) happens often enough (**frequency**). A and the exponential carry these: A holds frequency and orientation, e^(−Ea/RT) is the fraction with enough energy. Raising T increases k for **all** reactions, endo- or exothermic." },
  { t:"h", x:"Catalysts" },
  { t:"idea", title:"What a catalyst does and does not do", x:"A catalyst provides an **alternative pathway with a lower Ea**. It **does not** change ΔH, does not change the equilibrium constant, and is not consumed. It speeds the forward and reverse reactions **equally** — it gets you to equilibrium faster without changing where equilibrium is." },
  { t:"table", cap:"Catalyst types", center:true, head:["Type","Definition","Example"], rows:[
    ["**Homogeneous**","same phase as the reactants","enzymes in solution, [[Cl]] atoms destroying ozone"],
    ["**Heterogeneous**","different phase, usually a solid surface","platinum in a catalytic converter"]
  ]},
  { t:"p", x:"A useful rule of thumb: for many reactions near room temperature, **a 10 °C rise roughly doubles the rate**. That comes directly from the exponential in the Arrhenius equation and explains why refrigeration preserves food." }
],
cards:[
  { front:"Define **activation energy**", back:"The minimum energy a collision must have to produce a reaction — the height of the barrier to the transition state." },
  { front:"What is the transition state?", back:"The highest-energy arrangement along the reaction path, with bonds partially broken and formed. It lasts femtoseconds and cannot be isolated." },
  { front:"How do Ea and ΔH differ?", back:"**Ea** is the barrier height and controls RATE. **ΔH** is the reactant-to-product energy difference and controls ENERGETICS. They are independent." },
  { front:"The Arrhenius equation", back:"k = A·e^(−Ea/RT), with R = 8.314 J/mol·K." },
  { front:"Linear form of the Arrhenius equation", back:"ln k = −(Ea/R)(1/T) + ln A. Plot ln k vs 1/T; the slope is −Ea/R." },
  { front:"Two-point Arrhenius equation", back:"ln(k₂/k₁) = (Ea/R)(1/T₁ − 1/T₂). Watch the order of the temperature terms." },
  { front:"What does a catalyst change and not change?", back:"**Changes**: lowers Ea, speeds both directions equally. **Does not change**: ΔH, K_eq, or the position of equilibrium. It is not consumed." },
  { front:"Homogeneous vs heterogeneous catalyst", back:"**Homogeneous**: same phase as reactants (enzymes). **Heterogeneous**: different phase, usually a solid surface (catalytic converter)." },
  { front:"Rule of thumb for temperature and rate", back:"Near room temperature, a 10 °C rise roughly doubles the reaction rate." }
],
quiz:[
  { q:"A catalyst increases reaction rate by", choices:[
    "increasing the temperature",
    "lowering the activation energy via an alternative pathway",
    "making the reaction more exothermic",
    "shifting the equilibrium toward products"
  ], a:1, why:"It offers a lower-barrier route. It does not change ΔH or the equilibrium position." },
  { q:"On an Arrhenius plot of ln k vs 1/T, the slope equals", choices:["Ea/R","−Ea/R","ln A","−A"], a:1, why:"From ln k = −(Ea/R)(1/T) + ln A, the coefficient of 1/T is the slope: −Ea/R." },
  { q:"Increasing temperature increases rate mainly because", choices:[
    "the activation energy decreases",
    "a larger fraction of collisions exceed Ea",
    "molecules get bigger",
    "ΔH becomes more negative"
  ], a:1, why:"Temperature does not change Ea. It shifts the energy distribution so more molecules clear the existing barrier." },
  { q:"A reaction with a **large** Ea is", choices:[
    "fast and insensitive to temperature",
    "slow and very sensitive to temperature",
    "always exothermic",
    "always spontaneous"
  ], a:1, why:"A high barrier means few collisions succeed, so the reaction is slow. It is also more temperature-sensitive, because the exponential term changes faster." },
  { q:"A catalyst affects the equilibrium constant K by", choices:["increasing it","decreasing it","not changing it","making it zero"], a:2, why:"It speeds forward and reverse reactions equally, so you reach the same equilibrium faster. K is a thermodynamic quantity and is untouched." },
  { q:"k = 11.5 s⁻¹ at 25 °C and 27.3 s⁻¹ at 56 °C. Ea is about", choices:["22.8 kJ/mol","2.28 kJ/mol","68 kJ/mol","228 kJ/mol"], a:0, calc:22.75, why:"T in K: 298.15 and 329.15. ln(27.3/11.5) = 0.865; 1/T₁ − 1/T₂ = 3.159e-4; Ea = 0.865·8.314/3.159e-4 = 2.28×10⁴ J/mol = 22.8 kJ/mol." },
  { q:"Which factors appear in the pre-exponential term A?", choices:["collision frequency and orientation","activation energy","temperature","ΔH"], a:0, why:"A = frequency × steric factor; Ea and T sit in the exponent." },
  { q:"Which R value belongs in the Arrhenius equation?", choices:["0.08206 L·atm/mol·K","8.314 J/mol·K","62.36 L·torr/mol·K","96485 C/mol"], a:1, why:"Arrhenius is an energy relationship, so R must be in joules." }
],
problems:[
  { q:"A reaction has k = 2.00 × 10⁻³ s⁻¹ at 300. K and Ea = 60.0 kJ/mol. What is **k** at 320. K?",
    answer:0.00899, unit:"s^-1", tol:0.03,
    hint:"Use the two-point form. Convert Ea to J/mol first.",
    solution:[
      { do:"Convert Ea and set up.", math:"E_a = 60{,}000 J/mol" },
      { do:"Compute the temperature term.", math:"\\frac{1}{300} - \\frac{1}{320} = 2.083\\times10^{-4}" },
      { do:"Compute ln(k₂/k₁).", math:"(60{,}000/8.314)(2.083\\times10^{-4}) = 1.503" },
      { do:"Exponentiate and multiply.", math:"k_2 = (2.00\\times10^{-3})e^{1.503} = 8.99\\times10^{-3} s^{-1}" }
    ] },
  { q:"An Arrhenius plot has a slope of −5.00 × 10³ K. What is **Ea** in kJ/mol?",
    answer:41.6, unit:"kJ/mol", tol:0.03,
    hint:"slope = −Ea/R, so Ea = −slope × R.",
    solution:[
      { do:"Rearrange.", math:"E_a = -slope \\times R = (5.00\\times10^3)(8.314)" },
      { do:"Compute in J/mol.", math:"= 41{,}570 J/mol" },
      { do:"Convert to kJ/mol.", math:"= 41.6 kJ/mol" }
    ] },
  { q:"k = 11.5 s⁻¹ at 25 °C and 27.3 s⁻¹ at 56 °C. What is **Ea** in kJ/mol?",
    answer:22.8, unit:"kJ/mol", tol:0.03,
    hint:"Convert °C to K. Ea = R ln(k₂/k₁)/(1/T₁ − 1/T₂).",
    solution:[
      { do:"Kelvin.", math:"T_1 = 298.15,\\ T_2 = 329.15" },
      { do:"Terms.", math:"\\ln(27.3/11.5) = 0.8647;\\ 1/T_1 - 1/T_2 = 3.159\\times10^{-4}" },
      { do:"Solve.", math:"E_a = (0.8647)(8.314)/(3.159\\times10^{-4}) = 2.28\\times10^4 J/mol = 22.8 kJ/mol" }
    ] },
  { q:"k = 0.75 s⁻¹ at 25 °C and Ea = 47.1 kJ/mol. What is **k** (s⁻¹) at 75 °C?",
    answer:11.5, unit:"s^-1", tol:0.03,
    hint:"Use the two-point form with Ea in J/mol and T in K.",
    solution:[
      { do:"Terms.", math:"1/298.15 - 1/348.15 = 4.817\\times10^{-4}" },
      { do:"Exponent.", math:"(47100/8.314)(4.817\\times10^{-4}) = 2.729" },
      { do:"Evaluate.", math:"k_2 = 0.75e^{2.729} = 11.5 s^{-1}" }
    ] },
  { q:"2NO₂ → 2NO + O₂: k = 0.00300 at 500 K and 7.39 at 700 K. What is **Ea** (kJ/mol)?",
    answer:114, unit:"kJ/mol", tol:0.03,
    hint:"Two-point form.",
    solution:[
      { do:"Substitute.", math:"E_a = (8.314)\\ln(7.39/0.00300)/(1/500 - 1/700) = 1.136\\times10^5 J/mol" },
      { do:"Convert.", math:"= 114 kJ/mol" }
    ] }
]
},

/* ---------------- 13.5 ---------------- */
{
id:"13.5", title:"Catalysis",
objectives:["Describe how catalysts work","Distinguish homogeneous, heterogeneous, and enzyme catalysis","Interpret catalyzed energy profiles"],
blocks:[
  { t:"p", x:"A **catalyst** speeds a reaction without being consumed. It participates in the mechanism — it is used in an early step and regenerated in a later one — so it appears in the mechanism but not in the overall balanced equation." },
  { t:"fig", v:"energyProfile", cap:"The dashed green path is the catalyzed route. Lower barrier, identical start and end points." },
  { t:"idea", title:"The distinction from an intermediate", x:"A **catalyst** is **consumed early and regenerated later** — it appears on the left of an early step and the right of a later one. An **intermediate** is **produced early and consumed later** — the reverse pattern. Both cancel from the overall equation, and telling them apart is a standard exam question. Look at which side it appears on first." },
  { t:"table", cap:"Three kinds of catalysis", head:["Type","Phase","How it works","Example"], rows:[
    ["**Homogeneous**","same as reactants","forms an intermediate complex in solution","[[Cl]] radicals catalyzing ozone destruction"],
    ["**Heterogeneous**","different, usually solid","reactants adsorb onto the surface, bonds weaken, products desorb","Pt/Pd/Rh in a catalytic converter"],
    ["**Enzyme**","biological, in solution","substrate binds a specific active site","catalase decomposing [[H2O2]]"]
  ]},
  { t:"steps", title:"How a heterogeneous catalyst works", items:[
    { do:"**Adsorption** — reactant molecules stick to the solid surface.", why:"This concentrates them and holds them in place." },
    { do:"**Bond weakening** — surface interaction stretches and weakens the reactant bonds.", why:"This is what lowers the activation energy." },
    { do:"**Reaction** — the weakened molecules react with each other on the surface.", why:"Also improves orientation, since the surface holds them favorably." },
    { do:"**Desorption** — products leave, freeing the surface for the next cycle.", why:"The catalyst is fully regenerated." }
  ]},
  { t:"p", x:"**Enzymes** are extraordinary catalysts. Catalase speeds the decomposition of hydrogen peroxide by a factor of roughly 10¹⁷. They are also highly **specific**, because the substrate must fit the active site — one enzyme typically catalyzes one reaction." },
  { t:"warn", x:"Because a catalyst lowers Ea for the forward *and* reverse directions by the same amount, it can never shift an equilibrium. If a problem claims a catalyst increases yield at equilibrium, that is wrong — it only increases the **rate** at which the same equilibrium is reached." },
  { t:"p", x:"**Catalyst poisoning** is why leaded gasoline was banned. Lead binds irreversibly to the platinum surface in a catalytic converter, occupying the active sites permanently and destroying the catalyst." }
],
cards:[
  { front:"What is a catalyst?", back:"A substance that speeds a reaction by lowering Ea, participating in the mechanism but being regenerated and not consumed overall." },
  { front:"Catalyst vs intermediate — how do you tell them apart?", back:"**Catalyst**: consumed early, regenerated later (appears on the LEFT first). **Intermediate**: produced early, consumed later (appears on the RIGHT first)." },
  { front:"The four steps of heterogeneous catalysis", back:"Adsorption onto the surface → bond weakening → reaction → desorption of products." },
  { front:"Why can a catalyst never shift an equilibrium?", back:"It lowers Ea equally in both directions, so forward and reverse rates increase by the same factor. K is unchanged." },
  { front:"Why are enzymes so specific?", back:"The substrate must fit the enzyme's active site, so one enzyme typically catalyzes only one reaction." },
  { front:"What is catalyst poisoning?", back:"A substance binding irreversibly to active sites, permanently deactivating the catalyst. Lead poisoning platinum is why leaded gasoline was banned." }
],
quiz:[
  { q:"In a mechanism, a species that appears as a **reactant in step 1 and a product in step 2** is", choices:["an intermediate","a catalyst","a product","a transition state"], a:1, why:"Consumed first, regenerated later — that is the catalyst pattern. An intermediate shows the reverse order." },
  { q:"A **heterogeneous** catalyst is one that", choices:[
    "is in the same phase as the reactants",
    "is in a different phase, usually a solid surface",
    "is consumed in the reaction",
    "changes the equilibrium constant"
  ], a:1, why:"Different phase from the reactants — typically a solid catalyzing gas or solution reactions." },
  { q:"Adding a catalyst to a system at equilibrium will", choices:[
    "shift toward products",
    "shift toward reactants",
    "have no effect on the position of equilibrium",
    "increase K"
  ], a:2, why:"Both directions speed up equally, so the equilibrium position and K are unchanged." },
  { q:"The first step of heterogeneous catalysis is", choices:["desorption","adsorption onto the surface","dissolution","ionization"], a:1, why:"Reactants must first stick to the surface, which concentrates them and weakens their bonds." },
  { q:"Br⁻ catalyzes 2H₂O₂ → 2H₂O + O₂ in aqueous solution. This is", choices:["homogeneous catalysis","heterogeneous catalysis","enzyme catalysis","an intermediate"], a:0, why:"Br⁻(aq) is in the same phase as the reactants." },
  { q:"MnO₂(s) catalyzes the decomposition of H₂O₂(aq). This is", choices:["homogeneous catalysis","heterogeneous catalysis","enzyme catalysis","not catalysis"], a:1, why:"A solid catalyst in a different phase from the aqueous reactant is heterogeneous." },
  { q:"On an energy diagram, adding a catalyst changes", choices:["the height of the barrier only","ΔH only","reactant and product energies","both ΔH and Ea"], a:0, why:"Catalyst lowers Ea; reactant and product levels (hence ΔH) are unchanged." },
  { q:"Enzymes are highly specific because", choices:[
    "they are proteins",
    "the substrate must fit the active site",
    "they work only at high temperature",
    "they are consumed"
  ], a:1, why:"The geometric and chemical fit of substrate to active site determines which reaction is catalyzed." }
],
problems:[
  { q:"A catalyst lowers Ea of a reaction from 75.0 to 50.0 kJ/mol. By what factor does k increase at 298 K (same A)?",
    answer:2.4e4, unit:"", tol:0.1,
    hint:"ratio = e^(ΔEa/RT), ΔEa in J/mol.",
    solution:[
      { do:"Exponent.", math:"\\Delta E_a/RT = 25000/(8.314 \\times 298) = 10.09" },
      { do:"Evaluate.", math:"e^{10.09} = 2.4\\times10^{4}" }
    ] },
  { q:"A catalyst changes the activation energy but leaves ΔH unchanged. By how much (kJ/mol) does it change the **reverse** Ea if forward Ea drops by 25.0 kJ/mol?",
    answer:25.0, unit:"kJ/mol", tol:0.01,
    hint:"Same lowered peak, same start and end levels.",
    solution:"The barrier peak drops by 25.0 kJ/mol relative to both reactants and products (products stay at the same level since ΔH is unchanged), so Ea(reverse) also drops by 25.0 kJ/mol." }
]
},

/* ---------------- 13.6 ---------------- */
{
id:"13.6", title:"Reaction Mechanisms",
objectives:["Define elementary steps and molecularity","Identify the rate-determining step","Verify a mechanism against the rate law","Identify intermediates and catalysts"],
blocks:[
  { t:"defs", items:[
    ["Mechanism","The sequence of elementary steps by which a reaction actually occurs."],
    ["Elementary step","A single molecular event — one collision or one bond breaking. Not further decomposable."],
    ["Molecularity","The number of species colliding in one elementary step: **unimolecular** (1), **bimolecular** (2), **termolecular** (3, rare)."],
    ["Rate-determining step (RDS)","The slowest elementary step. It controls the overall rate."]
  ]},
  { t:"idea", title:"The one place where coefficients DO become exponents", x:"For an **elementary step** — and only for an elementary step — the rate law can be written directly from its molecularity. A bimolecular step A + B → C has rate = k[A][B]. This is the exception to the rule from section 13.2, and it works because an elementary step *is* the actual molecular event." },
  { t:"analogy", x:"The rate-determining step is the narrowest point on a highway. If one lane closes for a mile, it does not matter how wide the rest of the road is — total throughput is set by the bottleneck. Speeding up any other step changes nothing." },
  { t:"steps", title:"Validating a proposed mechanism", items:[
    { do:"**The elementary steps must add up to the overall balanced equation.**", why:"Intermediates and catalysts cancel out." },
    { do:"**The rate law predicted by the RDS must match the experimental rate law.**", why:"This is the real test — a mechanism that predicts the wrong rate law is wrong." },
    { do:"**Every step must be chemically reasonable.**", why:"Termolecular steps are very rare because three-body collisions are improbable." }
  ]},
  { t:"ex", label:"Checking a mechanism", q:"For 2[[NO2]] + [[F2]] → 2[[NO2F]], the experimental rate law is rate = k[NO₂][F₂]. Is this mechanism consistent?  Step 1 (slow): [[NO2]] + [[F2]] → [[NO2F]] + F.  Step 2 (fast): [[NO2]] + F → [[NO2F]].",
    steps:[
      { do:"Add the steps and check the overall equation.", math:"2NO_2 + F_2 -> 2NO_2F  \\checkmark" },
      { do:"Identify the intermediate.", why:"F is produced in step 1 and consumed in step 2 — an intermediate, so it cancels." },
      { do:"Write the rate law from the slow step, using its molecularity.", math:"rate = k[NO_2][F_2]" },
      { do:"Compare with experiment.", why:"They match exactly." },
      { do:"Both tests pass, so the mechanism is consistent.", why:"Note this does not PROVE the mechanism — it only means it has not been ruled out." }
    ], ans:"Yes — the steps sum correctly and the RDS gives the observed rate law" },
  { t:"warn", title:"A consistent mechanism is not a proven mechanism", x:"Passing both tests shows the mechanism is **plausible**, not correct. Several mechanisms can predict the same rate law. Mechanisms are supported by evidence and can always be overturned — this is the honest scientific position and it does get tested." },
  { t:"h", x:"When the slow step is not first" },
  { t:"p", x:"If a fast equilibrium precedes the slow step, the rate law from the RDS may contain an **intermediate** — which cannot appear in a final rate law, because you cannot measure its concentration. You substitute for it using the equilibrium of the earlier fast step." },
  { t:"ex", label:"Fast equilibrium before the RDS", q:"Step 1 (fast, reversible): 2[[NO]] ⇌ [[N2O2]].  Step 2 (slow): [[N2O2]] + [[O2]] → 2[[NO2]].  Derive the rate law.",
    steps:[
      { do:"Write the rate law from the slow step.", math:"rate = k_2[N_2O_2][O_2]" },
      { do:"N₂O₂ is an intermediate, so it must be eliminated.", why:"Rate laws may only contain measurable species." },
      { do:"Use the fast equilibrium: forward rate equals reverse rate.", math:"k_1[NO]^2 = k_{-1}[N_2O_2]" },
      { do:"Solve for the intermediate.", math:"[N_2O_2] = (k_1/k_{-1})[NO]^2" },
      { do:"Substitute back.", math:"rate = k_2(k_1/k_{-1})[NO]^2[O_2] = k[NO]^2[O_2]" }
    ], ans:"rate = k[NO]^2[O_2]" },
  { t:"ex", label:"Slow step second but intermediate-free", q:"Step 1 (slow): NO₂ + O₃ → NO₃ + O₂.  Step 2 (fast): NO₃ + NO₂ → N₂O₅.  Find the overall equation, intermediate, and rate law.",
    steps:[
      { do:"Add steps and cancel.", math:"2NO_2 + O_3 \\to N_2O_5 + O_2" },
      { do:"NO₃ is produced in step 1, consumed in step 2.", why:"Intermediate. No catalyst." },
      { do:"Rate law from slow step 1.", math:"rate = k[NO_2][O_3]" }
    ], ans:"overall 2NO2 + O3 -> N2O5 + O2; intermediate NO3; rate = k[NO2][O3]" },
  { t:"ex", label:"Catalyst and intermediates together", q:"Step 1: H₂O₂ + 2Br⁻ → Br₂ + 2OH⁻.  Step 2: H₂O₂ + Br₂ + 2OH⁻ → 2Br⁻ + 2H₂O + O₂.  Identify overall equation, catalyst, intermediates.",
    steps:[
      { do:"Add and cancel Br⁻, Br₂, OH⁻.", math:"2H_2O_2 \\to 2H_2O + O_2" },
      { do:"Br⁻ is a reactant in step 1 and product in step 2.", why:"Catalyst." },
      { do:"Br₂ and OH⁻ are made in step 1 and used in step 2.", why:"Intermediates." }
    ], ans:"2H2O2 -> 2H2O + O2; catalyst Br-; intermediates Br2, OH-" },
  { t:"tip", title:"How to spot intermediates and catalysts fast", x:"Scan the mechanism for any species **not** in the overall equation. Then check where it first appears: on the **right** of an early step means **intermediate**; on the **left** of an early step means **catalyst**." }
],
cards:[
  { front:"What is an **elementary step**?", back:"A single molecular event — one collision or bond change — that cannot be broken down further." },
  { front:"Define **molecularity**", back:"The number of species colliding in an elementary step: unimolecular (1), bimolecular (2), termolecular (3, rare)." },
  { front:"When CAN you write a rate law from coefficients?", back:"Only for an ELEMENTARY step, where the coefficients are the actual molecularity. Never from an overall balanced equation." },
  { front:"What is the rate-determining step?", back:"The slowest elementary step. It acts as a bottleneck and controls the overall rate." },
  { front:"Two requirements for a valid mechanism", back:"1) The steps must sum to the overall balanced equation. 2) The RDS must predict the experimentally observed rate law." },
  { front:"Does a consistent mechanism prove itself correct?", back:"No. Several mechanisms can predict the same rate law. Consistency means plausible, not proven." },
  { front:"How do you eliminate an intermediate from a rate law?", back:"Use the equilibrium expression from the preceding fast step to express it in terms of measurable species, then substitute." },
  { front:"How do you distinguish intermediate from catalyst in a mechanism?", back:"Find the species not in the overall equation. Appears on the RIGHT first = intermediate. Appears on the LEFT first = catalyst." },
  { front:"Why are termolecular steps rare?", back:"Three particles colliding simultaneously with the right energy and orientation is highly improbable." }
],
quiz:[
  { q:"The rate law for an **elementary step** A + 2B → C is", choices:["rate = k[A][B]","rate = k[A][B]²","rate = k[C]","must be determined experimentally"], a:1, why:"For an elementary step only, the coefficients ARE the exponents, because the step is the actual molecular event." },
  { q:"The overall rate of a reaction is controlled by", choices:["the fastest step","the slowest step","the first step always","the number of steps"], a:1, why:"The slowest step is the bottleneck — the rate-determining step." },
  { q:"In a mechanism, a species produced in step 1 and consumed in step 2 is", choices:["a catalyst","an intermediate","a product","a reactant"], a:1, why:"Produced then consumed is the intermediate pattern. A catalyst is consumed then regenerated." },
  { q:"A proposed mechanism must", choices:[
    "have only one step",
    "sum to the overall equation and predict the observed rate law",
    "contain a catalyst",
    "be termolecular"
  ], a:1, why:"Those are the two validity requirements. Failing either rules the mechanism out." },
  { q:"A **unimolecular** elementary step involves", choices:["one species","two species","three species","no species"], a:0, why:"Unimolecular means a single molecule reacting on its own, such as a decomposition or isomerization." },
  { q:"Mechanism: Step 1 (fast, reversible) 2NO ⇌ N₂O₂; Step 2 (slow) N₂O₂ + O₂ → 2NO₂. The rate law is", choices:["rate = k[NO]²[O₂]","rate = k[N₂O₂][O₂]","rate = k[NO][O₂]","rate = k[NO]²"], a:0, why:"Slow step gives k₂[N₂O₂][O₂]; fast equilibrium gives [N₂O₂] = (k₁/k₋₁)[NO]², so rate = k[NO]²[O₂]." },
  { q:"Step 1 (slow): NO₂ + O₃ → NO₃ + O₂; Step 2 (fast): NO₃ + NO₂ → N₂O₅. The rate law is", choices:["rate = k[NO₂][O₃]","rate = k[NO₂]²[O₃]","rate = k[NO₃][NO₂]","rate = k[N₂O₅]"], a:0, why:"The slow step is bimolecular in NO₂ and O₃; NO₃ is an intermediate and not in the final rate." },
  { q:"If the experimental rate law is rate = k[A]² but a proposed mechanism's slow step is A → products, the mechanism is", choices:["confirmed","ruled out","incomplete but valid","termolecular"], a:1, why:"That slow step predicts rate = k[A], which contradicts the observed second-order dependence. The mechanism must be wrong." }
],
problems:[
  { q:"For the mechanism  Step 1 (slow): [[NO2]] + [[NO2]] → [[NO3]] + [[NO]];  Step 2 (fast): [[NO3]] + [[CO]] → [[NO2]] + [[CO2]] — what is the **order** of the overall reaction?",
    answer:2, tol:0,
    hint:"Write the rate law from the slow step and add the exponents.",
    solution:[
      { do:"The slow step is bimolecular in NO₂.", math:"rate = k[NO_2]^2" },
      { do:"Overall order is the sum of exponents.", math:"= 2" },
      { do:"Note CO does not appear, so the reaction is zero order in CO.", why:"CO only participates after the bottleneck, so its concentration cannot affect the rate." }
    ] },
  { q:"Step 1 (slow): NO₂ + O₃ → NO₃ + O₂; Step 2 (fast): NO₃ + NO₂ → N₂O₅. What is the **overall order**?",
    answer:2, tol:0,
    hint:"Rate law from the slow step.",
    solution:[
      { do:"Slow step bimolecular.", math:"rate = k[NO_2][O_3]" },
      { do:"Sum exponents.", math:"1 + 1 = 2" }
    ] },
  { q:"Step 1 (fast equilibrium): 2NO ⇌ N₂O₂; Step 2 (slow): N₂O₂ + O₂ → 2NO₂. What is the **overall order**?",
    answer:3, tol:0,
    hint:"Eliminate the intermediate with the fast equilibrium.",
    solution:[
      { do:"Slow step.", math:"rate = k_2[N_2O_2][O_2]" },
      { do:"Substitute equilibrium.", math:"rate = k[NO]^2[O_2]" },
      { do:"Sum.", math:"2 + 1 = 3" }
    ] },
  { q:"For Step 1: H₂O₂ + 2Br⁻ → Br₂ + 2OH⁻, Step 2: H₂O₂ + Br₂ + 2OH⁻ → 2Br⁻ + 2H₂O + O₂, give the formula of the **catalyst**.",
    answer:["Br-","Br^-","Br⁻","br-"], kind:"text",
    hint:"Reactant first, regenerated later.",
    solution:"Br⁻ appears on the reactant side of step 1 and the product side of step 2 and is absent from the overall equation 2H₂O₂ → 2H₂O + O₂." },
  { q:"In the mechanism above, what species is the **intermediate**? Give its formula.",
    answer:["NO3","no3"], kind:"text",
    hint:"Look for a species not in the overall equation, produced before it is consumed.",
    solution:"Adding the steps gives the overall equation NO₂ + CO → NO + CO₂. NO₃ appears in neither side of that, and it is produced in step 1 then consumed in step 2 — the intermediate pattern." }
]
}

]});
