// {"file": "final-parts.html", "title": "MTH 105 Final Revision by Part", "wk": "#1F63B5", "wkd": "#7FB2FF"}
/* Final revision, one plain PDF per part (?part=part1..part4): brief revision + formulas, exercises, model answers at the end. */
const Phi=z=>{const t=1/(1+0.2316419*Math.abs(z)),d=0.3989423*Math.exp(-z*z/2),p=d*t*(0.3193815+t*(-0.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-p:p;};
const TB=(head,rows)=>`<table class="ct"><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map((c,i)=>i===0?`<th>${c}</th>`:`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const FR=(n,d)=>`<span class="fr"><span>${n}</span><span>${d}</span></span>`;
const EQ=h=>`<div class="eq">${h}</div>`;
const CT=h=>h.replace(/[()]/g,c=>`<span class="kb">${c}</span>`).replace(/[+Σ]/g,c=>`<span class="ks">${c}</span>`);
const FM=h=>`<div class="eq fm">${CT(h)}</div>`;
const CAL=e=>`<div class="cal">Calculator: ${e}</div>`;
const SAY=h=>`<p class="say">${h}</p>`;
const ZR=(r,c)=>{const neg=r<0||Object.is(r,-0);return TB(['z',...[...Array(10)].map((_,k)=>'.0'+k)],[[`${neg?'−':''}${Math.abs(r).toFixed(1)}`,...[...Array(10)].map((_,k)=>{const v=Phi(Math.round((neg?r-k/100:r+k/100)*100)/100).toFixed(4);return k===c?`<b class="hit">${v}</b>`:v;})]]);};
const SCAT=(xs,ys,xr,yr,xs_,ys_,xl,yl)=>{const W=320,H=200,L=44,B=32,X=x=>L+(x-xr[0])/(xr[1]-xr[0])*(W-L-10),Y=y=>H-B-(y-yr[0])/(yr[1]-yr[0])*(H-B-10);
  let g=`<line x1="${L}" y1="${H-B}" x2="${W-6}" y2="${H-B}" stroke="#111"/><line x1="${L}" y1="${H-B}" x2="${L}" y2="6" stroke="#111"/>`;
  xs_.forEach(x=>g+=`<text x="${X(x)}" y="${H-B+14}" font-size="10" text-anchor="middle">${x}</text>`);ys_.forEach(y=>g+=`<text x="${L-5}" y="${Y(y)+3}" font-size="10" text-anchor="end">${y}</text>`);
  g+=xs.map((x,i)=>`<circle cx="${X(x)}" cy="${Y(ys[i])}" r="4.5" fill="#1F63B5"/>`).join('');
  g+=`<text x="${(W+L)/2}" y="${H-2}" font-size="11" text-anchor="middle">${xl}</text><text x="12" y="${(H-B)/2}" font-size="11" text-anchor="middle" transform="rotate(-90 12 ${(H-B)/2})">${yl}</text>`;
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Scatterplot">${g}</svg>`;};
const Q=(t,m,body,parts)=>`<div class="q"><div class="qh"><b>${t}</b><span>${m}</span></div>${body}<ol type="a">${parts.map(p=>`<li>${p}</li>`).join('')}</ol></div>`;
const A=(t,steps)=>`<div class="a"><div class="qh"><b>${t}</b><span>model answer</span></div>${steps.map(([l,h])=>`<div class="st"><div class="sl">${l}</div><div>${h}</div></div>`).join('')}</div>`;
const REV=items=>`<div class="rev">${items.map(([t,h])=>`<div class="rb"><div class="rt">${t}</div>${h}</div>`).join('')}</div>`;

const P={};
/* ---------- Part 1 ---------- */
P.part1={t:'Part 1 · Binomial and normal distributions',m:'CLO 2 · 8 marks',
rev:REV([
 ['Binomial: when?','<p>All 4 must be true: a fixed number of trials <b>n</b> · only 2 outcomes (success / failure) · the same probability <b>p</b> every trial · independent trials.</p>'],
 ['Binomial: formulas',FM(`P(X = x) = nCx · p<sup>x</sup> · q<sup>n − x</sup> &nbsp;&nbsp; q = 1 − p`)+FM(`Mean μ = n · p &nbsp;&nbsp; SD σ = √(n · p · q)`)+TB(['Question says','Do'],[['Exactly x','use the formula once'],['At least 1','1 − P(X = 0)'],['At most 1','P(X = 0) + P(X = 1)']])+'<p class="sm">nCx on the calculator: n, SHIFT, ÷ (nCr), x, =</p>'],
 ['Normal: formula',FM(`z = ${FR('x − μ','σ')}`)+TB(['Question says','Do'],[['Less than','table value'],['More than','1 − table value'],['Between','big − small']])],
 ['Reading the z-table','<p>Round z to 2 decimals. Row = first decimal, column = second decimal. The value = area to the LEFT of z.</p>']]),
ex:[Q('Exercise 1 · Help desk calls','4 marks','<p>30% of the calls to a help desk are complaints. 5 calls arrive.</p>',['Explain why this is a binomial situation.','Find P(exactly 2 complaints).','Find P(at most 1 complaint).','Find the mean and the SD of the number of complaints.']),
 Q('Exercise 2 · Phone battery','4 marks','<p>The battery life of a phone is normal with μ = 20 hours and σ = 2.5 hours.</p>',['Find P(the battery lasts less than 23 hours).','Find P(it lasts more than 17.5 hours).','Find P(it lasts between 18 and 23 hours).'])],
ans:[A('Exercise 1',[
 ['a)','n = 5 fixed · complaint or not · p = 0.3 for every call · calls independent → binomial.'],
 ['Data',EQ('n = 5 · p = 0.3 · q = 1 − 0.3 = 0.7')],
 ['b)',EQ('P(X = 2) = 5C2 · 0.3<sup>2</sup> · 0.7<sup>3</sup> = 10 × 0.09 × 0.343 = <b>0.3087</b>')+CAL('5 nCr 2 × 0.3² × 0.7^3 = 0.3087')],
 ['c)','At most 1 = 0 or 1.'+EQ('P(X = 0) = 0.7<sup>5</sup> = 0.1681')+EQ('P(X = 1) = 5C1 · 0.3<sup>1</sup> · 0.7<sup>4</sup> = 0.3602')+EQ('P(X ≤ 1) = 0.1681 + 0.3602 = <b>0.5282</b>')],
 ['d)',EQ('μ = 5 × 0.3 = <b>1.5</b> complaints')+EQ('σ = √(5 × 0.3 × 0.7) = √1.05 = <b>1.0247</b>')]]),
 A('Exercise 2',[
 ['a)',EQ(`z = ${FR('(23 − 20)','2.5')} = 1.20`)+ZR(1.2,0)+EQ('P(X &lt; 23) = <b>0.8849</b>')+CAL('(23 − 20) ÷ 2.5 = 1.2')],
 ['b)',EQ(`z = ${FR('(17.5 − 20)','2.5')} = −1.00`)+ZR(-1.0,0)+'More than → 1 − table.'+EQ('P(X &gt; 17.5) = 1 − 0.1587 = <b>0.8413</b>')],
 ['c)',EQ(`z = ${FR('(18 − 20)','2.5')} = −0.80 → 0.2119`)+'Between → big − small.'+EQ('P(18 &lt; X &lt; 23) = 0.8849 − 0.2119 = <b>0.6730</b>')],
 ['Watch out','Brackets first: (23 − 20) ÷ 2.5 = 1.2, not 23 − 20 ÷ 2.5.']])]};

/* ---------- Part 2 ---------- */
P.part2={t:'Part 2 · Confidence interval and sampling',m:'CLO 3 · 5 marks',
rev:REV([
 ['Confidence interval: formulas',FM(`SE = ${FR('σ','√n')} &nbsp;&nbsp; E = z* × SE`)+FM('x̄ − E &lt; μ &lt; x̄ + E')+TB(['Confidence','90%','95%','99%'],[['z*','1.645','1.96','2.576']])+'<p class="sm">Interpret: “We are 95% confident that the mean … of all … is between … and …”. Always about the mean μ, with units.</p>'],
 ['Sampling: theory (no calculation in the final)',TB(['Word','Meaning'],[['Parameter','describes the population (μ, σ); fixed'],['Statistic','from a sample (x̄, s); changes from sample to sample'],['μ<sub>x̄</sub> = μ','the sample means centre on the population mean'],['SE = σ ÷ √n','the spread of x̄; a larger n gives a smaller SE'],['CLT','n ≥ 30 → x̄ is approximately normal']])]]),
ex:[Q('Exercise 1 · Bus trips','3 marks','<p>49 bus trips take on average x̄ = 42 minutes. σ = 7 minutes.</p>',['Find the standard error and the margin of error for a 90% confidence interval.','Find the 90% confidence interval for the mean trip time.','Interpret it.']),
 Q('Exercise 2 · Sampling (theory)','2 marks','<p>Answer in one or two sentences each.</p>',['Define a parameter and a statistic. Give one example of each.','What is the sampling distribution of x̄?','What does the Central Limit Theorem say? When can we use it?','What happens to the spread of x̄ when the sample size increases? Why?','A university reports that the mean GPA of all its students is 3.1. A survey of 50 students finds a mean GPA of 2.9. Which number is the parameter and which is the statistic?'])],
ans:[A('Exercise 1',[
 ['Data','x̄ = 42 · σ = 7 · n = 49 · 90% → z* = 1.645'],
 ['a)',EQ(`SE = ${FR('7','√49')} = ${FR('7','7')} = <b>1</b>`)+EQ('E = 1.645 × 1 = <b>1.645</b>')+CAL('7 ÷ √(49) = 1')],
 ['b)',EQ('42 − 1.645 &lt; μ &lt; 42 + 1.645')+EQ('90% CI: <b>(40.355 , 43.645)</b> minutes')],
 ['c)',SAY('We are 90% confident that the mean time of all bus trips is between 40.355 and 43.645 minutes.')],
 ['Watch out','Not “90% of trips take …”: the interval is about the mean μ.']]),
 A('Exercise 2',[
 ['a)',SAY('A <b>parameter</b> describes the whole population and is fixed, e.g. μ or σ. A <b>statistic</b> is calculated from a sample and changes from sample to sample, e.g. x̄ or s.')],
 ['b)',SAY('The distribution of the values of x̄ from all possible samples of the same size n.')],
 ['c)',SAY('When n ≥ 30, x̄ is approximately normal whatever the shape of the population, with mean μ and standard error σ ÷ √n.')],
 ['d)',SAY('The spread gets smaller: SE = σ ÷ √n, so a larger n gives a smaller SE and the sample means are closer to μ.')],
 ['e)',SAY('3.1 describes all students: <b>parameter</b>. 2.9 comes from a sample of 50: <b>statistic</b>.')]])]};

/* ---------- Part 3 ---------- */
P.part3={t:'Part 3 · Chi-square test of independence',m:'CLO 4 · 7 marks',
rev:REV([
 ['The 5 steps','<ol class="five"><li>State H₀ (independent) and H₁ (dependent).</li><li>α, then df, then χ² critical (sometimes given in the question).</li><li>Expected counts; show observed and expected in one table.</li><li>χ² calculated, one bracket per cell.</li><li>Decision and conclusion in context.</li></ol>'],
 ['Formulas',FM('df = (rows − 1)(columns − 1)')+FM(`E = ${FR('row total × column total','grand total')}`)+FM(`χ² = Σ ${FR('(O − E)²','E')}`)+TB(['df','1','2','3','4'],[['χ² critical (α = 0.05)','3.841','5.991','7.815','9.488']])],
 ['Decision rule',TB(['If','Then'],[['χ² calculated &lt; critical','fail to reject H₀: we fail to prove the dependency'],['χ² calculated &gt; critical','reject H₀: the dependency is proven']])]]),
ex:[Q('Exercise 1 · Programme and study place','7 marks','<p>Is the programme related to the preferred study place? α = 0.05.</p>'+TB(['','Library','Home','Café'],[['Business','30','40','30'],['Engineering','50','30','20']]),['State H₀ and H₁.','Find df and the χ² critical value.','Find the expected counts and show O and E in one table.','Calculate χ².','Decide and conclude in context.']),
 Q('Exercise 2 · Brand and satisfaction','7 marks','<p>Is the phone brand related to customer satisfaction? α = 0.05.</p>'+TB(['','Satisfied','Not satisfied'],[['Brand A','44','16'],['Brand B','26','14']]),['State H₀ and H₁.','Find df and the χ² critical value.','Find the expected counts and show O and E in one table.','Calculate χ².','Decide and conclude in context.'])],
ans:[A('Exercise 1',[
 ['a)','H₀: programme and study place are independent.<br>H₁: programme and study place are dependent.'],
 ['b)',EQ('α = 0.05 · df = (2 − 1)(3 − 1) = 2 · χ² critical = <b>5.991</b>')],
 ['c)','Totals: rows 100, 100 · columns 80, 70, 50 · grand total 200.'+EQ(`Business, Library: ${FR('100 × 80','200')} = 40`)+TB(['O (E)','Library','Home','Café'],[['Business','30 (40)','40 (35)','30 (25)'],['Engineering','50 (40)','30 (35)','20 (25)']])],
 ['d)',EQ(`χ² = ${FR('(30 − 40)²','40')} + ${FR('(40 − 35)²','35')} + ${FR('(30 − 25)²','25')} + ${FR('(50 − 40)²','40')} + ${FR('(30 − 35)²','35')} + ${FR('(20 − 25)²','25')}`)+EQ('χ² = 2.5 + 0.714 + 1 + 2.5 + 0.714 + 1 = <b>8.429</b>')],
 ['e)','8.429 &gt; 5.991 → reject H₀.'+SAY('The dependency is proven: at the 5% significance level (95% confidence), programme and study place are related.')]]),
 A('Exercise 2',[
 ['a)','H₀: brand and satisfaction are independent.<br>H₁: brand and satisfaction are dependent.'],
 ['b)',EQ('α = 0.05 · df = (2 − 1)(2 − 1) = 1 · χ² critical = <b>3.841</b>')],
 ['c)','Totals: rows 60, 40 · columns 70, 30 · grand total 100.'+TB(['O (E)','Satisfied','Not satisfied'],[['Brand A','44 (42)','16 (18)'],['Brand B','26 (28)','14 (12)']])],
 ['d)',EQ(`χ² = ${FR('(44 − 42)²','42')} + ${FR('(16 − 18)²','18')} + ${FR('(26 − 28)²','28')} + ${FR('(14 − 12)²','12')} = <b>0.794</b>`)],
 ['e)','0.794 &lt; 3.841 → fail to reject H₀.'+SAY('We fail to prove the dependency: at the 5% significance level (95% confidence), we cannot say that brand and satisfaction are related.')],
 ['Watch out','df = (rows − 1)(columns − 1), not n − 1.']])]};

/* ---------- Part 4 ---------- */
P.part4={t:'Part 4 · Correlation and regression',m:'CLO 5 · 10 marks',
rev:REV([
 ['In the final: data table, r, s<sub>x</sub> and s<sub>y</sub> given',TB(['Step','Marks'],[['Draw the scatterplot','2'],['x̄ and ȳ','1'],['Slope b','1.5'],['Intercept a','1.5'],['Regression line ŷ = a + bx','1'],['Predict','1.5'],['r² and interpret','1.5'],['Total','10']])],
 ['Draw a scatterplot','<p>x on the horizontal axis, y on the vertical axis · title both axes with names and units · even scales · one point per pair.</p>'],
 ['Formulas, in order',FM(`${'x̄'} = ${FR('Σx','n')} &nbsp;&nbsp; ȳ = ${FR('Σy','n')}`)+FM(`b = r × ${FR('s<sub>y</sub>','s<sub>x</sub>')}`)+FM('a = ȳ − b · x̄')+FM('ŷ = a + bx')+FM('r² = r × r')],
 ['Interpret r²','<p>“r² × 100 % of the variation in <i>y</i> is explained by the regression line (by <i>x</i>).”</p>'],
 ['Cautions','<p>Predict only inside the x-range (no extrapolation) · correlation is not causation · r measures linear trends only.</p>']]),
ex:[Q('Exercise 1 · Advertising and sales','10 marks','<p>A shop records its weekly advertising spend x (AED thousand) and its weekly sales y (AED thousand).</p>'+TB(['x','3','5','7','7','8'],[['y','35','37','39','41','48']])+'<p>Given: r = 0.85, s<sub>x</sub> = 2, s<sub>y</sub> = 5</p>',['Draw the scatterplot. <b>(2 marks)</b>', 'Find x̄ and ȳ. <b>(1 mark)</b>', 'Find the slope b. <b>(1.5 marks)</b>', 'Find the intercept a. <b>(1.5 marks)</b>', 'Write the regression line. <b>(1 mark)</b>','Predict the weekly sales for an advertising spend of AED 5,000. <b>(1.5 marks)</b>','Find r² and interpret it. <b>(1.5 marks)</b>'])],
ans:[A('Exercise 1',[
 ['a)',SCAT([3,5,7,7,8],[35,37,39,41,48],[2,9],[30,50],[2,3,4,5,6,7,8,9],[30,35,40,45,50],'Advertising (AED thousand)','Sales (AED thousand)')+'<p class="sm">Title both axes with names and units; one point per pair.</p>'],
 ['b)',EQ(`x̄ = ${FR('(3 + 5 + 7 + 7 + 8)','5')} = ${FR('30','5')} = <b>6</b>`)+EQ(`ȳ = ${FR('(35 + 37 + 39 + 41 + 48)','5')} = ${FR('200','5')} = <b>40</b>`)],
 ['c)',EQ(`b = r × ${FR('s<sub>y</sub>','s<sub>x</sub>')} = 0.85 × ${FR('5','2')} = <b>2.125</b>`)+CAL('0.85 × 5 ÷ 2 = 2.125')],
 ['d)',EQ('a = ȳ − b · x̄ = 40 − 2.125 × 6 = <b>27.25</b>')+CAL('40 − 2.125 × 6 = 27.25')],
 ['e)',EQ('<b>ŷ = 27.25 + 2.125x</b>')],
 ['f)',EQ('ŷ = 27.25 + 2.125(5) = <b>37.875</b> → AED 37,875')+CAL('27.25 + 2.125 × 5 = 37.875')],
 ['g)',EQ('r² = 0.85² = <b>0.7225</b>')+SAY('72.25% of the variation in weekly sales is explained by advertising spend.')]])]};

(function(){
  const css=`
body.fx{background:var(--bg)}
.fx-main{padding:22px 12px 40px;font-family:var(--f-display)}
.fx-page{max-width:900px;margin:0 auto 22px;background:var(--surface);border:1px solid var(--line);border-radius:8px;box-shadow:0 10px 40px rgba(0,0,0,.08);padding:28px 40px}
.fx-top{display:flex;justify-content:space-between;font-family:var(--f-mono);font-size:.74rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);border-bottom:2px solid var(--ink);padding-bottom:8px}
.fx-page h1{text-align:center;font-size:1.8rem;font-weight:800;margin:14px 0 2px}.fx-sub{text-align:center;color:var(--muted);margin:0 0 10px}
.fx-pick{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0}
.ph{display:flex;justify-content:space-between;align-items:baseline;border-bottom:3px solid #1F63B5;padding-bottom:6px;margin:14px 0 10px}.ph h2{margin:0;font-size:1.3rem}.ph span{font-family:var(--f-mono);font-size:.8rem;color:#1F63B5;font-weight:700}
.qh{display:flex;justify-content:space-between;background:color-mix(in srgb,#1F63B5 8%,var(--surface));border-left:5px solid #1F63B5;padding:5px 10px;border-radius:0 6px 6px 0;margin-top:8px}.qh span{font-family:var(--f-mono);font-size:.8rem}
.q{margin:0 0 14px}.q p{margin:6px 0}.q ol{margin:4px 0;padding-left:24px}
.rev{display:grid;gap:8px}.rb{border:1px solid #bbb;border-radius:6px;padding:8px 12px}.rt{font-weight:800;margin-bottom:4px}.rb p{margin:4px 0}
.five{margin:2px 0;padding-left:22px}
.ct{border-collapse:collapse;font-family:var(--f-mono);font-size:.85rem;margin:6px 0}.ct th,.ct td{border:1px solid #999;padding:3px 9px;text-align:center}.ct th{background:color-mix(in srgb,var(--ink) 6%,var(--surface))}
.ct .hit{text-decoration:underline;text-decoration-thickness:2px}
.eq{font-family:var(--f-mono);font-size:.98rem;display:flex;align-items:center;flex-wrap:wrap;gap:.3em;margin:4px 0}
.fr{display:inline-flex;flex-direction:column;text-align:center;vertical-align:middle;margin:0 .15em}.fr>span:first-child{border-bottom:1.5px solid currentColor;padding:0 .3em}.fr>span:last-child{padding:0 .3em}
.fm{background:#FFF7D6;border:1.5px solid #E0B400;border-radius:8px;padding:5px 12px;width:fit-content;max-width:100%;color:#1F3A93;font-weight:600}
.fm .fr>span:first-child{color:#15803d;border-color:#111}.fm .fr>span:last-child{color:#c62828}.fm .kb{color:#7c3aed;font-weight:800}.fm .ks{color:#ea580c;font-weight:800}
.part-h{break-before:page}.part-h.first{break-before:auto}
.cal{font-family:var(--f-mono);font-size:.8rem;color:var(--muted);margin:2px 0}
.say{margin:4px 0;font-style:italic}
.sm{font-size:.85rem;color:var(--muted)}
.a{margin:0 0 14px}.st{display:grid;grid-template-columns:70px minmax(0,1fr);gap:8px;border-bottom:1px dashed #ccc;padding:6px 0}.sl{font-weight:800}
.ans-h{break-before:page}
.ans-p{font-size:1.05rem;margin:14px 0 4px;border-bottom:1px solid #999}
@media print{
  :root,:root[data-theme]{--bg:#fff!important;--surface:#fff!important;--ink:#111!important;--muted:#444!important;--line:#bbb!important;color-scheme:light}
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
  @page{size:A4;margin:12mm}
  body{background:#fff!important;font-size:12px}
  .lbar,.support-note,.ca-btn,.ca-panel,.calm-start,.fx-pick{display:none!important}
  .fx-main{padding:0}.fx-page{box-shadow:none;border:0;padding:0;margin:0;max-width:none}
  .q,.st,.rb{break-inside:avoid}.qh,.ph{break-after:avoid}
}`;
  const st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
  document.body.classList.add('lesson','fx');
  const id=new URLSearchParams(location.search).get('part')||'part1', p=P[id]||P.part1, n=Object.keys(P).indexOf(id)+1||1;
  const bar=document.createElement('header'); bar.className='lbar';
  bar.innerHTML=`<div class="lbar-in"><a class="brand" href="final-revision.html"><b>MTH 105</b><span>← Final revision · ${id==='all'?'All parts':'Part '+n}</span></a><div class="lctl"><button type="button" class="pill" id="pr-top">Print / PDF</button><button type="button" class="pill" id="theme" title="Light or dark">◐</button></div></div>`;
  document.body.appendChild(bar);
  bar.querySelector('#theme').addEventListener('click',()=>GED102Theme.toggle());
  bar.querySelector('#pr-top').addEventListener('click',()=>window.print());
  const main=document.createElement('main'); main.className='fx-main';
  const all=id==='all';
  const top=t=>`<div class="fx-top"><span>MTH 105 · Introduction to Statistics</span><span>Fall 2026 · Nadia</span></div><h1>${t}</h1>`;
  const pick=`<div class="fx-pick">${Object.keys(P).map((k,i)=>`<a class="btn ${k===id?'':'ghost'}" href="?part=${k}">Part ${i+1}</a>`).join('')}<a class="btn ${all?'':'ghost'}" href="?part=all">All parts</a></div>`;
  if(all){
    main.innerHTML=`<section class="fx-page">${top('Final exam revision · All parts')}<p class="fx-sub">4 parts · 30 marks · revision and formulas · exercises · model answers at the end</p>${pick}
     ${TB(['Part','CLO','Marks','Topic'],Object.values(P).map((q,i)=>[String(i+1),q.m.split(' · ')[0],q.m.split(' · ')[1],q.t.split(' · ')[1]]))}
     ${Object.values(P).map((q,i)=>`<div class="ph part-h ${i===0?'first':''}"><h2>${q.t}</h2><span>${q.m}</span></div>${q.rev}<div class="ph"><h2>Exercises · Part ${i+1}</h2><span>solve on paper first</span></div>${q.ex.join('')}`).join('')}
     <div class="ph ans-h"><h2>Model answers</h2><span>check your working</span></div>
     ${Object.values(P).map((q,i)=>`<h3 class="ans-p">${q.t}</h3>${q.ans.join('')}`).join('')}</section>`;
  } else {
    main.innerHTML=`<section class="fx-page">${top('Final exam revision · '+p.t)}<p class="fx-sub">${p.m} · revision and formulas · exercises · model answers at the end</p>${pick}
   <div class="ph"><h2>Revision and formulas</h2><span>${p.m}</span></div>${p.rev}
   <div class="ph"><h2>Exercises</h2><span>solve on paper first</span></div>${p.ex.join('')}
   <div class="ph ans-h"><h2>Model answers</h2><span>check your working</span></div>${p.ans.join('')}</section>`;
  }
  document.body.appendChild(main);
  document.body.appendChild(Object.assign(document.createElement('p'),{className:'support-note',textContent:'This website is interactive course support. It does not replace classes, attendance or class activities.'}));
})();
