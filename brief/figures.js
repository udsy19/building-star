// Original explanatory drawings. Geometry is in a common 600 × 360 figure space.
const line = (x,y,u,v,cls="") => `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" class="${cls}"/>`;
const dot = (x,y,r=4,cls="node") => `<circle cx="${x}" cy="${y}" r="${r}" class="${cls}"/>`;
const label = (x,y,text,cls="",anchor="start") => `<text x="${x}" y="${y}" class="${cls}" text-anchor="${anchor}">${text}</text>`;
const path = (d,cls="") => `<path d="${d}" class="${cls}"/>`;
const range = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join("");
const group = (cls,content) => `<g class="${cls}">${content}</g>`;
const svg = (name,content) => `<svg viewBox="0 0 600 360" class="diagram" role="img" aria-label="${name}">${content}</svg>`;

function plane(x,y,cols,rows,step,atoms=false) {
  const point=(a,b)=>[x+(a-b)*step,y+(a+b)*step*.43];
  let g = `<polygon class="plate" points="${[[0,0],[cols,0],[cols,rows],[0,rows]].map(([a,b])=>point(a,b).join(",")).join(" ")}"/>`;
  for(let i=0;i<=cols;i++) g+=line(...point(i,0),...point(i,rows),"fine");
  for(let j=0;j<=rows;j++) g+=line(...point(0,j),...point(cols,j),"fine");
  if(atoms) for(let i=0;i<=cols;i++) for(let j=0;j<=rows;j++) g+=dot(...point(i,j),2.65,"atom");
  return g;
}
function stack() {
  const leaders=path("M348 81 H403 L426 57 H467 M344 164 H416 L434 139 H467 M345 245 H410 L431 226 H467","guide");
  return svg("Exploded layers of the STAR architecture",group("guides",range(3,i=>line(117+i*94,65+i%2*36,117+i*94,270+i%2*36,"dotted")))+
    group("assemble layer-bottom",plane(220,189,5,5,22,true))+
    group("assemble layer-middle",plane(220,106,5,5,22)+range(5,i=>dot(220+(i-2)*22,139+i*9.5,4,"solid")))+
    group("assemble layer-top",plane(220,24,5,5,22)+path("M174 62 l59 25 65 -28","signal"))+
    group("ink-in",leaders+label(473,62,"ROTATIONS")+label(473,144,"CODE BLOCK")+label(473,231,"ATOM ARRAY"))+
    label(65,330,"CONCEPTUAL CROSS-SECTION","small"));
}
function lattice() {
  let g=plane(270,35,7,7,25,true);
  g+=path("M195 110 l100 43 100 -43","signal")+dot(270,143,6,"solid");
  return svg("Eight by eight spin lattice",g+path("M270 143 L376 206 H450 M347 89 H416 L435 72 H455","guide")+label(458,76,"SITE · X")+label(455,211,"BOND · ZZ"));
}
function rows() {
  let g="";
  for(const [i,x] of [43,329].entries()) {
    g+=label(x,64,i?"RIGHT HALF":"LEFT HALF");
    for(let r=0;r<4;r++) {
      const y=110+r*43, active=r===1;
      g+=line(x,y,x+180,y,active?"strong":"fine");
      for(let c=0;c<7;c++) g+=dot(x+30*c,y,5,active?"solid":"node");
    }
    g+=group("row-shift",line(x,153,x+180,153,"strong")+range(7,c=>dot(x+30*c,153,5,"solid")));
    g+=path(`M${x+196} 110 q20 0 20 21 v85 q0 20 -18 20`,"signal");
  }
  return svg("Disjoint logical rows and cyclic shift",g+label(47,299,"7 ATOMS / ROW")+label(330,299,"4 ROWS / HALF"));
}
function table(headers,rows,foot="") {
  return `<div class="tabular"><table><thead><tr>${headers.map(v=>"<th scope='col'>"+v+"</th>").join("")}</tr></thead><tbody>${rows.map((row,i)=>`<tr style="--i:${i}"><th scope="row">${row[0]}</th>${row.slice(1).map(v=>"<td>"+v+"</td>").join("")}</tr>`).join("")}</tbody></table>${foot?`<p class="fig-note">${foot}</p>`:""}</div>`;
}
function faults() {
  let g=label(38,53,"PER LOGICAL QUBIT · p = 0.001");
  for(const [i,[name,two,other,tot]] of [["SURFACE",.288,.228,"0.516"],["BICYCLE",.056,.014,"0.070"]].entries()){
    const y=115+i*92;
    g+=label(38,y-14,name)+`<rect x="38" y="${y}" width="${two*830}" height="23" class="bar"/><rect x="${38+two*830}" y="${y}" width="${other*830}" height="23" class="rest"/>`+label(50+(two+other)*830,y+19,tot);
  }
  return svg("Two-qubit gate faults and other faults",g+dot(45,299,5,"solid")+label(59,303,"TWO-QUBIT")+dot(236,299,5)+label(250,303,"PREP, READOUT, IDLE"));
}
function syndrome() {
  let g=label(44,48,"ROUND")+label(511,48,"DECODE");
  for(let i=0;i<6;i++){
    const y=83+i*32;g+=line(48,y,457,y,"fine");
    for(let j=0;j<9;j++)g+=dot(62+j*48,y,2.6,"atom");
  }
  g+=path("M62 83 H158 V147 H254 V179 H350 L398 211 H450","signal");
  g+=dot(158,147,7,"event first-event")+dot(350,179,7,"event second-event")+group("scanhead",line(62,63,62,263,"scanline"))+path("M459 164 H506 m-9 -7 9 7 -9 7","guide");
  g+=label(505,191,"X / Z")+label(46,303,"TIME →")+label(235,303,"●  DETECTOR EVENT");
  return svg("Repeated syndrome measurements with a traveling signal",g);
}
function tmr() {
  let g=label(39,64,"LOGICAL Z SUPPORT")+line(59,148,530,148,"fine");
  for(let i=0;i<7;i++)g+=dot(71+70*i,148,12,"node")+label(71+70*i,153,String(i+1),"small","middle");
  for(const [i,[start,end]] of [[51,230],[261,370],[401,510]].entries()){
    g+=path(`M${start} 189 v14 H${end} v-14`,"guide")+label((start+end)/2,238,"θ★","equation","middle");
  }
  return svg("Three physical Pauli rotations on a partitioned Z row",g+label(38,300,"PREPARE  →  ROTATE  →  CHECK  →  KEEP / RETRY"));
}
function estimator() {
  let g=label(26,112,"A")+label(26,217,"B")+line(60,107,545,107)+line(60,212,545,212);
  for (const [y,t] of [[107,"NOISY +θ"],[212,"IDEAL −θ"]])
    g+=`<rect x="81" y="${y-23}" width="139" height="46" class="plate"/>`+label(151,y+5,t,"","middle");
  g+=dot(313,107,6,"solid")+line(313,107,313,212)+dot(313,212,14)+line(313,198,313,226)+line(299,212,327,212);
  for(const [y,t] of [[107,"X"],[212,"Z"]])g+=`<rect x="438" y="${y-20}" width="59" height="40" class="plate"/>`+label(468,y+5,t,"","middle");
  return svg("Noisy and ideal blocks in a transversal CNOT fidelity estimator",g+label(45,288,"KEEP Zₗ = +1")+label(307,288,"COUNT Xₗ = −1"));
}
function injectionCircuit(){
  const resourceY=106, dataY=210, cx=245;
  return svg("Resource controls CNOT; data is measured in Z; X frame correction and rotated output are on the resource wire",
    label(26,64,"RESOURCE · CONTROL")+label(26,174,"DATA · TARGET")+
    label(25,resourceY+9,"|m<tspan dy='6' font-size='70%'>θ</tspan><tspan dy='-6'>⟩</tspan>","equation")+label(25,dataY+9,"|ψ⟩","equation")+
    line(95,resourceY,545,resourceY)+line(95,dataY,345,dataY)+line(cx,resourceY,cx,dataY)+
    dot(cx,resourceY,7,"solid")+dot(cx,dataY,15,"plate")+line(cx-15,dataY,cx+15,dataY)+line(cx,dataY-15,cx,dataY+15)+
    `<rect x="341" y="187" width="69" height="46" class="plate"/>`+label(375,220,"M<tspan dy='5' font-size='70%'>Z</tspan>","equation","middle")+
    path("M410 207 H465 V131 M410 213 H471 V131","guide")+label(421,198,"m")+
    `<rect x="438" y="83" width="63" height="46" class="plate"/>`+label(469,114,"Xᵐ","equation","middle")+
    path("M535 99 l10 7 -10 7","strong")+label(538,76,"OUT","","middle")+
    label(188,294,"m = 0 → +θ","","middle")+label(402,294,"m = 1 → −θ","","middle"));
}
function signWalk(stage=0){
  const results=[
    ["Request a +θ rotation.","If the first sign is wrong, request +2θ."],
    ["First outcome: −θ.","The residual correction is +2θ."],
    ["Second outcome: −2θ.","The net angle is now −3θ. Request +4θ."],
    ["Third outcome: +4θ.","The net angle is −3θ + 4θ = θ. Stop."]
  ];
  return `<div data-object class="sign-walk" data-stage="${stage}">
    ${spread(plateGraphic(injectionCircuit,"Figure 9 · rotated output on the resource block"),
    graphNote("Repeat-until-success",`<div class="retry-angles">θ → 2θ → 4θ</div><div aria-live="polite"><h2>${results[stage][0]}</h2><p>${results[stage][1]}</p></div>
      <div class="switches"><button data-sign="next" ${stage===3?"disabled":""}>Next injection</button><button data-sign="reset">Restart</button></div>`))}</div>`;
}
function anatomy() {
  const frame = (y, cls="") => path(`M97 ${y+60} l130 -60 130 60 -130 60 Z`,cls);
  const upper = frame(18,"plate")+frame(24,"fine")+
      range(5,i=>line(150+i*18,75-i*8,194+i*18,95-i*8,"fine"));
  const mid = frame(107,"ghost")+path("M227 167 l-73 -34 m73 34 73 -34 m-73 34 73 34 m-73 -34 -73 34","signal")+dot(227,167,9,"solid");
  const base = frame(197,"plate")+frame(204,"fine")+
      [[151,256],[227,221],[303,256],[227,291]].map(([x,y])=>dot(x,y,9,"atom")).join("");
  return svg("A cutaway reveals a check ancilla and four data atoms",
    group("reveal-base",base)+group("reveal-middle",mid)+group("reveal-lid",upper)+
    group("reveal-label",line(97,79,97,255,"dotted")+line(357,79,357,255,"dotted")+
      path("M305 54 H373 L393 34 H435 M240 167 H420 M303 256 H420","guide")+
      label(438,39,"READOUT")+label(426,172,"CHECK ANCILLA")+label(426,261,"DATA ATOMS")));
};

function circuitStrip() {
  const gate=(x,y,t)=>`<rect x="${x-41}" y="${y-21}" width="82" height="42" class="plate"/>`+label(x,y+6,t,"","middle");
  const cnot=x=>dot(x,95,6,"solid")+line(x,95,x,203)+dot(x,203,13)+line(x,190,x,216)+line(x-13,203,x+13,203);
  return svg("A ZZ rotation decomposed into a CNOT, a target rotation and a second CNOT",
    line(68,95,550,95)+line(68,203,550,203)+label(14,100,"i")+label(14,208,"j")+
    group("operation op1",cnot(146))+group("operation op2",gate(303,203,"Rz(θ)"))+group("operation op3",cnot(464))+
    label(146,278,"MAP PARITY","","middle")+label(303,278,"ROTATE","","middle")+label(464,278,"UNCOMPUTE","","middle"));
}
function plateGraphic(draw,caption) {
  return `<figure class="illustration" data-object>${draw()}<figcaption>${caption}</figcaption></figure>`;
}
function plot(file,alt) {
  return `<figure class="plot-wrap" data-object><img class="plot" src="${file}" alt="${alt}"></figure>`;
}
function equation(name) {return `<div class="formula">${formulas[name]}</div>`;}
function metric(tag,value,detail) {
  return `<div class="metric"><span class="tag">${tag}</span><strong>${value}</strong><div class="detail">${detail}</div></div>`;
}
function pair(a,b){return `<div class="comparison" data-object>${a}${b}</div>`;}
function step(name,title,detail) {
  return `<div class="step"><span class="tag">${name}</span><h2>${title}</h2><p>${detail}</p></div>`;
}
function column(kicker,inside){return `<div class="working"><span class="tag">${kicker}</span>${inside}</div>`;}
function process(items){return `<div class="process-line" data-object>${items.join("")}</div>`;}
function spread(a,b){return `<div class="visual-spread">${a}${b}</div>`;}
function mathwork(items){return `<div class="mathwork" data-object>${items.join("")}</div>`;}
function graphNote(head,body){return `<aside class="reading"><span class="tag">${head}</span>${body}</aside>`;}
function instrument(name,choices,defaultValue){
  const unit={allocation:"logical qubits",yield:"rotated rows",spacetime:"bicycle / surface cycle duration"}[name];
  return `<div class="instrument" data-instrument="${name}" data-object><div class="switches" role="group" aria-label="${unit}">${choices.map(n=>`<button type="button" data-value="${n}" aria-pressed="${n===defaultValue}">${n}${name==="spacetime"?"×":""}</button>`).join("")}<span class="tag">${unit}</span></div><div class="instrument-result" aria-live="polite">${instrumentResult(name,defaultValue)}</div></div>`;
}
function instrumentResult(name,n) {
  if(name==="spacetime"){
    const bicycle=896*n, ratio=10304/bicycle;
    const comparison=n===11.5?"Break-even":(ratio>1?ratio:1/ratio).toLocaleString("en-US",{maximumFractionDigits:2})+"× "+(ratio>1?"bicycle":"surface")+" advantage";
    return pair(metric("Surface · 1 ms","10,304","atom-ms = 10,304 atoms × 1 ms"),
      metric("Bicycle · "+n+" ms",bicycle.toLocaleString("en-US"),"atom-ms = 896 atoms × "+n+" ms"))+
      '<p class="cycle-outcome">'+comparison+'</p>';
  }
  if (name==="allocation"){
    const blocks=Math.ceil(n/8);
    const groupCount=(blocks,slots)=>`<div class="register-grid" aria-hidden="true">${range(blocks,b=>
      `<span style="--block:${b}" class="register-block slots-${slots}">${range(slots,i=>`<i class="${b*slots+i>=n?"spare":""}"></i>`)}</span>`)}</div>`;
    return pair(metric("Surface patches",String(161*n).replace(/\B(?=(\d{3})+(?!\d))/g,","),`${n} × 161 atoms`+groupCount(n,1)),metric("Bicycle blocks",(112*blocks).toLocaleString("en-US"),`${blocks} × 112 atoms · ${blocks*8-n} spare logical slots`+groupCount(blocks,8)));
  }
  const init=.4257,theta=Math.PI/16,M=3;
  const proj=(Math.sin(theta/2)**(2/M)+Math.cos(theta/2)**(2/M))**(-M);
  const accepted=init*proj**n;
  return pair(metric("Attempt acceptance",(100*accepted).toFixed(2)+"%",`0.4257 × ${proj.toFixed(5)}<sup>${n}</sup>`),metric("States per cycle",(n*accepted/2).toFixed(3),`${n} states per success · 2 cycles per attempt`));
}
function dataTable(headers, rows, foot="") {
  return '<div class="data-sheet">'+table(headers,rows,foot)+'</div>';
}
function refLink(key,labelText) {
  const [name,url]=references[key];
  return `<a href="${url}" target="_blank" rel="noopener">${labelText||name} ↗</a>`;
}
function partsBar(parts,description) {
  return `<div class="parts-bar" role="img" aria-label="${description}">${parts.map(([width,style])=>`<i style="width:${width}%" class="${style}"></i>`).join("")}</div>`;
}
function acceptanceColumn(name,initialized,accepted,cycles,yieldValue) {
  return `<div class="acceptance-row"><h2>${name}</h2><div class="accept-track" role="img" aria-label="${initialized}% initialize, ${accepted}% accepted">
    <i style="width:${initialized}%" class="init-track"></i><i style="width:${accepted}%" class="kept-track"></i></div>
    <div class="accept-amount"><strong>${accepted}%</strong> accepted</div>
    <p>${initialized}% initialize × 0.56535 projection · ${cycles} cycles per attempt · <mark>${yieldValue} states per cycle</mark></p></div>`;
}
function clockFace(slow) {
  const time=slow?2:1;
  return `<svg viewBox="0 0 120 120" class="round-clock" role="img" aria-label="One modeled round per ${time} milliseconds">
    <circle cx="60" cy="60" r="49" class="ring"/>${range(12,i=>`<path d="M60 14v7" transform="rotate(${i*30} 60 60)"/>`)}
    <g class="clock-hand ${slow?"slow":""}"><path d="M60 62L60 24"/><circle cx="60" cy="60" r="3"/></g></svg>`;
}
function phaseDrawing(){
  return svg("Relative phase on the logical equator",
    dot(297,176,100,"phase-ring")+line(165,176,430,176,"fine")+line(297,48,297,298,"fine")+
    path("M297 176 H397","guide")+group("phase-pointer",line(297,176,393,176,"strong")+dot(393,176,6,"solid"))+
    path("M356 176 A59 59 0 0 0 338 134","phase-arc")+label(361,147,"θ","equation")+
    label(409,201,"|+⟩")+label(295,39,"+Y","","middle"));
}
