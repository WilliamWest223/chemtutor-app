/* Chapter 1 — Introduction to Chemistry */
CT.chapter({
id: 1, course: 1,
title: "Introduction to Chemistry",
blurb: "The vocabulary and the measurement habits everything else is built on. If you get significant figures and unit conversion solid here, half of Chem 1 stops being scary.",
sections: [

/* ============================== 1.1 ============================== */
{
id: "1.1",
title: "The Nature of Science and Chemistry",
objectives: [
  "Define science and chemistry",
  "Describe the scientific method",
  "Compare and contrast hypothesis, law, and theory"
],
blocks: [
  { t:"p", x:"Chemistry is the study of **matter** — what stuff is made of, and what happens when different stuff meets other stuff or meets energy. That is genuinely the whole subject. Every equation you will meet this year is a tool for answering one of those two questions." },
  { t:"p", x:"Science means **knowledge gained by experiment**, not knowledge gained by arguing. That distinction matters more than it sounds. When a chemist says something is true, the claim is backed by a measurement somebody made, and by other people who repeated it." },

  { t:"h", x:"The scientific method, honestly described" },
  { t:"p", x:"Textbooks draw the scientific method as a tidy loop. Real work is messier, but the loop is still the right mental model: you observe something, you guess why, you test the guess, and the test tells you whether to keep the guess or throw it out." },
  { t:"steps", title:"The loop", items:[
    { do:"**Observe.** Notice something that needs explaining.", why:"Iron left outside turns orange and flaky." },
    { do:"**Hypothesize.** Propose a testable explanation.", why:"Maybe the iron is reacting with something in air." },
    { do:"**Experiment.** Design a test that could prove you wrong.", why:"Seal iron in dry air, in wet air, in pure nitrogen. Compare." },
    { do:"**Analyze.** Compare what happened to what you predicted.", why:"Only the wet-air sample rusts. Oxygen plus water, then." },
    { do:"**Repeat.** Refine, retest, or discard.", why:"A hypothesis that survives many attempts to kill it becomes trusted." }
  ]},

  { t:"h", x:"Hypothesis vs law vs theory" },
  { t:"p", x:"These three words get used loosely in ordinary English and precisely in science. Exams test the precise meanings, and the ranking is not what most people assume." },
  { t:"table", cap:"The three levels", head:["Term","What it is","Example"], rows:[
    ["**Hypothesis**", "A *proposed* explanation for one event. Tentative, testable, easily discarded.", "This solution turned blue because copper ions formed."],
    ["**Law**", "A statement that *summarizes* many observations. Says WHAT happens, never WHY.", "Law of conservation of mass: mass is not created or destroyed in a reaction."],
    ["**Theory**", "A well-tested *explanation* of why the laws hold. Explains and predicts.", "Atomic theory explains why mass is conserved: atoms are only rearranged."]
  ]},
  { t:"warn", title:"The single most common exam trap", x:"A theory does **not** get promoted to a law after enough evidence. They are different kinds of statement, not different ranks. A law *describes*; a theory *explains*. Gravity has both a law (the equation) and a theory (general relativity) and neither will ever become the other." },
  { t:"analogy", x:"A law is the box score of a basketball game — it tells you exactly what happened. A theory is the commentary explaining why the team plays that way. More box scores never turn into commentary." },

  { t:"h", x:"Why chemistry sits in the middle of everything" },
  { t:"p", x:"Physics studies matter and energy in general. Biology studies living systems. Chemistry is the layer in between — big enough to explain biology, small enough to be explained by physics. That is why it is required for so many majors: it is the translation layer." }
],
cards: [
  { front:"Define **chemistry**", back:"The study of matter and its interactions with other matter and with energy." },
  { front:"What is a **hypothesis**?", back:"A tentative, testable proposed explanation for a specific observation." },
  { front:"What is a scientific **law**?", back:"A statement summarizing a large number of observations. It says WHAT happens, not why. Often mathematical." },
  { front:"What is a scientific **theory**?", back:"A well-tested explanation of why the laws of nature behave as they do. It explains and predicts." },
  { front:"Does a theory become a law with enough evidence?", back:"No. They are different types of statement. A law describes; a theory explains. Neither converts into the other." },
  { front:"What does *empirical* mean?", back:"Known through experience or experiment rather than through pure reasoning." }
],
quiz: [
  { q:"Which statement is a scientific **law**?", choices:[
    "Atoms are composed of protons, neutrons, and electrons.",
    "In any chemical reaction, the total mass of the products equals the total mass of the reactants.",
    "The solution turned blue because copper(II) ions were released.",
    "Gases consist of particles in constant random motion."
  ], a:1, why:"A law summarizes what is consistently observed without explaining the mechanism. Conservation of mass is a summary of countless measurements. The others explain WHY things happen, which makes them theory or hypothesis." },
  { q:"A student proposes that a plant grew taller because it received more light, then designs an experiment to test it. That proposal is best called a", choices:["law","theory","hypothesis","conclusion"], a:2, why:"It is a tentative, testable explanation for one specific observation — the definition of a hypothesis." },
  { q:"Which is the best description of the relationship between laws and theories?", choices:[
    "Theories become laws once enough evidence accumulates.",
    "Laws describe what happens; theories explain why it happens.",
    "Laws are guesses; theories are proven facts.",
    "Theories are less certain than hypotheses."
  ], a:1, why:"This is the core distinction. Laws summarize observations; theories provide the explanatory framework. Neither becomes the other." },
  { q:"Chemistry is most precisely defined as the study of", choices:[
    "living organisms and their processes",
    "matter and its interactions with other matter and with energy",
    "energy and forces in the universe",
    "the composition of the Earth"
  ], a:1, why:"That is the standard definition. Note that it includes energy — thermochemistry, kinetics, and thermodynamics are all chemistry precisely because of that clause." }
],
problems: []
},

/* ============================== 1.2 ============================== */
{
id: "1.2",
title: "Matter and Its Properties",
objectives: [
  "Define matter and its properties",
  "Identify properties as intensive or extensive",
  "Differentiate chemical from physical properties and changes",
  "Classify matter by composition",
  "Distinguish elements from compounds"
],
blocks: [
  { t:"p", x:"**Matter** is anything that has mass and takes up space. That covers essentially everything you can point at. Light is not matter. Heat is not matter. A thought is not matter." },

  { t:"h", x:"Mass is not weight" },
  { t:"p", x:"**Mass** is how much matter is in an object. It does not change if you move the object. **Weight** is the force of gravitational attraction on that object, so weight changes with location." },
  { t:"p", x:"A 120 kg astronaut has a mass of 120 kg on Earth and 120 kg on the Moon. Their weight is about 264 lb on Earth and about 44 lb on the Moon. In chemistry we care about mass, always — that is why balances measure grams." },

  { t:"h", x:"Extensive vs intensive properties" },
  { t:"p", x:"A **property** is anything you can observe or measure about a sample. The useful split is whether the property depends on how *much* you have." },
  { t:"table", cap:"Two kinds of property", head:["Type","Depends on sample size?","Examples"], rows:[
    ["**Extensive**", "Yes — double the sample, double the value", "mass, volume, length, total heat content"],
    ["**Intensive**", "No — same for a drop or a bucket", "density, color, melting point, boiling point, temperature, specific heat"]
  ]},
  { t:"tip", x:"Quick test: imagine cutting the sample in half. Did the number change? Extensive. Did it stay the same? Intensive. Density is the classic intensive property because it is a *ratio* of two extensive ones — mass over volume — and the ratio cancels out the size." },

  { t:"h", x:"Physical vs chemical" },
  { t:"p", x:"This distinction runs through the whole course, so build the habit now. The question is always the same: **did the substance turn into a different substance?**" },
  { t:"table", head:["","Physical","Chemical"], center:true, rows:[
    ["**Property**", "measurable without changing composition — mass, density, color, boiling point, hardness", "describes reactivity — flammability, corrodes in acid, reacts with water"],
    ["**Change**", "composition stays the same — melting, freezing, boiling, dissolving, crushing", "at least part becomes a new substance — burning, rusting, digesting, neutralizing"],
    ["**Reversible?**", "usually easily", "usually not easily"],
    ["**Example**", "ice melts to water — still [[H2O]]", "methane burns — [[CH4]] becomes [[CO2]] and [[H2O]]"]
  ]},
  { t:"warn", x:"Dissolving salt in water is a **physical** change, even though it looks dramatic. The [[NaCl]] is still there; boil the water off and you get your salt back. Compare that to burning wood, where you cannot un-burn it." },

  { t:"h", x:"Classifying matter" },
  { t:"fig", v:"matterClass", cap:"Every sample of matter fits somewhere on this chart. The first question is always: is the composition fixed, or does it vary?" },
  { t:"defs", cap:"The four categories", items:[
    ["Element", "Cannot be broken into simpler substances by chemical means. One kind of atom. There are 118 of them, and they are the periodic table. Examples: [[Cu]], [[O2]], [[Fe]]."],
    ["Compound", "Two or more elements chemically bonded in a fixed ratio. Can be broken into elements, but only by a chemical reaction. Examples: [[H2O]], [[NaCl]], [[C6H12O6]]."],
    ["Homogeneous mixture", "Uniform throughout — you cannot see the parts. Also called a **solution**. Examples: air, salt water, brass (an alloy)."],
    ["Heterogeneous mixture", "Composition varies from place to place; you can see distinct regions. Examples: granite, sand in water, salad."]
  ]},
  { t:"idea", x:"The dividing line that matters: **mixtures can be separated by physical means** (filtering, distilling, magnets, evaporation). **Compounds require a chemical reaction** to separate. You can boil salt water apart in your kitchen; you cannot boil water into hydrogen and oxygen." },
  { t:"exam", x:"A very common question gives you a substance and asks you to classify it. Work in this order: (1) Is the composition fixed everywhere? If no → mixture, then ask if it looks uniform. (2) If yes → pure substance, then ask if it is one element or several bonded together." }
],
cards: [
  { front:"Define **matter**", back:"Anything that has mass and occupies space." },
  { front:"Mass vs weight", back:"**Mass** = quantity of matter, constant everywhere. **Weight** = gravitational force on that mass, changes with location." },
  { front:"**Extensive** property (with examples)", back:"Depends on the amount of sample. Mass, volume, length, total energy." },
  { front:"**Intensive** property (with examples)", back:"Independent of sample amount. Density, color, melting point, boiling point, temperature." },
  { front:"Physical change vs chemical change", back:"**Physical**: composition unchanged (melting, dissolving, crushing). **Chemical**: new substance formed (burning, rusting, reacting)." },
  { front:"**Element** vs **compound**", back:"**Element**: one kind of atom, cannot be chemically broken down. **Compound**: two or more elements bonded in a fixed ratio, can be broken into elements chemically." },
  { front:"Homogeneous vs heterogeneous mixture", back:"**Homogeneous** (= solution): uniform throughout, e.g. air, salt water. **Heterogeneous**: visibly different regions, e.g. granite, sand in water." },
  { front:"How do you separate a mixture vs a compound?", back:"Mixture: physical means (filter, distill, evaporate). Compound: requires a chemical reaction." },
  { front:"Is dissolving sugar in water physical or chemical?", back:"Physical. The sugar molecules are intact and can be recovered by evaporating the water." }
],
quiz: [
  { q:"Which of the following is an **intensive** property?", choices:["mass","volume","density","total heat content"], a:2, why:"Density is mass per volume — a ratio that stays the same no matter how much sample you have. The other three all scale with sample size." },
  { q:"Air is best classified as a", choices:["compound","element","homogeneous mixture","heterogeneous mixture"], a:2, why:"Air is uniform throughout (you cannot see separate nitrogen and oxygen regions) but its composition varies by location and altitude, so it is not a compound. Uniform + variable composition = homogeneous mixture, also called a solution." },
  { q:"Which of these is a **chemical** change?", choices:[
    "Dry ice sublimes into carbon dioxide gas",
    "Iron rusts when left in damp air",
    "Salt dissolves in water",
    "A copper wire is drawn out thinner"
  ], a:1, why:"Rusting converts iron metal into iron oxide — a genuinely different substance. Subliming, dissolving, and drawing all leave the chemical identity untouched." },
  { q:"A sample can be separated into simpler substances by filtration. It must be a", choices:["compound","element","mixture","pure substance"], a:2, why:"Filtration is a physical separation. Only mixtures separate physically. Compounds require a chemical reaction." },
  { q:"Which statement about mass and weight is correct?", choices:[
    "Mass and weight are the same thing measured in different units.",
    "An object taken to the Moon has less mass but the same weight.",
    "An object taken to the Moon has the same mass but less weight.",
    "Weight is measured in kilograms."
  ], a:2, why:"Mass is the amount of matter and never changes with location. Weight is a force that depends on local gravity, which is weaker on the Moon." },
  { q:"[[C6H12O6]] (glucose) is classified as a", choices:["element","compound","homogeneous mixture","heterogeneous mixture"], a:1, why:"It contains more than one element (C, H, O) chemically bonded in a fixed whole-number ratio. That is the definition of a compound." }
],
problems: []
},

/* ============================== 1.3 ============================== */
{
id: "1.3",
title: "Measurements and Uncertainty",
objectives: [
  "Distinguish accuracy from precision",
  "Use significant figures to express measurement uncertainty",
  "Report calculation results with the correct number of significant figures"
],
blocks: [
  { t:"p", x:"Every measurement has uncertainty. Not because you were careless — because instruments have limits. Significant figures are how chemists carry that uncertainty through a calculation without lying about how much they know." },

  { t:"h", x:"Accuracy vs precision" },
  { t:"fig", v:"accuracyPrecision", cap:"**Accuracy** is closeness to the true value. **Precision** is closeness of repeated measurements to each other. You can absolutely have one without the other." },
  { t:"p", x:"A badly calibrated balance that reads 2.00 g too high will give you beautifully **precise** and consistently **inaccurate** results. That is a real laboratory failure mode, and it is why instruments get calibrated against known standards." },

  { t:"h", x:"Reading an instrument" },
  { t:"fig", v:"sigfigs", cap:"Record every digit you are certain of, then **estimate one more**. That last estimated digit is significant — it carries real information about the measurement." },
  { t:"p", x:"On a ruler marked every 1 cm you can be certain of the whole centimeters and estimate the tenths: 6.7 cm, two significant figures. On a ruler marked every 0.5 cm you are certain to the tenths and estimate the hundredths: 6.73 cm, three significant figures. The better instrument earns you an extra digit." },

  { t:"h", x:"Counting significant figures" },
  { t:"steps", title:"The rules", items:[
    { do:"**All non-zero digits are significant.**", why:"212 has 3 sig figs. 4.567 has 4." },
    { do:"**Zeros between non-zero digits are significant.** (Sandwiched zeros.)", why:"2.0036 has 5 sig figs. 108 has 3." },
    { do:"**Leading zeros are NEVER significant.** They are only placeholders.", why:"0.0036 has 2 sig figs. 0.00003140 has 4 (the 3, 1, 4, and the trailing 0)." },
    { do:"**Trailing zeros ARE significant if there is a decimal point.**", why:"180.0 has 4 sig figs. 2.500 has 4. 0.0500 has 3." },
    { do:"**Trailing zeros with NO decimal point are ambiguous.**", why:"1800 could be 2, 3, or 4 sig figs. Write 1.8×10³ or 1.800×10³ to be clear." },
    { do:"**Exact numbers have infinite sig figs.**", why:"Counted things (112 students), definitions (12 in a dozen, 2.54 cm per inch), and powers of ten in scientific notation never limit your answer." }
  ]},
  { t:"table", cap:"Worked counts", center:true, head:["Number","Sig figs","Why"], rows:[
    ["0.0036", "2", "leading zeros are placeholders only"],
    ["212", "3", "all non-zero"],
    ["180.0", "4", "decimal point makes the trailing zero count"],
    ["2.0036", "5", "sandwiched zeros count"],
    ["0.00003140", "4", "leading zeros out, trailing zero after decimal in"],
    ["2.29 × 10⁻³", "3", "only the coefficient counts"],
    ["1800", "ambiguous", "write it in scientific notation instead"]
  ]},
  { t:"tip", title:"The Atlantic–Pacific trick", x:"Picture a map of the US. If the decimal point is **A**bsent, start from the **A**tlantic (right) side; if the decimal is **P**resent, start from the **P**acific (left) side. Travel inward, skip zeros until you hit the first non-zero digit, then count everything from there to the end." },

  { t:"h", x:"Significant figures in calculations" },
  { t:"idea", x:"**Multiplication and division** → the answer gets the same number of **significant figures** as the input with the FEWEST. **Addition and subtraction** → the answer gets the same number of **decimal places** as the input with the fewest. These are two different rules and mixing them up is the number one sig-fig error." },
  { t:"ex", label:"Multiplication", q:"Calculate the density of a block with mass 12.7 g and volume 4.1 cm³.",
    steps:[
      { do:"Divide as usual, keeping all digits for now.", math:"12.7 / 4.1 = 3.09756..." },
      { do:"Count sig figs in each input.", why:"12.7 has 3 sig figs. 4.1 has 2 sig figs." },
      { do:"The fewest is 2, so the answer gets 2 sig figs.", math:"3.09756 -> 3.1" }
    ], ans:"3.1 g/cm^3" },
  { t:"ex", label:"Addition", q:"Add 12.11 g + 18.0 g + 1.013 g.",
    steps:[
      { do:"Add as usual.", math:"12.11 + 18.0 + 1.013 = 31.123" },
      { do:"Count DECIMAL PLACES, not sig figs.", why:"12.11 has 2 decimals, 18.0 has 1, 1.013 has 3. The fewest is 1." },
      { do:"Round to 1 decimal place.", math:"31.123 -> 31.1" }
    ], ans:"31.1 g" },
  { t:"warn", x:"In multi-step problems, **do not round until the end**. Carry extra digits through the intermediate steps and round once, at the final answer. Rounding early compounds error." },
  { t:"p", x:"Rounding rule: look at the first digit you are dropping. If it is 5 or greater, round up. If it is less than 5, leave the kept digit alone." }
],
cards: [
  { front:"**Accuracy** vs **precision**", back:"**Accuracy** = closeness to the true value. **Precision** = closeness of repeated measurements to each other." },
  { front:"Are leading zeros significant? (0.0036)", back:"No — never. They are placeholders. 0.0036 has 2 sig figs." },
  { front:"Are trailing zeros significant? (180.0 vs 1800)", back:"Yes if there is a decimal point (180.0 = 4 sig figs). Ambiguous without one (1800) — use scientific notation." },
  { front:"Sig fig rule for **multiplication / division**", back:"Answer keeps the same number of SIGNIFICANT FIGURES as the input with the fewest." },
  { front:"Sig fig rule for **addition / subtraction**", back:"Answer keeps the same number of DECIMAL PLACES as the input with the fewest." },
  { front:"Which numbers have unlimited sig figs?", back:"Exact numbers: counted quantities (112 students), definitions (2.54 cm per inch, 12 per dozen), and powers of ten in scientific notation." },
  { front:"How many sig figs in 0.00003140?", back:"4. Leading zeros do not count; the 3, 1, 4, and the trailing 0 all do." },
  { front:"When should you round in a multi-step calculation?", back:"Only at the very end. Carry extra digits through intermediate steps." }
],
quiz: [
  { q:"How many significant figures are in **0.004070**?", choices:["3","4","5","7"], a:1, why:"Leading zeros never count. Starting at the 4: 4, 0, 7, 0 = 4 significant figures. The final zero counts because a decimal point is present." },
  { q:"A set of measurements clusters tightly together but is far from the accepted value. The data is", choices:["accurate and precise","precise but not accurate","accurate but not precise","neither"], a:1, why:"Tight clustering is precision. Being far from the true value means poor accuracy — the classic signature of a miscalibrated instrument." },
  { q:"Evaluate to the correct number of sig figs: 4.87 × 2.1", choices:["10.227","10.23","10.2","10"], a:3, why:"4.87 has 3 sig figs, 2.1 has 2. Multiplication takes the fewest: 2 sig figs. 10.227 rounds to 10. (Write it as 1.0×10¹ to make the 2 sig figs unambiguous.)" },
  { q:"Evaluate to the correct number of sig figs: 25.4 g + 1.075 g", choices:["26.475 g","26.48 g","26.5 g","26 g"], a:2, why:"Addition uses DECIMAL PLACES. 25.4 has 1 decimal place, 1.075 has 3. The answer gets 1 decimal place: 26.475 rounds to 26.5 g." },
  { q:"Which quantity has an unlimited number of significant figures?", choices:["the mass of a beaker, 45.2 g","the length of a table, 1.25 m","the number of students in a room, 30","the volume of a flask, 250.0 mL"], a:2, why:"Counted quantities are exact — there are exactly 30 students, not 30.0 ± 0.1. Exact numbers never limit the sig figs of an answer." }
],
problems: [
  { q:"How many significant figures are in **2.0036**?", answer:5, tol:0, kind:"text",
    hint:"Zeros sandwiched between non-zero digits always count.",
    solution:"Every digit here is significant: the 2, the two sandwiched zeros, the 3, and the 6. Sandwiched zeros are always significant.", why:"Sandwiched zeros count." },
  { q:"A rectangular sheet measures 12.4 cm by 3.07 cm. Report its **area** with the correct significant figures.",
    answer:38.1, unit:"cm^2", tol:0.02,
    hint:"Multiply first, then count sig figs in each input and keep the smaller count.",
    solution:[
      { do:"Multiply.", math:"12.4 \\times 3.07 = 38.068" },
      { do:"Count sig figs: 12.4 has 3, 3.07 has 3.", why:"Both have three, so the answer keeps three." },
      { do:"Round to 3 sig figs.", math:"38.068 -> 38.1" }
    ] },
  { q:"Add and report correctly: 105.7 g + 8.62 g + 0.0035 g",
    answer:114.3, unit:"g", tol:0.005,
    hint:"This is addition, so count decimal places, not significant figures.",
    solution:[
      { do:"Sum the values.", math:"105.7 + 8.62 + 0.0035 = 114.3235" },
      { do:"Find the fewest decimal places.", why:"105.7 has 1 decimal place; that is the limit." },
      { do:"Round to one decimal place.", math:"114.3235 -> 114.3" }
    ] }
]
},

/* ============================== 1.4 ============================== */
{
id: "1.4",
title: "Measurements and Units",
objectives: [
  "State SI base units and common derived units",
  "Apply metric prefixes",
  "Convert between units using dimensional analysis",
  "Calculate density and use it as a conversion factor",
  "Convert among Celsius, Kelvin, and Fahrenheit"
],
blocks: [
  { t:"p", x:"A number without a unit is meaningless in chemistry. *5* is not an answer; **5 grams** is. Getting units right also gives you a free error-check on every problem you do." },

  { t:"h", x:"SI base units" },
  { t:"table", cap:"The ones you will actually use", center:true, head:["Quantity","Unit","Symbol"], rows:[
    ["mass","kilogram","kg"],
    ["length","meter","m"],
    ["time","second","s"],
    ["temperature","kelvin","K"],
    ["amount of substance","mole","mol"],
    ["electric current","ampere","A"]
  ]},
  { t:"p", x:"**Derived units** are combinations: volume is m³ (but chemists use liters), density is g/cm³, energy is the joule (kg·m²/s²), pressure is the pascal. You do not memorize the derivations; you get them from the formula." },
  { t:"tip", x:"Two volume equalities worth burning into memory because they appear constantly: **1 mL = 1 cm³** and **1 L = 1000 mL = 1000 cm³**. They are definitions, so they never limit significant figures." },

  { t:"h", x:"Metric prefixes" },
  { t:"table", cap:"The prefixes that show up in this course", center:true,
    head:["Prefix","Symbol","Multiplier","Example"], rows:[
    ["mega","M","10⁶","1 MJ = 10⁶ J"],
    ["kilo","k","10³","1 kg = 1000 g"],
    ["deci","d","10⁻¹","1 dm³ = 1 L"],
    ["centi","c","10⁻²","1 cm = 0.01 m"],
    ["milli","m","10⁻³","1 mL = 0.001 L"],
    ["micro","µ","10⁻⁶","1 µg = 10⁻⁶ g"],
    ["nano","n","10⁻⁹","1 nm = 10⁻⁹ m"],
    ["pico","p","10⁻¹²","1 pm = 10⁻¹² m"]
  ]},
  { t:"warn", x:"The prefix attaches to the unit, so **1 kg = 10³ g**, meaning the *conversion factor* is 1000 g / 1 kg. Students routinely write this upside down. Sanity check: a kilogram is a bigger unit, so the number of grams must be a bigger number." },

  { t:"h", x:"Dimensional analysis — the single most useful skill in this course" },
  { t:"p", x:"Nearly every calculation in general chemistry is a chain of multiplications by cleverly chosen forms of 1. That is all a conversion factor is: a fraction equal to 1, written so the unit you want to cancel sits opposite the one you have." },
  { t:"fig", v:"dimAnalysis", cap:"Set every factor so the unwanted unit cancels diagonally. If your units come out right, your setup is almost certainly right." },
  { t:"steps", title:"How to run any conversion", items:[
    { do:"Write down what you are **given**, with its unit.", why:"Anchors the calculation." },
    { do:"Write down what you **want**, with its unit.", why:"Now you know the target." },
    { do:"Find equalities linking them. Turn each into a fraction.", why:"1 in = 2.54 cm becomes either 2.54 cm / 1 in or 1 in / 2.54 cm." },
    { do:"Orient each fraction so the unwanted unit cancels.", why:"Unwanted unit on top? Put it on the bottom of the next factor." },
    { do:"Multiply across the tops, divide by the bottoms, apply sig figs.", why:"The surviving unit should be your target unit." }
  ]},
  { t:"ex", label:"Multi-step conversion", q:"A vitamin tablet contains 250. mg of vitamin C. Express this in kilograms.",
    steps:[
      { do:"Given 250. mg, want kg. Route: mg to g to kg.", why:"There is no direct mg-to-kg factor worth memorizing." },
      { do:"Set up so mg cancels, then g cancels.", math:"250. mg \\times (1 g / 1000 mg) \\times (1 kg / 1000 g)" },
      { do:"Cancel: mg cancels against mg, g cancels against g, kg survives.", why:"That confirms the setup before you touch a calculator." },
      { do:"Compute.", math:"250. / 1{,}000{,}000 = 2.50 \\times 10^{-4}" }
    ], ans:"2.50 \\times 10^{-4} kg" },

  { t:"h", x:"Density" },
  { t:"eq", hero:true, eq:"d = m / V", vars:[["d","density"],["m","mass"],["V","volume"]],
    cap:"Density is an **intensive** property — a fingerprint for a substance that does not depend on how much you have." },
  { t:"p", x:"Typical units: g/cm³ or g/mL for solids and liquids, g/L for gases (because gases are so much less dense). Water is 1.00 g/mL at room temperature, which is a handy reference point." },
  { t:"idea", x:"Density is really a **conversion factor between mass and volume**. If a metal is 8.96 g/cm³, that reads as *8.96 grams per 1 cm³*, and you can flip it to 1 cm³ per 8.96 g. Treat it exactly like any other unit conversion." },
  { t:"ex", label:"Density as a conversion factor", q:"What is the mass of 25.0 mL of ethanol? (density = 0.789 g/mL)",
    steps:[
      { do:"Given a volume, want a mass. Density links them.", why:"Orient the factor so mL cancels." },
      { do:"Multiply volume by density.", math:"25.0 mL \\times (0.789 g / 1 mL) = 19.725 g" },
      { do:"Apply sig figs: 25.0 has 3, 0.789 has 3.", math:"19.725 -> 19.7 g" }
    ], ans:"19.7 g" },

  { t:"h", x:"Temperature scales" },
  { t:"eq", eq:"K = degC + 273.15", cap:"Celsius to Kelvin — an **offset**, because the degree size is identical on both scales." },
  { t:"eq", eq:"degF = (9/5)(degC) + 32", cap:"Celsius to Fahrenheit — a **scale change and an offset**, because Fahrenheit degrees are smaller." },
  { t:"warn", x:"**Every gas-law and thermodynamics calculation requires Kelvin.** Kelvin has no negative values, so ratios like V₁/T₁ = V₂/T₂ are only meaningful in K. Forgetting to convert is the most expensive single mistake in Chapter 6." },
  { t:"table", cap:"Reference points", center:true, head:["","°C","K","°F"], rows:[
    ["Absolute zero","−273.15","0","−459.67"],
    ["Water freezes","0","273.15","32"],
    ["Room temperature","25","298.15","77"],
    ["Water boils","100","373.15","212"]
  ]}
],
cards: [
  { front:"SI base unit for **mass**, **length**, **amount of substance**", back:"kilogram (kg), meter (m), mole (mol)" },
  { front:"1 mL = ? cm³", back:"1 mL = 1 cm³ exactly. Also 1 L = 1000 mL = 1000 cm³." },
  { front:"Prefixes: kilo, centi, milli, micro, nano", back:"kilo = 10³, centi = 10⁻², milli = 10⁻³, micro = 10⁻⁶, nano = 10⁻⁹" },
  { front:"Density formula and typical units", back:"d = m/V. Solids and liquids: g/cm³ or g/mL. Gases: g/L. Water ≈ 1.00 g/mL." },
  { front:"Is density intensive or extensive?", back:"Intensive — it is a ratio of two extensive properties, so sample size cancels out." },
  { front:"Convert °C to K", back:"K = °C + 273.15. The degree size is the same, so it is a pure offset." },
  { front:"Why must gas-law problems use Kelvin?", back:"Gas laws use ratios of temperature. Kelvin starts at absolute zero and has no negatives, so ratios are physically meaningful. Celsius ratios are not." },
  { front:"What is the core idea of dimensional analysis?", back:"Multiply by conversion factors (fractions equal to 1) oriented so unwanted units cancel diagonally. If the final unit is right, the setup is right." }
],
quiz: [
  { q:"Convert 4.50 km to centimeters.", choices:["4.50 × 10³ cm","4.50 × 10⁴ cm","4.50 × 10⁵ cm","4.50 × 10⁶ cm"], a:2, why:"4.50 km × (1000 m/km) × (100 cm/m) = 4.50 × 10⁵ cm. Two steps: km to m is ×10³, m to cm is ×10²." },
  { q:"A metal cube 2.00 cm on each side has a mass of 71.7 g. Its density is", choices:["8.96 g/cm³","4.48 g/cm³","17.9 g/cm³","35.9 g/cm³"], a:0, why:"Volume = (2.00)³ = 8.00 cm³. Density = 71.7 g / 8.00 cm³ = 8.96 g/cm³. That is copper, incidentally." },
  { q:"The boiling point of a liquid is 78.4 °C. In kelvins that is", choices:["78.4 K","351.6 K","351.55 K","−194.8 K"], a:1, why:"K = 78.4 + 273.15 = 351.55, which rounds to 351.6 K (the input has one decimal place, and 273.15 is exact by definition)." },
  { q:"Which setup correctly converts 55.0 g to pounds, given 1 lb = 453.6 g?", choices:[
    "55.0 g × (453.6 g / 1 lb)",
    "55.0 g × (1 lb / 453.6 g)",
    "55.0 g ÷ (1 lb / 453.6 g)",
    "453.6 g × (55.0 g / 1 lb)"
  ], a:1, why:"You need grams to cancel, so grams must be in the denominator of the conversion factor. Only option B leaves pounds standing." },
  { q:"An object has a density of 0.92 g/mL. Placed in water (1.00 g/mL) it will", choices:["sink","float","dissolve","stay suspended in the middle"], a:1, why:"Anything less dense than the liquid floats. This is roughly the density of ice, which is why ice floats — one of water's most unusual behaviors." },
  { q:"How many milliliters are in 2.75 L?", choices:["275 mL","2750 mL","0.00275 mL","27 500 mL"], a:1, why:"1 L = 1000 mL, so 2.75 × 1000 = 2750 mL." }
],
problems: [
  { q:"A sample of mercury occupies 12.4 mL and has a mass of 168 g. Calculate its **density** in g/mL.",
    answer:13.5, unit:"g/mL", tol:0.02,
    hint:"Density = mass / volume. Watch sig figs: 168 has 3, 12.4 has 3.",
    solution:[
      { do:"Apply d = m/V.", math:"d = 168 g / 12.4 mL" },
      { do:"Divide.", math:"= 13.548... g/mL" },
      { do:"Three sig figs in each input, so three in the answer.", math:"-> 13.5 g/mL" }
    ] },
  { q:"Gold has a density of 19.3 g/cm³. What **volume** does 45.0 g of gold occupy?",
    answer:2.33, unit:"cm^3", tol:0.02,
    hint:"Rearrange to V = m/d, or use density flipped as a conversion factor: 1 cm³ per 19.3 g.",
    solution:[
      { do:"Rearrange the density formula.", math:"V = m / d" },
      { do:"Substitute.", math:"V = 45.0 g / (19.3 g/cm^3)" },
      { do:"Divide; grams cancel, cm³ survives.", math:"= 2.331... -> 2.33 cm^3" }
    ] },
  { q:"Convert **1.25 nm** into meters. Give your answer in scientific notation.",
    answer:1.25e-9, unit:"m", tol:0.01,
    hint:"nano means 10⁻⁹.",
    solution:[
      { do:"Use the prefix definition: 1 nm = 10⁻⁹ m.", math:"1.25 nm \\times (10^{-9} m / 1 nm)" },
      { do:"The prefix is exact, so sig figs come from 1.25.", math:"= 1.25 \\times 10^{-9} m" }
    ] },
  { q:"Normal human body temperature is 98.6 °F. Convert it to **degrees Celsius**.",
    answer:37.0, unit:"degC", tol:0.02,
    hint:"Rearrange °F = (9/5)°C + 32 to solve for °C.",
    solution:[
      { do:"Start from the Fahrenheit relationship and isolate °C.", math:"degC = (degF - 32) \\times 5/9" },
      { do:"Substitute.", math:"= (98.6 - 32) \\times 5/9 = 66.6 \\times 5/9" },
      { do:"Compute.", math:"= 37.0 degC" }
    ] },
  { q:"A student needs 0.500 L of solution. How many **milliliters** is that?",
    answer:500, unit:"mL", tol:0.01,
    hint:"1 L = 1000 mL exactly.",
    solution:"0.500 L × (1000 mL / 1 L) = 500. mL. The conversion is exact, so the three significant figures in 0.500 carry through." }
]
}

]});
