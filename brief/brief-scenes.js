function sourceTable(i,t=0,note=""){
  const [head,...body]=sourceSlides[i-1].tables[t];
  return dataTable(head,body,note);
}
function originalFigure(i,alt){return plot("assets/"+sourceSlides[i-1].image,alt);}
function compareDrawing(){
  const sets=[["X memory",7.70,17.80],["Z memory",5.39,15.59]];
  let content=label(30,43,"p = 0.18% · ERRORS PER MILLION LOGICAL-ROUNDS");
  for(const [i,[basis,bike,surface]] of sets.entries()){
    const y=104+i*113;
    content+=label(30,y-17,basis)+label(30,y+16,"BICYCLE","small")+label(30,y+47,"SURFACE","small");
    for(const [j,value] of [bike,surface].entries()){
      const w=18*value;
      content+=`<rect class="grow-bar ${j?"rest":"bar"}" x="120" y="${y+j*32}" width="${w}" height="19"/>`+label(128+w,y+15+j*32,value.toFixed(2));
    }
  }
  return svg("Bicycle and distance-seven surface point estimates for X and Z memory",content);
}
function cycleComparison(){
  return pair(metric("Surface · 1 ms round","24.0 ms",clockFace(false)+"24 cycles × 1 ms"),
              metric("Bicycle · 2 ms round","26.4 ms",clockFace(true)+"13.2 cycles × 2 ms"));
}
const scenes={
 opening:[["Research question",()=>spread(plateGraphic(stack,"Angles → protected operations → neutral atoms"),
   graphNote("Space-Time efficient Analog Rotation","<h2>Prepare an angle. Check it. Teleport it.</h2><p>STAR uses a spare encoded state to supply each small rotation.</p><p>Harman · Udaya · Adrian · Epameinondas · Elizabeth</p>"))]],
 compile:[["Ising circuit",()=>spread(plateGraphic(circuitStrip,"One bond interaction reduced to a Z rotation"),graphNote("64 sites · 128 bonds",equation("hamiltonian")+equation("rotations")+"<p>The first and last field layers are half steps. The characteristic angle is about 0.01 rad.</p>"))],
   ["STAR operations",()=>process([step("Cliffords","Use protected gates","The architecture schedules Clifford operations such as H and CNOT across encoded blocks."),step("Small rotations","Encode the angle","Conventional synthesis approximates each requested rotation with discrete gates."),step("STAR","Prepare and inject","Check a rotation state before it touches the data. For M = 3 its modeled infidelity scales as p|θ|⁴ᐟ³.")])]],
 rows:[["Logical shifts",()=>spread(plateGraphic(rows,"Disjoint logical rows shift together"),graphNote("Same preparation recipe","<h2>Seven sites or nine?</h2><p>TMR acts on a length-seven bicycle Z string or a length-nine surface string. Even-weight bicycle X checks help reduce preparation from three cycles to two.</p>"))],
   ["Code parameters",()=>sourceTable(3)]],
 allocation:[["Fill a register",()=>instrument("allocation",[1,9,32,64],64)+'<div class="eq-pair">'+equation("alloc_s")+equation("alloc_b")+"</div>"],
   ["Time per round",()=>instrument("spacetime",[1,2,11.5,15],2)+'<p class="fig-note">64 logicals · 11.5× footprint advantage · equal atom-time at 11.5× cycle duration</p>']],
 faults:[["Fault census",()=>spread(plateGraphic(faults,"Filled segments show the two-qubit contribution"),graphNote("Expected physical faults",equation("faults_s")+equation("faults_b")+"<p>Two-qubit gates account for 56% of surface exposure and 80% of bicycle exposure.</p>"))],
   ["Hardware scenarios",()=>sourceTable(5,0,"Each code is normalized to its own baseline. All bicycle atoms participate during the scheduled gate layers.")],
   ["Noise channels",()=>process([step("Single qubit","Prepare or idle","X, Y or Z occurs with probability p/3 each. Idle noise is charged during entangling layers."),step("CNOT","Two-qubit noise","Each of the 15 nonidentity Pauli pairs has probability p/15."),step("Readout","Flip a bit","The measurement bit flips with probability p. This baseline excludes atom loss and transport faults.")])]],
 syndrome:[["Memory sweeps",()=>spread(originalFigure(6,"X and Z memory sweeps with nominal Wilson intervals for surface distances 3–9 and the six-logical bicycle block"),graphNote("Cross-check · surface d = 7",equation("memory")+"<p>At p = 0.001 two independent Z runs gave <mark>1.37 and 1.32</mark> errors per million logical-rounds.</p>"))],
   ["Decode a shot",()=>spread(plateGraphic(syndrome,"Detection events accumulate across syndrome rounds"),graphNote("Normalize the block rate",equation("memory")+"<p>F failed shots out of S. Divide by k logicals and R = 3d rounds. PyMatching decodes surface, Tesseract decodes bicycle.</p>"))]],
 memoryResult:[["Logical error",()=>spread(plateGraphic(compareDrawing,"Rates per logical qubit per round, scaled by one million"),graphNote("Bicycle [[42,6,6]]",table(["At 0.32%","Bicycle","Surface d = 7"],[["X memory","158","176"],["Z memory","163","154"]])+"<p>Tesseract beam 5 · 18 rounds · 20-failure stopping target. Reliability for the <u>eight-logical STAR block</u> remains open.</p>"))],
  ["Atom comparison",()=>spread(originalFigure(7,"Error versus physical atoms per logical at 0.18% noise, including surface d = 9"),graphNote("At 0.18% noise","<h2>14 vs 97 atoms</h2><p>Bicycle’s X and Z estimates fall between surface d = 7 and d = 9. The d = 9 patch has the lowest estimate and uses 161 atoms per logical.</p>"))]],
 state:[["Encoded angle",()=>'<div class="state-poster"><div><span class="tag">Logical rotation state</span>'+equation("magic")+'<p>The angle is the relative phase between logical basis states.</p></div>'+phaseDrawing()+'</div>'],
   ["Group rotations",()=>spread(plateGraphic(tmr,"Compute parity → rotate by θ★ → uncompute"),graphNote("θ = π/16 · M = 3",equation("physical")+equation("physical_result")+"<p>M = 1 has a flat small-angle error. M = 3 gives ε ∝ p|θ|⁴ᐟ³ with lower acceptance.</p>"))]],
 projection:[["Check outcomes",()=>process([step("Identity branch","No groups flip","Zero syndrome. Keep the identity component."),step("Logical Z branch","All groups flip","Zero syndrome. Keep the logical-Z component. Together these branches give the rotation."),step("Partial string","Some groups flip","A fired check rejects the attempt. Prepare a new state.")])+ '<div class="formula"><math display="block"><msub><mi>p</mi><mtext>succ</mtext></msub><mo>=</mo><msub><mi>p</mi><mtext>init</mtext></msub><mo>·</mo><msub><mi>p</mi><mtext>TMR</mtext></msub><mo>(</mo><mi>θ</mi><mo>,</mo><mi>M</mi><mo>)</mo></math></div>'],
   ["Preparation circuit",()=>spread(originalFigure(9,"Initialization, syndrome extraction, TMR rotation and postselection circuit"),graphNote("Postselected rounds","<h2>One bicycle, two surface</h2><p>The surface logical string ends on a weight-one check column. Its preparation uses a second postselected round.</p>"))]],
 acceptance:[["Single-row yield",()=>'<div class="acceptance"><div class="bar-key"><span>Blue · accepted</span><span>Pale blue · initialized</span></div>'+acceptanceColumn("Bicycle",42.57,24.1,2,"0.120")+acceptanceColumn("Surface",32.64,18.5,3,"0.062")+'</div><p class="fig-note">Per 1,000 atoms per cycle · bicycle 1.07 · surface 0.38</p>'],
   ["Parallel rows",()=>instrument("yield",[1,2,4,8],2)+'<div class="eq-pair">'+equation("accept")+equation("yield")+"</div>"]],
 estimator:[["Verify a state",()=>spread(plateGraphic(estimator,"Joint X and Z readout of both blocks"),graphNote("Cancellation branch",equation("fidelity")+"<p>Keep Z<sub>L</sub> = +1. Count X<sub>L</sub> = −1 among surviving shots. The two readouts share information about Y faults.</p>"))],
   ["Reproduction",()=>spread(sourceTable(11),graphNote("Matched decoder shots","<h2>0.81 → 0.67</h2><p>Switching from BP+OSD to joint MLE brought bicycle C(3) close to the paper’s 0.68. Initialization stayed within 1.5% across ℓ = 3–6.</p>"))]],
 fits:[["Infidelity vs angle",()=>spread(originalFigure(12,"Resource-state infidelity against angle at p = 0.001; dashed lines are published fits"),graphNote("Small-angle fit",equation("c3")+table(["C(3)","Team","Paper"],[["Bicycle","0.67","0.68"],["Surface","0.89","0.79"]])+"<p>The surface point estimate is 13% higher across tested decoders. Its cause remains open.</p>"))]],
 ladder:[["Injection circuit",()=>signWalk()],["Retry probabilities",()=>process([step("First state","θ","Success probability ½. Otherwise request 2θ."),step("Second state","2θ","Reached with probability ½. Two wrong signs leave −3θ."),step("Third state","4θ","Reached with probability ¼. A positive result gives the intended net θ.")])+ '<p class="fig-note">Mean depth 2 · fold at π for bicycle or π/2 for surface · assumed CNOT errors 10⁻⁷ and 4 × 10⁻⁶</p>']],
 gatecost:[["Serial time",cycleComparison],["Error and cycles",()=>spread(originalFigure(14,"Repeat-until-success error and syndrome-cycle sweeps against rotation angle"),graphNote("One logical rotation",table(["Modeled cost","Surface","Bicycle"],[["Error at 0.01 rad","4.2 × 10⁻⁵","2.9 × 10⁻⁵"],["Small-angle floor","8 × 10⁻⁶","2 × 10⁻⁷"]])+"<p>The bicycle model has a 40× lower floor. The paper reports floors of order 10⁻⁵ and 10⁻⁷.</p>"))]],
 conclusions:[["Evidence",()=>dataTable(["Metric","Surface","Bicycle"],[["64-logical register","10,304 atoms","896 atoms"],["Memory · X / Z, p = 0.18%","17.8 / 15.6","7.7 / 5.4"],["State coefficient C(3)","0.89","0.67"],["Accepted states / cycle","0.062","0.120"],["Rotation error · cycles","4.2 × 10⁻⁵ · 24","2.9 × 10⁻⁵ · 13.2"],["Serial rotation time","24.0 ms","26.4 ms"]],"Memory per million logical-rounds · surface d = 7 vs bicycle [[42,6,6]] · other rows use the main STAR blocks")]],
 verdict:[["Outcome",()=>pair(metric("64-logical memory","11.5×","Footprint saving at the selected codes. The assumed cycle times give a 5.75× saving in atom-time per round."),metric("Still open","Matched reliability","The sweep used [[42,6,6]]. Transport costs, full gate simulations and the surface fidelity offset remain open."))]]
};
