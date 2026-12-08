const sourceSlides = [
  {
    "title": "Comparison of qLDPC & Surface Codes under STAR Framework",
    "speaker": "Harman",
    "notes": "Harman, about 45 seconds. Hi everyone. Our project is a comparison of qLDPC codes and the surface code under the STAR framework. Our inspiration is a 2026 paper by Refaat Ismail, Milan Kornjača, Hong-Ye Hu, Nishad Maskara, Sheng-Tao Wang, Hengyun Zhou and Chen Zhao, Fast and Parallel High-Rate STAR Architecture for Megaquop Quantum Simulation. STAR stands for Space-Time efficient Analog Rotation. It is a way to run small rotation gates, the gates quantum simulations need most, on error-corrected neutral-atom hardware. Instead of building each rotation out of many smaller gates, STAR prepares the rotation as a special state, checks it, and then transfers it onto the data. As we saw in Professor Hui Jin’s lecture on quantum LDPC codes, the surface code needs a whole patch for every logical qubit, while qLDPC codes like the bicycle code can store many logical qubits in one block. So our main question was: if we use a qLDPC code instead of the surface code, does STAR become cheaper for the same simulation? The picture shows the three layers we keep coming back to: the rotations on top, the code in the middle, and the atoms at the bottom.",
    "text": "<p>Does a higher-rate code make STAR cheaper for the same 64-spin Ising simulation on neutral atoms?</p><p>Harman · Udaya · Adrian · Epameinondas · Elizabeth</p><p>Columbia University · December 2026</p><p>Based on Ismail et al., Fast and Parallel High-Rate STAR Architecture for Megaquop Quantum Simulation (arXiv:2606.25011)</p>",
    "tables": [],
    "image": "figure-01-8.png"
  },
  {
    "title": "The goal: price one Ising simulation on two codes",
    "speaker": "Harman",
    "notes": "Harman, about 60 seconds. Our goal was to take one real simulation and see what it costs on each code. The simulation is a model of 64 interacting spins, the transverse-field Ising model, which is the benchmark the paper uses. Running it needs about 14,000 small rotation gates, and that is the challenge. Gates like CNOT and Hadamard are easy inside a code, because every atom does the same thing. Small rotations are not, and every step of the simulation needs them. This is exactly where STAR comes in: it prepares each rotation inside the code, checks it, keeps it only if it is clean, and then teleports it onto the data. So we ran the same simulation, with the same noise, on two codes, the surface code and a qLDPC code called the bicycle chain, and compared three things: how many atoms it needs, how long it takes, and how many errors it makes.",
    "text": "<p>14,080</p><p>small Z rotations Rz(θ), θ ≈ 0.01 rad, in one run</p><p>Transverse-field Ising model, H = −g ΣX − J ΣZZ, on an 8 × 8 periodic lattice. 73 Trotter steps: 128 bonds × 73 + 64 sites × 74.</p><p>Cliffords are cheap</p><p>CNOT, H and S are transversal: every atom does the same thing.</p><p>Small rotations are the hard gate</p><p>Rz(θ) cannot be done atom by atom, and every Trotter step needs it.</p><p>STAR makes them as states</p><p>Prepare Rz(θ)|+⟩ inside the code, check it, keep it only if clean, teleport it onto the data. Error falls as θ⁴ᐟ³, so no distillation.</p><p>Same workload, same noise (p = 10⁻³): surface code d = 9 vs bicycle chain [[56,8,6]]</p><p>WE COMPARE ATOMS · TIME · LOGICAL ERROR</p>",
    "tables": [],
    "image": null
  },
  {
    "title": "Why the bicycle chain, and what we compare",
    "speaker": "Harman",
    "notes": "Harman, about 60 seconds. Why this qLDPC code? The bicycle code is the one we saw in class: its check matrix is built from a sparse circulant matrix, so every check stays small even as the code grows. Four simple reasons, on the right. First, one block stores eight logical qubits, while a surface code patch stores one; the lecture called this the surface code’s main limit, its rate of one over d squared. Second, its repeating structure matches the repeating pattern of our spin lattice, so many operations can run at the same time. Third, preparing a rotation takes fewer steps. Fourth, the STAR recipe works on it without changes, so the comparison is fair. The table shows the two codes side by side. The bicycle code uses fewer atoms for more qubits, but each of its cycles is slower, and we will see why that matters. My part was building the surface-code side, the baseline we compare everything against. Now Udaya will walk us through the hardware.",
    "text": "<div class=\"table-scroll\"><table><tr><th>Property</th><th>Surface code</th><th>Bicycle chain</th></tr><tr><td>Parameters [[n, k, d]]</td><td>[[81, 1, 9]]</td><td>[[56, 8, 6]]</td></tr><tr><td>Atoms per block</td><td>161</td><td>112</td></tr><tr><td>Logical qubits per block</td><td>1</td><td>8</td></tr><tr><td>Data rate k/n</td><td>1.23%</td><td>14.29%</td></tr><tr><td>Check weight · CNOT layers</td><td>2 or 4 · 4</td><td>8 · 8</td></tr><tr><td>Connectivity</td><td>Local</td><td>Structured shifts</td></tr><tr><td>Cycle time (paper’s assumption)</td><td>1 ms</td><td>2 ms</td></tr></table></div><p>My part: the rotated surface code, its circuits and its STAR preparation, the baseline for every bicycle number.</p><p>1 · HIGH RATE</p><p>8 logical qubits in 112 atoms, against 1 in 161.</p><p>2 · MATCHES THE LATTICE</p><p>The Ising lattice repeats. Cyclic row shifts align bond partners, so many transversal CNOTs run at once.</p><p>3 · SHORTER PREPARATION</p><p>Even-weight X checks: a STAR attempt takes 2 cycles, not 3.</p><p>4 · SAME RECIPE</p><p>Only the logical Z string (7 vs 9 qubits) changes, so the comparison is fair.</p>",
    "tables": [
      [
        [
          "Property",
          "Surface code",
          "Bicycle chain"
        ],
        [
          "Parameters [[n, k, d]]",
          "[[81, 1, 9]]",
          "[[56, 8, 6]]"
        ],
        [
          "Atoms per block",
          "161",
          "112"
        ],
        [
          "Logical qubits per block",
          "1",
          "8"
        ],
        [
          "Data rate k/n",
          "1.23%",
          "14.29%"
        ],
        [
          "Check weight · CNOT layers",
          "2 or 4 · 4",
          "8 · 8"
        ],
        [
          "Connectivity",
          "Local",
          "Structured shifts"
        ],
        [
          "Cycle time (paper’s assumption)",
          "1 ms",
          "2 ms"
        ]
      ]
    ],
    "image": null
  },
  {
    "title": "How many atoms hold the register, and for how long?",
    "speaker": "Udaya",
    "notes": "Udaya, about 75 seconds. Covers the atom-count and timing slides. Every surface patch needs 161 atoms for one logical qubit; a bicycle block needs 112 for eight. For 64 logical qubits that is 10,304 against 896, an 11.5× smaller footprint. With the paper’s 1 ms and 2 ms rounds, the bicycle register still uses 5.75× less atom-time per round, and it only loses if its round becomes 11.5× slower.",
    "text": "<div class=\"table-scroll\"><table><tr><th>Logical qubits</th><th>Surface atoms</th><th>Bicycle atoms</th></tr><tr><td>1</td><td>161</td><td>112</td></tr><tr><td>9</td><td>1,449</td><td>224</td></tr><tr><td>32</td><td>5,152</td><td>448</td></tr><tr><td>64 (this simulation)</td><td>10,304</td><td>896</td></tr></table></div><p>Asurface(L) = 161 L · Abicycle(L) = 112 ⌈L / 8⌉</p><p>Surface patch: 81 data + 80 check atoms. Bicycle block: 56 + 56, holding 8 logicals; partly filled blocks still use all their sites.</p><p>FOOTPRINT · SURFACE / BICYCLE</p><p>11.5×</p><p>10,304 / 896 atoms</p><p>ATOM-TIME PER ROUND</p><p>5.75×</p><p>(10,304 × 1 ms) / (896 × 2 ms)</p><p>BREAK-EVEN</p><p>The bicycle register stays cheaper until its round is 11.5× longer than a surface round.</p>",
    "tables": [
      [
        [
          "Logical qubits",
          "Surface atoms",
          "Bicycle atoms"
        ],
        [
          "1",
          "161",
          "112"
        ],
        [
          "9",
          "1,449",
          "224"
        ],
        [
          "32",
          "5,152",
          "448"
        ],
        [
          "64 (this simulation)",
          "10,304",
          "896"
        ]
      ]
    ],
    "image": null
  },
  {
    "title": "Which errors matter, and on which hardware",
    "speaker": "Udaya",
    "notes": "Udaya, about 75 seconds. Covers the noise-model, fault-census and hardware-sensitivity slides. Both codes get the same three noise channels at p = 10⁻³. Per logical qubit the bicycle block expects 0.070 faults per round against 0.516 for surface, but two-qubit gates dominate its budget, so doubling two-qubit noise hurts it more (1.80× vs 1.56×), while extra idle noise does not touch it at all.",
    "text": "<p>One-qubit noise</p><p>Prepare or wait: X, Y or Z with probability p/3. Idle atoms are charged during gate layers.</p><p>Two-qubit noise</p><p>After each CNOT, each of the 15 Pauli pairs with probability p/15.</p><p>Readout error</p><p>Flip the measured bit with probability p. No atom loss or transport faults.</p><p>EXPECTED FAULTS PER LOGICAL QUBIT PER ROUND · p = 10⁻³</p><p>Bicycle has 7× fewer faults per logical, but a larger share comes from two-qubit gates.</p><div class=\"table-scroll\"><table><tr><th>Scenario (× own baseline)</th><th>Surface</th><th>Bicycle</th></tr><tr><td>2× two-qubit noise</td><td>1.56×</td><td>1.80×</td></tr><tr><td>4× gate-layer idle noise</td><td>1.40×</td><td>1.00×</td></tr><tr><td>Rb-87 profile</td><td>1.62×</td><td>1.76×</td></tr></table></div><p>Bicycle atoms are never idle during gate layers, so idle noise does not hurt it; entangling-gate quality does.</p>",
    "tables": [
      [
        [
          "Scenario (× own baseline)",
          "Surface",
          "Bicycle"
        ],
        [
          "2× two-qubit noise",
          "1.56×",
          "1.80×"
        ],
        [
          "4× gate-layer idle noise",
          "1.40×",
          "1.00×"
        ],
        [
          "Rb-87 profile",
          "1.62×",
          "1.76×"
        ]
      ]
    ],
    "image": "figure-05-17.png"
  },
  {
    "title": "Surface memory improves with distance; bicycle joins the sweep",
    "speaker": "Adrian",
    "notes": "Adrian, about 60 seconds. Explain how a memory error is measured and normalised per logical qubit per round. The surface curves drop with distance as they should, and two independent sweeps agree at d = 7. The orange points are Udaya’s finished Tesseract sweep of the [[42,6,6]] bicycle block, which at 0.18% sits between the d = 7 and d = 9 surface lines and at 0.32% lands on the d = 7 line.",
    "text": "<p>Prepare a logical X or Z state, run noisy rounds, decode the syndrome history. A shot fails if any logical readout is wrong.</p><p>r̂ = F / (S · k · R)</p><p>F failures, S shots, k logical qubits, R rounds (3 × distance). Decoders: PyMatching (surface), Tesseract (bicycle).</p><p>CROSS-CHECK · d = 7, p = 0.1%, Z MEMORY</p><p>Two independent sweeps: 1.37 and 1.32 errors per million logical-qubit rounds.</p><p>Surface d = 3–9 (blue lines) and bicycle [[42,6,6]] (orange) · 95% Wilson intervals</p>",
    "tables": [],
    "image": "figure-06-13.png"
  },
  {
    "title": "Bicycle beats d = 7 memory with 7× fewer qubits per logical",
    "speaker": "Adrian",
    "notes": "Adrian, about 60 seconds. These are the final bicycle numbers from Udaya’s completed sweep, replacing the early pilot. At 0.18% physical noise the bicycle block’s error per logical qubit per round is about 2.5 times lower than distance-7 surface while using about 7 times fewer qubits per logical. At 0.32% the two are tied within error bars. Surface d = 9 still has the lowest error. The matched comparison for the larger [[56,8,6]] block used in STAR is still open.",
    "text": "<p>p = 0.18% · lower and further left is better</p><div class=\"table-scroll\"><table><tr><th>Errors per 10⁶ rounds</th><th>Bicycle</th><th>Surface d=7</th></tr><tr><td>p = 0.18% · X</td><td>7.7</td><td>17.8</td></tr><tr><td>p = 0.18% · Z</td><td>5.4</td><td>15.6</td></tr><tr><td>p = 0.32% · X</td><td>158</td><td>176</td></tr><tr><td>p = 0.32% · Z</td><td>163</td><td>154</td></tr></table></div><p>At 0.18% bicycle is about 2.5× lower; at 0.32% the intervals overlap. Bicycle uses 14 qubits per logical, d = 7 uses 97. Surface d = 9 is still about 3× lower.</p><p>Data: <a href=\"https://github.com/elijiang125/QEC_Comparison_STAR/blob/main/results/memory/bicycle.csv\">results/memory/bicycle.csv</a> · Figures: <a href=\"https://github.com/elijiang125/QEC_Comparison_STAR/tree/main/docs/udaya/presentation/memory\">docs/udaya/presentation/memory</a></p><p>Bicycle [[42,6,6]], Tesseract (beam 5), 18 rounds, stopped at 20 failures per point</p><p>OPEN: THE [[56,8,6]] STAR BLOCK</p>",
    "tables": [
      [
        [
          "Errors per 10⁶ rounds",
          "Bicycle",
          "Surface d=7"
        ],
        [
          "p = 0.18% · X",
          "7.7",
          "17.8"
        ],
        [
          "p = 0.18% · Z",
          "5.4",
          "15.6"
        ],
        [
          "p = 0.32% · X",
          "158",
          "176"
        ],
        [
          "p = 0.32% · Z",
          "163",
          "154"
        ]
      ]
    ],
    "image": "figure-07-5.png"
  },
  {
    "title": "STAR writes the angle into a code state",
    "speaker": "Elizabeth",
    "notes": "Elizabeth, about 50 seconds. The resource state stores the angle as a relative phase. TMR rotates groups of the logical Z string with small physical rotations; the group count M trades error against success rate. C(M) is what we fit from simulation.",
    "text": "<p>|mθ⟩ = Rz(θ) |+⟩L</p><p>Transversal multi-rotation (TMR)</p><p>Split one logical Z string into M groups (bicycle: 7 qubits → 3 + 2 + 2). Each group: CNOT ladder, Rz(θ*), undo the ladder.</p><p>Physical angle per group</p><p>θ* = 2 arctan[tan¹ᐟᴹ(θ/2)] ≈ 0.865 rad at θ = π/16, M = 3</p><p>The M trade-off</p><p>ε = C(M) · p · θ^(2(1−1/M)). M = 1: flat in θ, most attempts pass. M = 3: ε ∝ θ⁴ᐟ³, much lower at small θ, fewer attempts pass.</p><p>Each ellipse is one group of a logical Z string · Ismail et al., Fig. 3(b)</p>",
    "tables": [],
    "image": "figure-08-16.png"
  },
  {
    "title": "Keep an attempt only if every check reads zero",
    "speaker": "Elizabeth",
    "notes": "Elizabeth, about 50 seconds. Post-selection keeps only two kinds of terms: nothing flipped, or the whole logical string flipped, which is exactly the rotation. Any partial flip fires a check and the attempt restarts. That is why success rate, and check rounds per attempt, matter so much for cost.",
    "text": "<p>One attempt: |+⟩, Z checks and X fix, TMR(θ*), all checks must be zero · Ismail et al., Fig. 11</p><div class=\"table-scroll\"><table><tr><th>After the group rotations</th><th>Checks σ = HXz (mod 2)</th><th>Outcome</th></tr><tr><td>No group flipped</td><td>σ = 0, identity part</td><td>Kept</td></tr><tr><td>All M groups flipped</td><td>Full logical Z, σ = 0</td><td>Kept: the rotation we want</td></tr><tr><td>Only some groups flipped</td><td>Partial string, σ ≠ 0</td><td>Thrown away, restart</td></tr></table></div><p>psucc = pTMR(θ, M) · pinit</p><p>No decoder: any fired check restarts. Bicycle needs 1 post-selected round; our surface circuit needs 2, because its string ends on a weight-1 check column.</p>",
    "tables": [
      [
        [
          "After the group rotations",
          "Checks σ = HXz (mod 2)",
          "Outcome"
        ],
        [
          "No group flipped",
          "σ = 0, identity part",
          "Kept"
        ],
        [
          "All M groups flipped",
          "Full logical Z, σ = 0",
          "Kept: the rotation we want"
        ],
        [
          "Only some groups flipped",
          "Partial string, σ ≠ 0",
          "Thrown away, restart"
        ]
      ]
    ],
    "image": "figure-09-5.png"
  },
  {
    "title": "Same recipe, but bicycle makes about 2× more states per cycle",
    "speaker": "Elizabeth",
    "notes": "Elizabeth, about 55 seconds. Same recipe, different code. The bicycle chain passes initialisation more often and needs one cycle fewer per attempt, so it delivers about twice as many accepted states per cycle, and almost three times as many per thousand atoms. Rotating two of its eight logicals at once is the sweet spot.",
    "text": "<div class=\"table-scroll\"><table><tr><th>θ = π/16, M = 3, p = 10⁻³</th><th>Surface d = 9</th><th>Bicycle [[56,8,6]]</th></tr><tr><td>Atoms · logical Z string</td><td>161 · 9 qubits</td><td>112 · 7 qubits</td></tr><tr><td>Cycles per attempt</td><td>3</td><td>2</td></tr><tr><td>Initialisation passes</td><td>32.6%</td><td>42.6%</td></tr><tr><td>Projection passes</td><td>56.5%</td><td>56.5%</td></tr><tr><td>Attempts accepted</td><td>18.5%</td><td>24.1%</td></tr><tr><td>Accepted states per cycle</td><td>0.062</td><td>0.120</td></tr><tr><td>Per 1,000 atoms per cycle</td><td>0.38</td><td>1.07</td></tr></table></div><p>PARALLEL PREPARATION · BICYCLE</p><div class=\"table-scroll\"><table><tr><th>Rows rotated</th><th>Accepted</th><th>States / cycle</th></tr><tr><td>1</td><td>24.1%</td><td>0.120</td></tr><tr><td>2 (best)</td><td>13.6%</td><td>0.136</td></tr><tr><td>4</td><td>4.4%</td><td>0.087</td></tr><tr><td>8</td><td>0.4%</td><td>0.018</td></tr></table></div><p>More rows give more states per success but fewer successes. Our surface pass rate is 10% above the paper’s, so the real gap is slightly larger.</p>",
    "tables": [
      [
        [
          "θ = π/16, M = 3, p = 10⁻³",
          "Surface d = 9",
          "Bicycle [[56,8,6]]"
        ],
        [
          "Atoms · logical Z string",
          "161 · 9 qubits",
          "112 · 7 qubits"
        ],
        [
          "Cycles per attempt",
          "3",
          "2"
        ],
        [
          "Initialisation passes",
          "32.6%",
          "42.6%"
        ],
        [
          "Projection passes",
          "56.5%",
          "56.5%"
        ],
        [
          "Attempts accepted",
          "18.5%",
          "24.1%"
        ],
        [
          "Accepted states per cycle",
          "0.062",
          "0.120"
        ],
        [
          "Per 1,000 atoms per cycle",
          "0.38",
          "1.07"
        ]
      ],
      [
        [
          "Rows rotated",
          "Accepted",
          "States / cycle"
        ],
        [
          "1",
          "24.1%",
          "0.120"
        ],
        [
          "2 (best)",
          "13.6%",
          "0.136"
        ],
        [
          "4",
          "4.4%",
          "0.087"
        ],
        [
          "8",
          "0.4%",
          "0.018"
        ]
      ]
    ],
    "image": null
  },
  {
    "title": "Measuring the state’s error, and matching the paper",
    "speaker": "Epameinondas",
    "notes": "Epameinondas, about 55 seconds. To measure error we check the noisy state against a perfect copy rotated the other way. With exact MLE decoding we reproduce the paper’s bicycle numbers: C(1), C(3) and the initialisation rate all match closely. The decoder choice alone moved C(3) from 0.81 to 0.67.",
    "text": "<p>Noisy block vs a perfect copy rotated by −θ · Ismail et al., Fig. 10</p><p>ε = #{XL = −1, ZL = +1} / #{ZL = +1}</p><p>Keep shots where the two rotations cancelled; among them, XL = −1 is an error. Readout decoded jointly with exact MLE.</p><div class=\"table-scroll\"><table><tr><th>Bicycle ℓ = 4, p = 10⁻³</th><th>Ours</th><th>Paper</th></tr><tr><td>C(1)</td><td>0.46</td><td>0.47</td></tr><tr><td>C(3)</td><td>0.67</td><td>0.68</td></tr><tr><td>Initialisation success</td><td>0.426</td><td>0.429</td></tr></table></div><p>THE DECODER MATTERED</p><p>With BP+OSD our C(3) was 0.81. Exact maximum-likelihood decoding, as the paper does with Gurobi, brought it to 0.67.</p><p>Same shots for every decoder. Initialisation success stays within 1.5% of the paper for ℓ = 3 to 6.</p>",
    "tables": [
      [
        [
          "Bicycle ℓ = 4, p = 10⁻³",
          "Ours",
          "Paper"
        ],
        [
          "C(1)",
          "0.46",
          "0.47"
        ],
        [
          "C(3)",
          "0.67",
          "0.68"
        ],
        [
          "Initialisation success",
          "0.426",
          "0.429"
        ]
      ]
    ],
    "image": "figure-11-5.png"
  },
  {
    "title": "Both codes make equally good states",
    "speaker": "Epameinondas",
    "notes": "Epameinondas, about 50 seconds. Swap the code and the magic-state quality barely changes: the two codes sit on the same lines for M = 1 and M = 3. Our surface C(3) is above the paper’s even with exact decoding, so that gap is in the circuit, an open item.",
    "text": "<p>Resource-state infidelity, p = 10⁻³ · dashed: paper fits</p><p>AT θ = π/16, M = 3</p><p>1.0×10⁻⁴ surface</p><p>9.6×10⁻⁵ bicycle</p><div class=\"table-scroll\"><table><tr><th>C(3)</th><th>Ours</th><th>Paper</th></tr><tr><td>Bicycle</td><td>0.67</td><td>0.68</td></tr><tr><td>Surface</td><td>0.89</td><td>0.79</td></tr></table></div><p>Exact MLE also gives 0.89 for surface, so that 13% gap comes from the circuit, not the decoder.</p><p>The error is set by the TMR circuit, not by the code around it.</p>",
    "tables": [
      [
        [
          "C(3)",
          "Ours",
          "Paper"
        ],
        [
          "Bicycle",
          "0.67",
          "0.68"
        ],
        [
          "Surface",
          "0.89",
          "0.79"
        ]
      ]
    ],
    "image": "figure-12-5.png"
  },
  {
    "title": "Teleport the state in; fix a wrong sign by doubling the angle",
    "speaker": "Epameinondas",
    "notes": "Epameinondas, about 50 seconds. Teleportation applies the rotation with a random sign. A wrong sign is fixed by teleporting twice the angle, and so on until it lands. Each level uses our fitted error and success rates and the paper’s teleportation CNOT error; one extra cycle per teleport is our assumption. This is a cost model, not a full circuit simulation.",
    "text": "<p>One teleportation step · Ismail et al., Fig. 9</p><p>Transversal CNOT onto the data, measure in Z, X fix if m = 1. Result: Rz(+θ) or Rz(−θ), each with probability ½.</p><p>CNOT error from the paper: 10⁻⁷ bicycle, 4 × 10⁻⁶ surface.</p><p>LEVEL 0</p><p>Rz(θ)</p><p>Done with probability ½</p><p>LEVEL 1</p><p>Rz(2θ)</p><p>Reached with probability ½</p><p>LEVEL 2</p><p>Rz(4θ)</p><p>Reached with probability ¼</p><p>FOLD</p><p>Stop at π or π/2</p><p>A free Z (bicycle) or an S gate (surface). Expected depth: 2 levels.</p>",
    "tables": [],
    "image": "figure-13-5.png"
  },
  {
    "title": "Bicycle rotations need fewer cycles and fail less",
    "speaker": "Epameinondas",
    "notes": "Epameinondas, about 55 seconds. At the Trotter angle 0.01 rad, a bicycle rotation has lower error and needs 13 cycles instead of 24, with a 40 times lower error floor. But at 2 ms per cycle against 1 ms, the gate takes about the same wall-clock time. Hand back to Harman for the results.",
    "text": "<div class=\"table-scroll\"><table><tr><th>One Rz(θ)</th><th>Surface</th><th>Bicycle</th></tr><tr><td>Error, θ = 0.01</td><td>4.2×10⁻⁵</td><td>2.9×10⁻⁵</td></tr><tr><td>Cycles, θ = 0.01</td><td>24</td><td>13</td></tr><tr><td>Error floor, θ → 0</td><td>8×10⁻⁶</td><td>2×10⁻⁷</td></tr><tr><td>Wall-clock (1 ms / 2 ms)</td><td>24.0 ms</td><td>26.4 ms</td></tr></table></div><p>THE CATCH</p><p>1.8× fewer cycles and a 40× lower floor, but the slower bicycle cycle makes one gate take about the same time.</p><p>Paper floors: about 10⁻⁵ surface, 10⁻⁷ bicycle.</p>",
    "tables": [
      [
        [
          "One Rz(θ)",
          "Surface",
          "Bicycle"
        ],
        [
          "Error, θ = 0.01",
          "4.2×10⁻⁵",
          "2.9×10⁻⁵"
        ],
        [
          "Cycles, θ = 0.01",
          "24",
          "13"
        ],
        [
          "Error floor, θ → 0",
          "8×10⁻⁶",
          "2×10⁻⁷"
        ],
        [
          "Wall-clock (1 ms / 2 ms)",
          "24.0 ms",
          "26.4 ms"
        ]
      ]
    ],
    "image": "figure-14-5.png"
  },
  {
    "title": "Does the bicycle chain improve STAR?",
    "speaker": "Harman",
    "notes": "Harman, about 75 seconds. Putting every part together. On space, the bicycle chain wins clearly: 11.5 times fewer atoms. On memory, at 0.18% physical noise the bicycle block's error per logical qubit is about 2.5 times lower than a distance-7 surface patch while using about 7 times fewer qubits per logical; at 0.32% they are tied. On magic states, both codes make equally good states, but the bicycle chain makes about twice as many per cycle and needs about half the cycles per rotation. The one place it does not win is wall-clock time: its 2 ms cycle cancels the cycle savings, so one rotation takes about the same time.",
    "text": "<div class=\"table-scroll\"><table><tr><th>At p = 10⁻³ unless noted</th><th>Surface d = 9</th><th>Bicycle chain</th><th>Verdict</th></tr><tr><td>Atoms for 64 logical qubits</td><td>10,304</td><td>896</td><td>Bicycle, 11.5× fewer</td></tr><tr><td>Memory error per logical per round, p = 0.18% (X / Z)</td><td>1.8 / 1.6 ×10⁻⁵ (d = 7)</td><td>7.7 / 5.4 ×10⁻⁶</td><td>Bicycle, about 2.5× lower</td></tr><tr><td>Magic-state error coefficient C(3)</td><td>0.89</td><td>0.67</td><td>Similar quality</td></tr><tr><td>Accepted magic states per cycle</td><td>0.062</td><td>0.120</td><td>Bicycle, about 2×</td></tr><tr><td>One Rz(0.01) gate: error · cycles</td><td>4.2×10⁻⁵ · 24</td><td>2.9×10⁻⁵ · 13</td><td>Bicycle, fewer cycles</td></tr><tr><td>Same gate in wall-clock time</td><td>24.0 ms</td><td>26.4 ms</td><td>About equal</td></tr></table></div><p>Memory row: bicycle [[42,6,6]] with Tesseract, 20 failures per point; at p = 0.32% the two codes are tied within error bars.</p>",
    "tables": [
      [
        [
          "At p = 10⁻³ unless noted",
          "Surface d = 9",
          "Bicycle chain",
          "Verdict"
        ],
        [
          "Atoms for 64 logical qubits",
          "10,304",
          "896",
          "Bicycle, 11.5× fewer"
        ],
        [
          "Memory error per logical per round, p = 0.18% (X / Z)",
          "1.8 / 1.6 ×10⁻⁵ (d = 7)",
          "7.7 / 5.4 ×10⁻⁶",
          "Bicycle, about 2.5× lower"
        ],
        [
          "Magic-state error coefficient C(3)",
          "0.89",
          "0.67",
          "Similar quality"
        ],
        [
          "Accepted magic states per cycle",
          "0.062",
          "0.120",
          "Bicycle, about 2×"
        ],
        [
          "One Rz(0.01) gate: error · cycles",
          "4.2×10⁻⁵ · 24",
          "2.9×10⁻⁵ · 13",
          "Bicycle, fewer cycles"
        ],
        [
          "Same gate in wall-clock time",
          "24.0 ms",
          "26.4 ms",
          "About equal"
        ]
      ]
    ],
    "image": null
  },
  {
    "title": "Thank you",
    "speaker": "Harman",
    "notes": "Thank the audience and invite questions. The paper describes the architecture. The team reports give the assumptions, measurement counts and fits behind our comparison.",
    "text": "<div class=\"bibliography\"><section><h2>Primary paper</h2><p>Refaat Ismail et al. (2026)</p><p><cite><a href=\"https://arxiv.org/html/2606.25011v1\" target=\"_blank\" rel=\"noopener\">Fast and Parallel High-Rate STAR Architecture for Megaquop Quantum Simulation</a></cite></p><p>arXiv:2606.25011v1</p></section><section><h2>Team results</h2><ul><li><a href=\"https://github.com/elijiang125/QEC_Comparison_STAR/blob/4920c7e1a8aca953cffbf1fb2e2edda727380e88/docs/udaya/RESULTS.md\" target=\"_blank\" rel=\"noopener\">Hardware assumptions and atom counts</a></li><li><a href=\"https://github.com/elijiang125/QEC_Comparison_STAR/blob/4920c7e1a8aca953cffbf1fb2e2edda727380e88/docs/udaya/presentation/memory/README.md\" target=\"_blank\" rel=\"noopener\">Final bicycle memory sweep</a></li><li><a href=\"https://github.com/elijiang125/QEC_Comparison_STAR/blob/4920c7e1a8aca953cffbf1fb2e2edda727380e88/docs/magic_states/figures/decoder_comparison.md\" target=\"_blank\" rel=\"noopener\">Magic-state fidelity and decoder fits</a></li><li><a href=\"https://github.com/elijiang125/QEC_Comparison_STAR/blob/4920c7e1a8aca953cffbf1fb2e2edda727380e88/docs/magic_states/figures/rus_summary.md\" target=\"_blank\" rel=\"noopener\">Rotation errors and retry costs</a></li></ul></section></div>",
    "tables": [],
    "image": null
  }
];
