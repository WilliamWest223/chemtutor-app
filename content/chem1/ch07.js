/* Chapter 7 — Electronic Structure */
CT.chapter({
id: 7, course: 1,
title: "Electronic Structure",
blurb: "Where electrons actually live. This chapter feels abstract, but it is the payoff chapter — it explains the periodic table, bonding, and every trend you will meet from here on.",
sections: [

/* ---------------- 7.1 ---------------- */
{
id:"7.1", title:"The Nature of Light",
objectives:["Relate wavelength, frequency, and energy","Describe the wave and particle models of light","Use c = λν and E = hν"],
blocks:[
  { t:"p", x:"We study light in a chemistry course for one reason: **the light atoms emit tells us where their electrons are**. Every idea in this chapter was reverse-engineered from looking at glowing gases." },
  { t:"fig", v:"waveProps", cap:"Wavelength and frequency are inversely related — squeeze the waves closer together and more of them pass per second." },
  { t:"defs", items:[
    ["Wavelength (λ)","Distance from one peak to the next. Measured in m, nm, or Å."],
    ["Frequency (ν)","Number of waves passing a fixed point per second. Units s⁻¹, also called hertz (Hz)."],
    ["Amplitude","Height of the wave — corresponds to brightness, not to color or energy per photon."],
    ["Speed of light (c)","2.998 × 10⁸ m/s in a vacuum, the same for all electromagnetic radiation."]
  ]},
  { t:"eq", hero:true, eq:"c = \\lambda \\nu", vars:[["c","2.998 × 10⁸ m/s"],["\\lambda","wavelength, m"],["\\nu","frequency, s⁻¹"]],
    cap:"Since c is fixed, λ and ν are **inversely** proportional." },
  { t:"eq", hero:true, eq:"E = h\\nu = hc / \\lambda", vars:[["h","6.626 × 10⁻³⁴ J·s"]],
    cap:"Energy of a single **photon**. Directly proportional to frequency, inversely proportional to wavelength." },
  { t:"idea", title:"The three relationships in one sentence", x:"**λ and ν are inverse. λ and E are inverse. ν and E are direct.** Short wavelength means high frequency means high energy. That single chain explains why UV light causes sunburn and radio waves do not." },
  { t:"fig", v:"emSpectrum", cap:"The full electromagnetic spectrum. Visible light is a narrow band from about 400 nm (violet) to 700 nm (red)." },
  { t:"warn", x:"**Wavelength must be in meters** before you use E = hc/λ, because h and c are given in SI units. A wavelength of 550 nm is 550 × 10⁻⁹ m = 5.50 × 10⁻⁷ m. Forgetting this conversion is the single most common error in these calculations." },
  { t:"ex", label:"Wavelength to energy", q:"Calculate the energy of one photon of green light with λ = 550. nm.",
    steps:[
      { do:"Convert nanometers to meters.", math:"550. nm \\times (10^{-9} m/nm) = 5.50 \\times 10^{-7} m" },
      { do:"Apply E = hc/λ.", math:"E = (6.626\\times10^{-34})(2.998\\times10^8)/(5.50\\times10^{-7})" },
      { do:"Evaluate the numerator.", math:"1.986\\times10^{-25} J\\cdot m" },
      { do:"Divide.", math:"E = 3.61 \\times 10^{-19} J" },
      { do:"Sanity check: visible photons are around 10⁻¹⁹ J.", why:"If you get 10⁻²⁷ or 10⁻¹², you probably skipped the nm conversion." }
    ], ans:"3.61 \\times 10^{-19} J per photon" },

  { t:"h", x:"Wave–particle duality" },
  { t:"p", x:"Light behaves as a **wave** in some experiments (diffraction, interference) and as a **stream of particles** in others. Neither model alone is complete." },
  { t:"defs", items:[
    ["Photoelectric effect","Shining light on a metal ejects electrons — but only if the frequency exceeds a threshold. Brighter light below that threshold does nothing at all."],
    ["Einstein's explanation","Light comes in discrete packets called **photons**, each carrying E = hν. One photon hits one electron. If that single photon lacks enough energy, no number of them will help."],
    ["Why this mattered","It proved energy is **quantized** — it comes in discrete units, not a continuous stream."]
  ]},
  { t:"analogy", x:"The photoelectric effect is like trying to knock a coconut off a tree. A thousand tennis balls (low-energy photons) will not do it, but one rock (a high-energy photon) will. Intensity is how many balls you throw; frequency is how heavy each one is." }
],
cards:[
  { front:"Relationship between c, λ, and ν", back:"c = λν. Since c is constant, wavelength and frequency are inversely proportional." },
  { front:"Photon energy equations", back:"E = hν = hc/λ, with h = 6.626 × 10⁻³⁴ J·s." },
  { front:"How do λ, ν, and E relate?", back:"λ and ν inverse · λ and E inverse · ν and E direct. Short wavelength = high frequency = high energy." },
  { front:"What unit must λ be in for E = hc/λ?", back:"Meters. Convert nm to m by multiplying by 10⁻⁹." },
  { front:"Visible light wavelength range", back:"About 400 nm (violet, higher energy) to 700 nm (red, lower energy)." },
  { front:"What is the photoelectric effect and what did it prove?", back:"Light ejects electrons from a metal only above a threshold frequency. It proved light is quantized into photons of energy E = hν." },
  { front:"What does amplitude correspond to?", back:"Brightness (number of photons), not energy per photon. Energy per photon depends only on frequency." }
],
quiz:[
  { q:"Which has the **highest** energy per photon?", choices:["radio waves","infrared","visible red light","ultraviolet"], a:3, why:"Energy increases with frequency and decreases with wavelength. UV has the shortest wavelength of these, so the highest energy — which is why it damages skin." },
  { q:"If the wavelength of light doubles, its frequency", choices:["doubles","is halved","stays the same","quadruples"], a:1, why:"c = λν with c constant means λ and ν are inversely proportional." },
  { q:"Light with λ = 200 nm compared to light with λ = 600 nm has", choices:[
    "one-third the energy per photon",
    "three times the energy per photon",
    "the same energy per photon",
    "nine times the energy per photon"
  ], a:1, why:"E = hc/λ, so energy is inversely proportional to wavelength. One-third the wavelength means three times the energy." },
  { q:"The photoelectric effect demonstrated that", choices:[
    "light is purely a wave",
    "energy is quantized into photons",
    "electrons orbit the nucleus",
    "atoms are mostly empty space"
  ], a:1, why:"The threshold-frequency behavior only makes sense if each photon delivers a discrete packet of energy to a single electron." },
  { q:"Increasing the **intensity** of light below the threshold frequency will", choices:[
    "eventually eject electrons",
    "never eject electrons",
    "eject electrons with more energy",
    "change the wavelength"
  ], a:1, why:"More photons that are individually too weak still cannot eject an electron. Only frequency determines the energy per photon." }
],
problems:[
  { q:"Calculate the **frequency** (s⁻¹) of light with a wavelength of 450. nm.",
    answer:6.66e14, unit:"s^-1", tol:0.02,
    hint:"Convert nm to m first, then use ν = c/λ.",
    solution:[
      { do:"Convert wavelength.", math:"450. nm = 4.50\\times10^{-7} m" },
      { do:"Apply ν = c/λ.", math:"\\nu = (2.998\\times10^8)/(4.50\\times10^{-7})" },
      { do:"Compute.", math:"= 6.66 \\times 10^{14} s^{-1}" }
    ] },
  { q:"What is the **energy** (J) of one photon with a frequency of 5.00 × 10¹⁴ s⁻¹?",
    answer:3.31e-19, unit:"J", tol:0.02,
    hint:"E = hν with h = 6.626 × 10⁻³⁴ J·s.",
    solution:"E = (6.626 × 10⁻³⁴)(5.00 × 10¹⁴) = 3.31 × 10⁻¹⁹ J." },
  { q:"Calculate the **wavelength** (in nm) of a photon with energy 4.50 × 10⁻¹⁹ J.",
    answer:441, unit:"nm", tol:0.03,
    hint:"Rearrange E = hc/λ to λ = hc/E, then convert meters to nm.",
    solution:[
      { do:"Rearrange.", math:"\\lambda = hc/E" },
      { do:"Substitute.", math:"\\lambda = (6.626\\times10^{-34})(2.998\\times10^8)/(4.50\\times10^{-19})" },
      { do:"Compute in meters.", math:"= 4.41\\times10^{-7} m" },
      { do:"Convert to nanometers.", math:"= 441 nm  (blue light)" }
    ] }
]
},

/* ---------------- 7.2 ---------------- */
{
id:"7.2", title:"Line Spectra and the Bohr Atom",
objectives:["Explain why atomic spectra are line spectra","Use the Bohr energy equation","Calculate the energy and wavelength of electron transitions"],
blocks:[
  { t:"p", x:"Heat a gas and it glows — but not with all colors. It emits only a handful of **specific wavelengths**, a fingerprint unique to that element. A continuous rainbow would have been unremarkable. Discrete lines demanded an explanation, and that explanation is quantization." },
  { t:"idea", title:"The key inference", x:"Discrete emission lines mean the atom can only release **specific amounts of energy**. That means the electron can only occupy **specific energy levels**. If any energy were allowed, you would see a continuous spectrum." },
  { t:"fig", v:"bohrModel", cap:"Energy levels in hydrogen. Downward transitions emit photons; upward transitions absorb them. The gap size sets the photon's wavelength." },
  { t:"eq", hero:true, eq:"E_n = -2.178 \\times 10^{-18} / n^2   J",
    vars:[["n","principal quantum number: 1, 2, 3, …"]],
    cap:"Bohr's energy levels for **hydrogen only**. Note the negative sign." },
  { t:"warn", title:"Why the energies are negative", x:"Zero energy is defined as the electron being **completely free** of the atom (n = ∞). A bound electron has less energy than that, so every bound level is negative. n = 1 is the most negative, which makes it the **most stable** and hardest to remove. Lower on the number line means more tightly held." },
  { t:"eq", hero:true, eq:"\\Delta E = E_{final} - E_{initial}",
    cap:"**Negative ΔE** means the atom emitted a photon. **Positive ΔE** means it absorbed one." },
  { t:"steps", title:"Calculating a transition", items:[
    { do:"Compute the energy of each level with Eₙ = −2.178×10⁻¹⁸/n².", why:"Do them separately to avoid sign errors." },
    { do:"Subtract: **final minus initial**.", why:"Order matters. Getting it backwards flips emission into absorption." },
    { do:"Take the **absolute value** to find the photon's energy.", why:"A photon's energy is always positive; the sign only told you the direction." },
    { do:"Convert to wavelength with λ = hc/E.", why:"Then convert meters to nm if the question asks for it." }
  ]},
  { t:"ex", label:"Emission transition", q:"An electron in hydrogen falls from n = 3 to n = 2. Find the energy released and the wavelength of the photon.",
    steps:[
      { do:"Energy of the initial level.", math:"E_3 = -2.178\\times10^{-18}/9 = -2.420\\times10^{-19} J" },
      { do:"Energy of the final level.", math:"E_2 = -2.178\\times10^{-18}/4 = -5.445\\times10^{-19} J" },
      { do:"Subtract, final minus initial.", math:"\\Delta E = -5.445\\times10^{-19} - (-2.420\\times10^{-19})" },
      { do:"Compute.", math:"\\Delta E = -3.025 \\times 10^{-19} J" },
      { do:"Negative means emission. Take the magnitude for the photon.", math:"E_{photon} = 3.025\\times10^{-19} J" },
      { do:"Convert to wavelength.", math:"\\lambda = hc/E = (1.986\\times10^{-25})/(3.025\\times10^{-19}) = 6.56\\times10^{-7} m" },
      { do:"That is 656 nm — the red line in hydrogen's spectrum.", why:"You can literally see this line in a hydrogen discharge tube." }
    ], ans:"3.03 \\times 10^{-19} J emitted, \\lambda = 656 nm (red)" },
  { t:"table", cap:"Named series in hydrogen's spectrum", center:true, head:["Series","Transitions end at","Region"], rows:[
    ["Lyman","n = 1","ultraviolet"],
    ["Balmer","n = 2","**visible**"],
    ["Paschen","n = 3","infrared"]
  ]},
  { t:"p", x:"Only the **Balmer** series lands in the visible range, which is why hydrogen discharge tubes glow pink-violet. Transitions down to n = 1 are much larger energy gaps and land in the UV." },
  { t:"warn", title:"Where Bohr fails", x:"The Bohr model works beautifully for **hydrogen and other one-electron species** ([[He^+]], [[Li^2+]]) and fails completely for everything else. With two or more electrons, electron–electron repulsion breaks the simple 1/n² pattern. Bohr was a crucial stepping stone, not the final answer." }
],
cards:[
  { front:"Why do atoms produce line spectra rather than continuous ones?", back:"Electrons occupy only specific energy levels, so only specific energy gaps — and therefore specific wavelengths — can be emitted." },
  { front:"Bohr energy level equation", back:"Eₙ = −2.178 × 10⁻¹⁸ / n² J, valid for hydrogen and other one-electron species only." },
  { front:"Why are Bohr energies negative?", back:"Zero is defined as a free electron (n = ∞). Bound electrons have less energy than free, so all levels are negative. n = 1 is most negative and most stable." },
  { front:"How do you tell emission from absorption?", back:"ΔE = E_final − E_initial. Negative ΔE = emission (electron falls). Positive ΔE = absorption (electron rises)." },
  { front:"The three named hydrogen series", back:"Lyman (ends at n = 1, UV) · Balmer (ends at n = 2, visible) · Paschen (ends at n = 3, IR)." },
  { front:"Which series is visible?", back:"Balmer — transitions ending at n = 2. The n=3→2 line at 656 nm is the familiar red line." },
  { front:"When does the Bohr model fail?", back:"For any atom with more than one electron. Electron–electron repulsion breaks the simple 1/n² energy pattern." }
],
quiz:[
  { q:"An electron transition with a **negative** ΔE corresponds to", choices:["absorption of a photon","emission of a photon","ionization","no change"], a:1, why:"Negative ΔE means the atom lost energy, which it released as a photon. The electron fell to a lower level." },
  { q:"Which transition emits the **highest energy** photon?", choices:["n = 2 → n = 1","n = 3 → n = 2","n = 4 → n = 3","n = 5 → n = 4"], a:0, why:"The energy levels crowd together as n increases, so the gap between n = 2 and n = 1 is by far the largest." },
  { q:"The Balmer series is visible because those transitions", choices:[
    "end at n = 1",
    "end at n = 2, giving gaps that fall in the visible energy range",
    "start at n = 2",
    "involve no energy change"
  ], a:1, why:"Transitions ending at n = 2 have gaps corresponding to 400–700 nm photons." },
  { q:"The energy of the n = 1 level in hydrogen is more negative than n = 2. This means n = 1 is", choices:["less stable","more stable and harder to remove an electron from","higher in energy","unoccupied"], a:1, why:"More negative means more tightly bound to the nucleus, hence more stable." },
  { q:"The Bohr model accurately predicts the spectrum of", choices:["all atoms","hydrogen and other one-electron ions","only noble gases","only metals"], a:1, why:"It works for H, He⁺, Li²⁺ and so on. Multi-electron atoms have repulsion the model does not account for." }
],
problems:[
  { q:"Calculate the energy (J) of the n = 2 level in hydrogen. Give the **magnitude**.",
    answer:5.445e-19, unit:"J", tol:0.02,
    hint:"Eₙ = −2.178 × 10⁻¹⁸ / n², with n = 2.",
    solution:"E₂ = −2.178 × 10⁻¹⁸ / 4 = −5.445 × 10⁻¹⁹ J. Magnitude is 5.445 × 10⁻¹⁹ J." },
  { q:"An electron falls from n = 4 to n = 2 in hydrogen. What is the **magnitude of ΔE** in joules?",
    answer:4.084e-19, unit:"J", tol:0.02,
    hint:"Compute E₄ and E₂ separately, then subtract final minus initial.",
    solution:[
      { do:"Initial level.", math:"E_4 = -2.178\\times10^{-18}/16 = -1.361\\times10^{-19} J" },
      { do:"Final level.", math:"E_2 = -2.178\\times10^{-18}/4 = -5.445\\times10^{-19} J" },
      { do:"Subtract.", math:"\\Delta E = -5.445\\times10^{-19} + 1.361\\times10^{-19} = -4.084\\times10^{-19} J" },
      { do:"Emission, magnitude 4.084 × 10⁻¹⁹ J.", why:"This is the blue-green Balmer line at 486 nm." }
    ] },
  { q:"What **wavelength** (nm) of light is emitted in the n = 4 → n = 2 transition? (ΔE magnitude = 4.084 × 10⁻¹⁹ J)",
    answer:486, unit:"nm", tol:0.03,
    hint:"λ = hc/E, then convert to nm.",
    solution:[
      { do:"Apply λ = hc/E.", math:"\\lambda = (1.986\\times10^{-25})/(4.084\\times10^{-19})" },
      { do:"Compute in meters.", math:"= 4.86\\times10^{-7} m" },
      { do:"Convert.", math:"= 486 nm — the blue-green Balmer line" }
    ] }
]
},

/* ---------------- 7.3 ---------------- */
{
id:"7.3", title:"Matter as Waves",
objectives:["State de Broglie's hypothesis","Calculate the wavelength of a moving particle","State the Heisenberg uncertainty principle"],
blocks:[
  { t:"p", x:"If light — long considered a wave — can behave like a particle, de Broglie asked the reverse question: can matter behave like a wave? The answer turned out to be yes, and it is why the orbit picture of the atom had to be abandoned." },
  { t:"eq", hero:true, eq:"\\lambda = h / (mv)", vars:[["m","mass in **kg**"],["v","velocity in m/s"],["h","6.626 × 10⁻³⁴ J·s"]],
    cap:"**de Broglie wavelength.** Every moving object has one — but for anything macroscopic it is absurdly small." },
  { t:"ex", label:"Why you do not diffract", q:"Compare the de Broglie wavelength of an electron (9.11 × 10⁻³¹ kg) moving at 2.2 × 10⁶ m/s to that of a 145 g baseball at 40 m/s.",
    steps:[
      { do:"Electron.", math:"\\lambda = (6.626\\times10^{-34})/((9.11\\times10^{-31})(2.2\\times10^6))" },
      { do:"Compute.", math:"= 3.3 \\times 10^{-10} m = 0.33 nm" },
      { do:"Baseball: convert mass to kg first.", math:"\\lambda = (6.626\\times10^{-34})/((0.145)(40))" },
      { do:"Compute.", math:"= 1.1 \\times 10^{-34} m" },
      { do:"Compare: the electron's wavelength is about the size of an atom. The baseball's is 10²⁴ times smaller than a proton.", why:"Wave behavior only shows up when the wavelength is comparable to the object's surroundings." }
    ], ans:"electron 0.33 nm; baseball 1.1 \\times 10^{-34} m" },
  { t:"warn", x:"Mass must be in **kilograms**, not grams, because the joule is defined in kg·m²/s². A 145 g baseball is 0.145 kg. This is the same unit trap as u_rms in Chapter 6." },
  { t:"p", x:"De Broglie's idea was confirmed experimentally when electrons were shown to **diffract** off crystals, producing interference patterns — behavior only waves can produce. Electron microscopes work on exactly this principle, using the short electron wavelength to resolve detail far below what visible light allows." },

  { t:"h", x:"The uncertainty principle" },
  { t:"eq", hero:true, eq:"\\Delta x \\cdot \\Delta(mv) \\geq h / 4\\pi",
    cap:"**Heisenberg's uncertainty principle.** The more precisely you know position, the less precisely you can know momentum." },
  { t:"idea", title:"Why this killed the orbit model", x:"Bohr's model required an electron to have a **definite position and a definite momentum** at every instant — a well-defined circular orbit. Heisenberg proved that is not merely hard to measure, it is not a meaningful description of reality. Orbits had to be replaced by **orbitals**: regions of probability." },
  { t:"analogy", x:"Picture a fast-spinning fan blade. You cannot point to where the blade *is* — you can only describe the blurred region where it spends its time. An orbital is that blurred region for an electron. It is not a path; it is a probability map." },
  { t:"p", x:"This is why every orbital picture you will see is drawn as a fuzzy cloud or a surface enclosing 90% probability. There is no sharp edge and no trajectory — those concepts simply do not apply at this scale." }
],
cards:[
  { front:"de Broglie equation", back:"λ = h/(mv). Mass must be in kg. Every moving object has a wavelength." },
  { front:"Why do we not notice the wave nature of everyday objects?", back:"Their mass is enormous compared to h, so λ is around 10⁻³⁴ m — far too small to produce any observable effect." },
  { front:"What experiment confirmed matter waves?", back:"Electron diffraction off crystals, producing interference patterns that only waves can create." },
  { front:"Heisenberg uncertainty principle", back:"Δx · Δ(mv) ≥ h/4π. You cannot simultaneously know an electron's position and momentum precisely." },
  { front:"Why did the uncertainty principle kill Bohr's orbits?", back:"An orbit requires a definite position and momentum at once. Heisenberg showed that is not a meaningful description, so orbits were replaced by probability regions called orbitals." },
  { front:"What is an **orbital**?", back:"A region of space where an electron is likely to be found — conventionally the volume enclosing 90% probability. Not a path." }
],
quiz:[
  { q:"According to de Broglie, the wavelength of a particle is", choices:[
    "directly proportional to its mass",
    "inversely proportional to its momentum",
    "independent of its speed",
    "always in the visible range"
  ], a:1, why:"λ = h/(mv), so wavelength is inversely proportional to momentum mv. Heavier or faster means shorter wavelength." },
  { q:"Why is the wave nature of a baseball not observable?", choices:[
    "Baseballs are not made of atoms",
    "Its de Broglie wavelength is about 10⁻³⁴ m, far too small to detect",
    "Baseballs move too slowly",
    "Only charged particles have wavelengths"
  ], a:1, why:"The wavelength is many orders of magnitude smaller than any physical feature, so no diffraction or interference is possible." },
  { q:"The Heisenberg uncertainty principle states that you cannot simultaneously know an electron's", choices:[
    "charge and mass",
    "position and momentum with unlimited precision",
    "energy and charge",
    "spin and mass"
  ], a:1, why:"That is the position–momentum pair. Knowing one more precisely necessarily degrades knowledge of the other." },
  { q:"An **orbital** is best described as", choices:[
    "a circular path an electron follows",
    "a region of high probability for finding an electron",
    "the nucleus of an atom",
    "a fixed energy level"
  ], a:1, why:"Orbitals are probability distributions, not trajectories. The uncertainty principle forbids well-defined paths." },
  { q:"Doubling an electron's speed changes its de Broglie wavelength by a factor of", choices:["2","4","½","√2"], a:2, why:"λ = h/(mv), so λ is inversely proportional to v. Doubling the speed halves the wavelength." }
],
problems:[
  { q:"Calculate the **de Broglie wavelength** (in m) of an electron (9.11 × 10⁻³¹ kg) moving at 5.00 × 10⁶ m/s.",
    answer:1.455e-10, unit:"m", tol:0.03,
    hint:"λ = h/(mv) with h = 6.626 × 10⁻³⁴.",
    solution:[
      { do:"Compute the momentum.", math:"mv = (9.11\\times10^{-31})(5.00\\times10^6) = 4.555\\times10^{-24}" },
      { do:"Divide h by it.", math:"\\lambda = (6.626\\times10^{-34})/(4.555\\times10^{-24})" },
      { do:"Compute.", math:"= 1.455\\times10^{-10} m = 0.146 nm" }
    ] },
  { q:"What is the de Broglie wavelength (m) of a 0.0500 kg object moving at 25.0 m/s?",
    answer:5.30e-34, unit:"m", tol:0.03,
    hint:"Same formula — the mass is already in kg.",
    solution:"λ = (6.626 × 10⁻³⁴)/((0.0500)(25.0)) = (6.626 × 10⁻³⁴)/1.25 = 5.30 × 10⁻³⁴ m. Utterly undetectable." }
]
},

/* ---------------- 7.4 ---------------- */
{
id:"7.4", title:"Quantum Numbers for the Hydrogen Atom",
objectives:["Identify the four quantum numbers and their allowed values","Relate quantum numbers to shells, subshells, and orbitals","Describe orbital shapes"],
blocks:[
  { t:"p", x:"Solving the Schrödinger equation for hydrogen produces a set of allowed solutions, each labeled by a combination of **quantum numbers**. Think of them as an electron's complete address: which building, which floor, which apartment, which bed." },
  { t:"fig", v:"quantumNumbers", cap:"The four quantum numbers. Each one is constrained by the one above it." },
  { t:"table", cap:"Allowed values — the constraints are what get tested", center:true,
    head:["Number","Symbol","Allowed values","Tells you"], rows:[
    ["Principal","**n**","1, 2, 3, … (positive integers)","shell · size · energy"],
    ["Angular momentum","**ℓ**","0 to n − 1","subshell shape (s, p, d, f)"],
    ["Magnetic","**mℓ**","−ℓ to +ℓ, including 0","which orientation of that orbital"],
    ["Spin","**mₛ**","+½ or −½ only","electron spin direction"]
  ]},
  { t:"table", cap:"ℓ values map to subshell letters", center:true,
    head:["ℓ","Letter","Orbitals in the subshell (2ℓ+1)","Max electrons"], rows:[
    ["0","**s**","1","2"],
    ["1","**p**","3","6"],
    ["2","**d**","5","10"],
    ["3","**f**","7","14"]
  ]},
  { t:"idea", title:"Two formulas worth memorizing", x:"Number of **orbitals** in a subshell = **2ℓ + 1**. Number of orbitals in a whole shell = **n²**. Maximum electrons in a shell = **2n²**. So shell n = 3 has 9 orbitals and holds 18 electrons." },
  { t:"fig", v:"orbitalShapes", cap:"Orbital shapes. s is spherical, p is a dumbbell with a node at the nucleus, d is mostly cloverleaf." },
  { t:"warn", title:"The constraint chain", x:"ℓ **cannot** equal or exceed n. So there is no 1p orbital (n = 1 allows only ℓ = 0), no 2d orbital (n = 2 allows ℓ = 0 or 1), and no 3f. Exam questions love asking which of four listed orbitals is impossible — check ℓ ≤ n−1 first." },
  { t:"ex", label:"Enumerating a shell", q:"List all subshells and orbitals available in the n = 3 shell.",
    steps:[
      { do:"Allowed ℓ values run from 0 to n − 1.", math:"\\ell = 0, 1, 2" },
      { do:"ℓ = 0 is the 3s subshell, with mℓ = 0.", math:"1 orbital" },
      { do:"ℓ = 1 is the 3p subshell, with mℓ = −1, 0, +1.", math:"3 orbitals" },
      { do:"ℓ = 2 is the 3d subshell, with mℓ = −2, −1, 0, +1, +2.", math:"5 orbitals" },
      { do:"Total orbitals.", math:"1 + 3 + 5 = 9 = n^2  \\checkmark" },
      { do:"Each orbital holds 2 electrons.", math:"9 \\times 2 = 18 = 2n^2  \\checkmark" }
    ], ans:"3s, 3p, 3d — 9 orbitals, 18 electrons maximum" },
  { t:"p", x:"**Pauli exclusion principle:** no two electrons in the same atom can have all four quantum numbers identical. Since the first three define an orbital, and mₛ has only two values, this is exactly why **an orbital holds a maximum of two electrons** — and they must have opposite spins." },
  { t:"p", x:"One more feature worth knowing: **nodes** are regions where the probability of finding the electron is zero. An orbital has n − 1 total nodes. This is why a p orbital has its characteristic pinch at the nucleus." }
],
cards:[
  { front:"The four quantum numbers and what each specifies", back:"**n** shell/energy · **ℓ** subshell shape · **mℓ** orbital orientation · **mₛ** spin (+½ or −½)." },
  { front:"Allowed values of ℓ", back:"0 to n − 1. So ℓ can never equal or exceed n — there is no 1p or 2d orbital." },
  { front:"Allowed values of mℓ", back:"−ℓ through 0 to +ℓ, giving 2ℓ + 1 orbitals in the subshell." },
  { front:"ℓ values and their letters", back:"ℓ = 0 is s · 1 is p · 2 is d · 3 is f" },
  { front:"Orbitals per subshell for s, p, d, f", back:"s: 1 · p: 3 · d: 5 · f: 7. Formula is 2ℓ + 1." },
  { front:"Maximum electrons in s, p, d, f subshells", back:"s: 2 · p: 6 · d: 10 · f: 14. Two per orbital." },
  { front:"Orbitals and electrons in shell n", back:"n² orbitals, holding 2n² electrons. Shell 3 has 9 orbitals and 18 electrons." },
  { front:"Pauli exclusion principle", back:"No two electrons in an atom share all four quantum numbers. This limits each orbital to 2 electrons with opposite spins." },
  { front:"Shape of s, p, and d orbitals", back:"s spherical · p dumbbell with a node at the nucleus · d mostly cloverleaf (four lobes)." }
],
quiz:[
  { q:"Which set of quantum numbers is **impossible**?", choices:["n=2, ℓ=1, mℓ=0","n=3, ℓ=2, mℓ=−2","n=2, ℓ=2, mℓ=1","n=4, ℓ=0, mℓ=0"], a:2, why:"ℓ must be less than n. For n = 2, ℓ can only be 0 or 1 — so ℓ = 2 is forbidden. There is no 2d orbital." },
  { q:"How many orbitals are in the n = 4 shell?", choices:["4","8","16","32"], a:2, why:"Orbitals per shell = n² = 16. Those hold 2n² = 32 electrons." },
  { q:"How many electrons can a **d subshell** hold?", choices:["2","6","10","14"], a:2, why:"ℓ = 2 gives 2ℓ+1 = 5 orbitals, and each holds 2 electrons, so 10 total." },
  { q:"The quantum number that determines an orbital's **orientation** in space is", choices:["n","ℓ","mℓ","mₛ"], a:2, why:"mℓ distinguishes the three p orbitals (p_x, p_y, p_z) or the five d orbitals from one another." },
  { q:"An orbital can hold at most two electrons because", choices:[
    "electrons repel each other",
    "mₛ has only two allowed values, so Pauli exclusion permits only two",
    "orbitals are small",
    "n² limits the count"
  ], a:1, why:"Two electrons in the same orbital already share n, ℓ, and mℓ. Only the two spin values keep them distinguishable, so a third is impossible." },
  { q:"Which subshell does NOT exist?", choices:["3d","4f","2p","3f"], a:3, why:"f requires ℓ = 3, which requires n ≥ 4. So 4f exists but 3f does not." }
],
problems:[
  { q:"How many **orbitals** are in the n = 5 shell?",
    answer:25, tol:0,
    hint:"Orbitals per shell = n².",
    solution:"n² = 5² = 25 orbitals, which can hold 2n² = 50 electrons." },
  { q:"How many total **electrons** can the 4f subshell hold?",
    answer:14, tol:0,
    hint:"f means ℓ = 3. Find the number of orbitals, then double it.",
    solution:"ℓ = 3 gives 2ℓ + 1 = 7 orbitals. Each holds 2 electrons, so 14 total." },
  { q:"For n = 4, how many **subshells** are there?",
    answer:4, tol:0,
    hint:"ℓ runs from 0 to n − 1.",
    solution:"ℓ = 0, 1, 2, 3 — that is 4s, 4p, 4d, and 4f, so four subshells." }
]
},

/* ---------------- 7.5 ---------------- */
{
id:"7.5", title:"Energy Levels in Multielectron Atoms",
objectives:["Explain why subshells split in energy for multielectron atoms","Define shielding and effective nuclear charge","Order subshells by energy"],
blocks:[
  { t:"p", x:"In hydrogen, energy depends **only on n**. The 2s and 2p orbitals have identical energy. Add a second electron and that clean picture breaks — because now electrons repel one another." },
  { t:"defs", items:[
    ["Shielding (screening)","Inner electrons partially block outer electrons from feeling the full nuclear charge."],
    ["Effective nuclear charge (Z_eff)","The net positive charge an electron actually experiences. Z_eff = Z − (shielding). Always less than Z."],
    ["Penetration","How close to the nucleus an orbital's electron density reaches. Better penetration means less shielding and lower energy."]
  ]},
  { t:"eq", hero:true, eq:"Z_{eff} = Z - S", vars:[["Z","actual nuclear charge (protons)"],["S","shielding from other electrons"]],
    cap:"The single concept behind nearly every trend in Chapter 8." },
  { t:"idea", title:"Why 2s is lower in energy than 2p", x:"An s orbital has a small but real amount of electron density very close to the nucleus — it **penetrates** the inner shells. That electron spends part of its time inside the shielding, feeling a higher Z_eff, which lowers its energy. A p orbital has a node at the nucleus, so it penetrates less. Result: **s < p < d < f** within any shell." },
  { t:"table", cap:"Energy ordering within a shell", center:true, head:["Orbital","Penetration","Shielding felt","Energy"], rows:[
    ["s","best","least","**lowest**"],
    ["p","good","more","higher"],
    ["d","poor","more still","higher"],
    ["f","worst","most","**highest**"]
  ]},
  { t:"p", x:"Once subshells split this way, the ordering across shells starts to overlap. The classic case: **4s fills before 3d**, because 4s penetrates so well that it drops below 3d in energy." },
  { t:"warn", title:"The 4s/3d subtlety worth knowing", x:"4s **fills** before 3d — but once 3d is occupied, 3d drops below 4s. That is why transition metals **lose their 4s electrons first** when they ionize. [[Fe]] is [Ar]3d⁶4s², but [[Fe^2+]] is [Ar]3d⁶ — the 4s electrons leave, not the 3d. This trips up almost everyone the first time." }
],
cards:[
  { front:"In hydrogen, what determines orbital energy?", back:"n alone. 2s and 2p have identical energy in a one-electron atom." },
  { front:"Why do subshells split in multielectron atoms?", back:"Electron–electron repulsion and shielding. Orbitals that penetrate closer to the nucleus feel a higher Z_eff and drop in energy." },
  { front:"Define **shielding**", back:"Inner electrons partially block outer electrons from the full nuclear charge." },
  { front:"Effective nuclear charge formula", back:"Z_eff = Z − S. The net attraction an electron actually experiences, always less than the full nuclear charge." },
  { front:"Energy order within a shell", back:"s < p < d < f. Better penetration means less shielding and lower energy." },
  { front:"Why does 4s fill before 3d?", back:"4s penetrates so effectively that its energy drops below 3d for a neutral atom." },
  { front:"Which electrons does a transition metal lose first?", back:"The 4s electrons, not the 3d. Fe is [Ar]3d⁶4s²; Fe²⁺ is [Ar]3d⁶." }
],
quiz:[
  { q:"In a multielectron atom, which has the lowest energy?", choices:["3s","3p","3d","they are equal"], a:0, why:"Within a shell, s < p < d < f because s penetrates closest to the nucleus and is least shielded." },
  { q:"Effective nuclear charge is", choices:[
    "always equal to the atomic number",
    "the nuclear charge minus shielding from other electrons",
    "always negative",
    "the same for all electrons in an atom"
  ], a:1, why:"Z_eff = Z − S. Inner electrons screen outer ones, so outer electrons feel less than the full nuclear pull." },
  { q:"Iron is [Ar]3d⁶4s². The configuration of [[Fe^2+]] is", choices:["[Ar]3d⁴4s²","[Ar]3d⁶","[Ar]3d⁸","[Ar]3d⁵4s¹"], a:1, why:"Transition metals lose 4s electrons first, even though 4s filled first. Removing both 4s electrons leaves [Ar]3d⁶." },
  { q:"In a hydrogen atom, 2s and 2p orbitals", choices:[
    "have the same energy",
    "differ, with 2s lower",
    "differ, with 2p lower",
    "do not both exist"
  ], a:0, why:"With only one electron there is no shielding, so energy depends only on n. The splitting appears only in multielectron atoms." },
  { q:"An s orbital is lower in energy than a p orbital in the same shell because it", choices:[
    "is larger",
    "penetrates closer to the nucleus and is less shielded",
    "holds more electrons",
    "has more nodes"
  ], a:1, why:"Penetration lets an s electron spend time inside the shielding, experiencing a higher Z_eff." }
],
problems:[]
},

/* ---------------- 7.6 ---------------- */
{
id:"7.6", title:"Multielectron Atoms and the Aufbau Principle",
objectives:["Apply the aufbau principle, Pauli exclusion, and Hund's rule","Determine the filling order of orbitals","Draw orbital box diagrams"],
blocks:[
  { t:"steps", title:"The three rules that build every configuration", items:[
    { do:"**Aufbau principle** — fill the lowest-energy orbital available first.", why:"Aufbau is German for building up. Nature seeks the lowest energy arrangement." },
    { do:"**Pauli exclusion principle** — maximum two electrons per orbital, and they must have opposite spins.", why:"Follows from no two electrons sharing all four quantum numbers." },
    { do:"**Hund's rule** — within a set of equal-energy orbitals, put one electron in each before pairing any up, and keep those unpaired spins parallel.", why:"Electrons repel, so they spread out. Parallel spins are also slightly lower in energy." }
  ]},
  { t:"fig", v:"aufbau", cap:"The diagonal rule. Follow each arrow from tail to head, then start the next arrow." },
  { t:"p", x:"The resulting order is: **1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f 6d 7p**. Notice 4s appears before 3d, and 6s before 4f." },
  { t:"tip", title:"You do not need the diagonal chart on an exam", x:"The **periodic table itself is the filling order**. Read left to right, top to bottom: groups 1–2 are the s-block, groups 13–18 are the p-block, the middle is the d-block (with n one less than the row number), and the bottom two rows are the f-block (n two less). Once you see this, the diagonal chart becomes unnecessary." },
  { t:"fig", v:"orbitalBox", cap:"Nitrogen's box diagram. Hund's rule spreads the three 2p electrons across all three orbitals with parallel spins rather than pairing two of them." },
  { t:"ex", label:"Building a configuration", q:"Write the full electron configuration and orbital box diagram for oxygen (Z = 8).",
    steps:[
      { do:"Oxygen has 8 electrons. Fill 1s first.", math:"1s^2  (2 electrons used)" },
      { do:"Next lowest is 2s.", math:"2s^2  (4 used)" },
      { do:"Remaining 4 electrons go into 2p, which holds 6.", math:"2p^4" },
      { do:"Apply Hund's rule to the 2p electrons: one in each of the three orbitals first, then the fourth pairs up.", math:"\\uparrow\\downarrow \\; \\uparrow \\; \\uparrow" },
      { do:"Count unpaired electrons.", why:"Two unpaired — which is why O₂ is paramagnetic, a fact you will revisit in MO theory." }
    ], ans:"1s^2 2s^2 2p^4, with 2 unpaired electrons" },
  { t:"h", x:"Condensed (noble gas) notation" },
  { t:"p", x:"Writing out every electron gets tedious. Replace the inner core with the **preceding noble gas in brackets**, then write only what comes after." },
  { t:"table", center:true, head:["Element","Full configuration","Condensed"], rows:[
    ["Na (11)","1s²2s²2p⁶3s¹","**[Ne]3s¹**"],
    ["Ca (20)","1s²2s²2p⁶3s²3p⁶4s²","**[Ar]4s²**"],
    ["Br (35)","1s²2s²2p⁶3s²3p⁶4s²3d¹⁰4p⁵","**[Ar]4s²3d¹⁰4p⁵**"]
  ]},
  { t:"warn", title:"The two exceptions you must know", x:"**Chromium** is [Ar]3d⁵4s¹, not 3d⁴4s². **Copper** is [Ar]3d¹⁰4s¹, not 3d⁹4s². A half-filled or completely filled d subshell is extra stable, so one 4s electron promotes to 3d. These two appear on exams constantly — memorize them." },
  { t:"p", x:"**Valence electrons** are those in the outermost shell (highest n) — they do the chemistry. For main-group elements the group number gives the count directly. Everything else is **core** electrons." }
],
cards:[
  { front:"The three rules for electron configurations", back:"**Aufbau**: fill lowest energy first. **Pauli**: max 2 per orbital, opposite spins. **Hund**: one electron in each equal-energy orbital before pairing, spins parallel." },
  { front:"State the orbital filling order through 4p", back:"1s 2s 2p 3s 3p 4s 3d 4p. Note that 4s comes before 3d." },
  { front:"Hund's rule in one sentence", back:"Spread electrons out across degenerate orbitals with parallel spins before pairing any of them up." },
  { front:"What is condensed (noble gas) notation?", back:"Replace the inner core with the preceding noble gas in brackets. Na becomes [Ne]3s¹." },
  { front:"Electron configuration of **chromium**", back:"[Ar]3d⁵4s¹ — NOT 3d⁴4s². A half-filled d subshell is extra stable." },
  { front:"Electron configuration of **copper**", back:"[Ar]3d¹⁰4s¹ — NOT 3d⁹4s². A filled d subshell is extra stable." },
  { front:"Configuration of oxygen and its unpaired electrons", back:"1s²2s²2p⁴ with 2 unpaired electrons in the 2p orbitals (Hund's rule)." },
  { front:"How can the periodic table replace the diagonal rule?", back:"Read it left to right: groups 1–2 are s-block, 13–18 are p-block, the middle is d-block (n = row − 1), bottom rows are f-block (n = row − 2)." },
  { front:"What are valence electrons?", back:"Electrons in the outermost shell (highest n). They determine chemical behavior. For main-group elements the group number gives the count." }
],
quiz:[
  { q:"The electron configuration of sulfur (Z = 16) is", choices:["1s²2s²2p⁶3s²3p⁴","1s²2s²2p⁶3s²3p⁶","1s²2s²2p⁶3s²3d⁴","1s²2s²2p⁸3s²3p²"], a:0, why:"Count to 16: 2 + 2 + 6 + 2 + 4 = 16. The last four electrons go into 3p." },
  { q:"According to **Hund's rule**, the three electrons in a 2p subshell will", choices:[
    "pair up in one orbital",
    "occupy three separate orbitals with parallel spins",
    "occupy two orbitals",
    "have opposite spins in the same orbital"
  ], a:1, why:"Electrons spread out to minimize repulsion, one per orbital with parallel spins, before any pairing occurs." },
  { q:"The correct configuration of **chromium** (Z = 24) is", choices:["[Ar]3d⁴4s²","[Ar]3d⁵4s¹","[Ar]3d⁶","[Ar]4s²4p⁴"], a:1, why:"Chromium is an exception — a half-filled 3d⁵ set plus 4s¹ is more stable than 3d⁴4s²." },
  { q:"How many **unpaired electrons** does nitrogen (Z = 7) have?", choices:["0","1","2","3"], a:3, why:"Nitrogen is 1s²2s²2p³. Hund's rule puts one electron in each of the three 2p orbitals, all parallel — three unpaired." },
  { q:"The condensed configuration [Kr]5s² corresponds to", choices:["Sr","Ca","Ba","Rb"], a:0, why:"Krypton is element 36; adding two more electrons in 5s gives Z = 38, which is strontium." },
  { q:"Which orbital is filled **immediately after** 4s?", choices:["4p","3d","4d","5s"], a:1, why:"The filling order is 4s then 3d then 4p. This is what creates the first row of transition metals." }
],
problems:[
  { q:"How many **unpaired electrons** are in an atom of iron, [Ar]3d⁶4s²?",
    answer:4, tol:0,
    hint:"Distribute 6 electrons across five 3d orbitals using Hund's rule.",
    solution:[
      { do:"Place one electron in each of the five 3d orbitals.", math:"\\uparrow \\; \\uparrow \\; \\uparrow \\; \\uparrow \\; \\uparrow  (5 used)" },
      { do:"The sixth electron must pair up in the first orbital.", math:"\\uparrow\\downarrow \\; \\uparrow \\; \\uparrow \\; \\uparrow \\; \\uparrow" },
      { do:"Count the unpaired.", math:"4 unpaired electrons" },
      { do:"The 4s² pair is fully paired and contributes none.", why:"This is why iron is strongly magnetic." }
    ] },
  { q:"How many **valence electrons** does phosphorus (group 5A) have?",
    answer:5, tol:0,
    hint:"For main-group elements, the group number gives the valence count.",
    solution:"Phosphorus is [Ne]3s²3p³. The outermost shell (n = 3) holds 2 + 3 = 5 electrons, matching its group number 5A." },
  { q:"How many electrons are in the **3d subshell** of copper, [Ar]3d¹⁰4s¹?",
    answer:10, tol:0,
    hint:"Copper is one of the two standard exceptions.",
    solution:"Copper promotes one 4s electron into 3d to achieve a completely filled 3d¹⁰ subshell, which is unusually stable. So the 3d subshell holds 10 electrons and 4s holds just 1." }
]
},

/* ---------------- 7.7 ---------------- */
{
id:"7.7", title:"Electron Configurations and the Periodic Table",
objectives:["Use the periodic table to write configurations directly","Identify s, p, d, and f blocks","Relate configuration to group and period","Write configurations for ions"],
blocks:[
  { t:"idea", title:"The periodic table IS the filling order", x:"The table was built by grouping elements with similar properties, decades before anyone knew about electrons. It turned out that those groupings correspond exactly to **valence electron configurations**. That is the deep result of this whole chapter." },
  { t:"table", cap:"Reading the blocks off the table", center:true,
    head:["Block","Groups","Filling","n relative to row"], rows:[
    ["**s**","1–2 (plus He)","ns","n = row number"],
    ["**p**","13–18","np","n = row number"],
    ["**d**","3–12","(n−1)d","**one less** than the row"],
    ["**f**","lanthanides, actinides","(n−2)f","**two less** than the row"]
  ]},
  { t:"steps", title:"Writing any configuration straight off the table", items:[
    { do:"Find your element and note the nearest **preceding noble gas**.", why:"That becomes your bracket." },
    { do:"Start at the beginning of the next row and read left to right toward your element.", why:"Each box you pass is one electron." },
    { do:"Label each block you cross with the right n: s and p use the row number, d uses row − 1, f uses row − 2.", why:"This is where most errors happen." },
    { do:"Stop at your element and count the boxes in that final block.", why:"That gives the last superscript." }
  ]},
  { t:"ex", label:"Reading a configuration off the table", q:"Write the condensed configuration of bromine (Z = 35) using only the periodic table.",
    steps:[
      { do:"The preceding noble gas is argon (Z = 18).", math:"[Ar]" },
      { do:"Bromine is in period 4. Start across row 4: the s-block first.", math:"4s^2" },
      { do:"Next cross the d-block, which in row 4 is 3d.", math:"3d^{10}" },
      { do:"Then into the p-block. Bromine is the 5th box of the p-block.", math:"4p^5" },
      { do:"Assemble.", math:"[Ar]4s^2 3d^{10} 4p^5" },
      { do:"Check: 18 + 2 + 10 + 5 = 35.", why:"Always verify the electron count against Z." }
    ], ans:"[Ar]4s^2 3d^{10} 4p^5" },
  { t:"tip", x:"Always **check that the electrons sum to Z**. It takes five seconds and catches nearly every configuration error, including the block-numbering mistakes." },

  { t:"h", x:"Configurations for ions" },
  { t:"steps", title:"Ion configurations", items:[
    { do:"For an **anion**, add electrons to the next available orbital.", math:"Cl: [Ne]3s^2 3p^5  ->  Cl^-: [Ne]3s^2 3p^6 = [Ar]" },
    { do:"For a **main-group cation**, remove electrons from the outermost shell.", math:"Na: [Ne]3s^1  ->  Na^+: [Ne]" },
    { do:"For a **transition metal cation**, remove **ns electrons first**, before (n−1)d.", math:"Fe: [Ar]3d^6 4s^2  ->  Fe^{2+}: [Ar]3d^6  ->  Fe^{3+}: [Ar]3d^5" }
  ]},
  { t:"warn", x:"This is worth repeating because it is so counterintuitive: 4s **fills first** but **empties first**. Once 3d is occupied it sits below 4s in energy, so the 4s electrons are the outermost and the easiest to remove. Never take a d electron out first." },
  { t:"p", x:"Notice that [[Fe^3+]] is [Ar]3d⁵ — a **half-filled** d subshell. That extra stability is exactly why iron(III) is such a common oxidation state." },
  { t:"defs", cap:"Magnetic behavior", items:[
    ["Paramagnetic","Has one or more **unpaired** electrons. Attracted into a magnetic field."],
    ["Diamagnetic","**All** electrons paired. Weakly repelled by a magnetic field."]
  ]},
  { t:"exam", x:"A standard exam item gives you an ion and asks for its configuration and whether it is paramagnetic. Work in order: neutral atom configuration → remove or add electrons correctly (ns before (n−1)d for cations) → distribute the remaining d electrons with Hund's rule → count unpaired." }
],
cards:[
  { front:"How does the periodic table encode the filling order?", back:"Reading left to right, top to bottom gives the aufbau order. Groups 1–2 s-block, 13–18 p-block, 3–12 d-block, bottom rows f-block." },
  { front:"What n value does the d-block use?", back:"One less than the row number. Row 4 fills 3d." },
  { front:"What n value does the f-block use?", back:"Two less than the row number. Row 6 fills 4f." },
  { front:"How do you write an anion configuration?", back:"Add electrons to the next available orbital. Cl⁻ becomes [Ne]3s²3p⁶, the same as argon." },
  { front:"How do you write a transition metal cation configuration?", back:"Remove ns electrons BEFORE (n−1)d. Fe [Ar]3d⁶4s² becomes Fe²⁺ [Ar]3d⁶." },
  { front:"Configuration of Fe³⁺ and why it is common", back:"[Ar]3d⁵ — a half-filled d subshell, which is extra stable." },
  { front:"Paramagnetic vs diamagnetic", back:"**Paramagnetic**: one or more unpaired electrons, attracted to a magnet. **Diamagnetic**: all electrons paired, weakly repelled." },
  { front:"Quick check for any configuration you write", back:"Sum the superscripts and confirm they equal Z (or Z minus the charge for an ion)." }
],
quiz:[
  { q:"The configuration [Ar]4s²3d¹⁰4p³ belongs to", choices:["P","As","Sb","Ga"], a:1, why:"Count: 18 + 2 + 10 + 3 = 33, which is arsenic. It is in period 4, group 15." },
  { q:"The electron configuration of [[Ca^2+]] is", choices:["[Ar]4s²","[Ar]","[Ne]3s²3p⁴","[Ar]4s¹"], a:1, why:"Calcium is [Ar]4s². Removing both 4s electrons leaves the argon core exactly." },
  { q:"Which ion is **paramagnetic**?", choices:["Zn²⁺ [Ar]3d¹⁰","Ca²⁺ [Ar]","Cu⁺ [Ar]3d¹⁰","Fe³⁺ [Ar]3d⁵"], a:3, why:"Fe³⁺ has five d electrons spread one per orbital by Hund's rule — five unpaired electrons. The other three all have completely filled subshells with everything paired." },
  { q:"Elements in the same **group** have", choices:[
    "the same number of total electrons",
    "the same valence electron configuration",
    "the same atomic mass",
    "the same number of shells"
  ], a:1, why:"Identical valence configurations are why group members behave chemically alike. That is the whole reason the table is arranged this way." },
  { q:"When a transition metal forms a cation, electrons are removed first from", choices:["the (n−1)d subshell","the ns subshell","the np subshell","the innermost shell"], a:1, why:"Once d is occupied it drops below ns in energy, so the ns electrons are outermost and leave first — even though ns filled first." },
  { q:"Which element is in the **d-block** of period 5?", choices:["Sr","Mo","Sn","I"], a:1, why:"Molybdenum is a transition metal in period 5, filling 4d. Sr is s-block; Sn and I are p-block." }
],
problems:[
  { q:"Write the number of electrons in the **4p subshell** of selenium (Z = 34).",
    answer:4, tol:0,
    hint:"Se is [Ar]4s²3d¹⁰4p^x. Solve for x using the total electron count.",
    solution:[
      { do:"Start from the argon core.", math:"[Ar] = 18 electrons" },
      { do:"Add the 4s and 3d subshells.", math:"18 + 2 + 10 = 30" },
      { do:"The remainder goes into 4p.", math:"34 - 30 = 4" },
      { do:"So selenium is [Ar]4s²3d¹⁰4p⁴.", why:"It is in group 16, and 2 + 4 = 6 valence electrons, which matches." }
    ] },
  { q:"How many **unpaired electrons** does [[Mn^2+]] have? (Mn is Z = 25)",
    answer:5, tol:0,
    hint:"Write Mn's configuration, remove the 4s electrons, then apply Hund's rule to the 3d electrons.",
    solution:[
      { do:"Neutral manganese.", math:"Mn: [Ar]3d^5 4s^2" },
      { do:"Remove the two 4s electrons.", math:"Mn^{2+}: [Ar]3d^5" },
      { do:"Distribute 5 electrons over 5 d orbitals by Hund's rule.", math:"\\uparrow \\; \\uparrow \\; \\uparrow \\; \\uparrow \\; \\uparrow" },
      { do:"All five are unpaired.", why:"Half-filled d⁵ — the maximum possible unpaired count for a d subshell." }
    ] },
  { q:"How many electrons does the ion [[S^2-]] have? (S is Z = 16)",
    answer:18, tol:0,
    hint:"Anions gain electrons equal to the magnitude of the negative charge.",
    solution:"Sulfur has 16 electrons. A 2− charge means two extra, giving 18 — the same as argon. So S²⁻ is [Ne]3s²3p⁶ = [Ar]." }
]
}

]});
