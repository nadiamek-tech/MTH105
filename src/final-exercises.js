// {"file": "final-exercises.html", "title": "MTH 105 Final Revision Exercises", "wk": "#1F63B5", "wkd": "#7FB2FF"}
/* Final exam revision: exercises only, four parts like the final, with space to write. Printed to downloads/MTH105-Final-Exercises.pdf */
const Phi=z=>{const t=1/(1+0.2316419*Math.abs(z)),d=0.3989423*Math.exp(-z*z/2),p=d*t*(0.3193815+t*(-0.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-p:p;};
const TB=(head,rows)=>`<table class="ct"><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map((c,i)=>i===0?`<th>${c}</th>`:`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const SP=(n=8)=>`<div class="space" style="height:${n*9}mm"></div>`;
const Q=(t,m,body,parts,sp)=>`<div class="q"><div class="qh"><b>${t}</b><span>${m}</span></div>${body}<ol type="a">${parts.map(p=>`<li>${p}</li>`).join('')}</ol>${SP(sp)}</div>`;
const PARTS=[
 {t:'Part 1 · Binomial and normal distributions',m:'CLO 2 · 8 marks',qs:[
  Q('Exercise 1 · Electric cars','4 marks','<p>In a city, 20% of cars are electric. 8 cars pass a junction.</p>',['Explain why this is a binomial situation.','Find P(exactly 2 cars are electric).','Find P(at least 1 car is electric).','Find the mean and the standard deviation of the number of electric cars.'],18),
  Q('Exercise 2 · Lab task time','4 marks','<p>The time to finish a lab task is normally distributed with μ = 45 minutes and σ = 6 minutes.</p>',['Find P(a student finishes in less than 51 minutes).','Find P(a student takes more than 39 minutes).','Find P(a student takes between 42 and 54 minutes).'],19)]},
 {t:'Part 2 · Confidence interval and sampling',m:'CLO 3 · 5 marks',qs:[
  Q('Exercise 3 · Coffee orders','3 marks','<p>A café times 81 orders. The mean preparation time is x̄ = 4.2 minutes. The population standard deviation is σ = 0.9 minutes.</p>',['Find the standard error and the margin of error for a 99% confidence interval.','Find the 99% confidence interval for the mean preparation time.','Interpret the interval in context.'],19),
  Q('Exercise 4 · Sampling (theory)','2 marks','<p>Answer in one or two sentences each.</p>',['Explain the difference between a population and a sample.','A survey of 200 residents finds that 64% recycle. Is 64% a parameter or a statistic? Why?','The mean of the sampling distribution of x̄ is equal to what?','State the Central Limit Theorem. The population is not normal and n = 25: can we say that x̄ is normal? Explain.','Sample A has n = 40 and sample B has n = 400. Which sample mean is likely to be closer to μ? Why?'],18)]},
 {t:'Part 3 · Chi-square test of independence',m:'CLO 4 · 7 marks',qs:[
  Q('Exercise 5 · Transport to campus','7 marks','<p>Is the year of study related to the main transport to campus? Use α = 0.05.</p>'+TB(['','Car','Metro','Bus'],[['Year 1','60','30','30'],['Year 2','30','30','20']]),['State H₀ and H₁.','Find α, the degrees of freedom and the χ² critical value.','Find the expected counts. Show the observed and expected counts in one table.','Calculate χ².','Make the decision and write the conclusion in context.'],18),
  Q('Exercise 6 · Breakfast and punctuality','7 marks','<p>Is eating breakfast related to arriving on time for an 8 am class? Use α = 0.05 (χ² critical = 3.841).</p>'+TB(['','On time','Late'],[['Breakfast','38','12'],['No breakfast','22','28']]),['State H₀ and H₁.','Find the degrees of freedom.','Find the expected counts. Show the observed and expected counts in one table.','Calculate χ².','Make the decision and write the conclusion in context.'],18)]},
 {t:'Part 4 · Correlation and regression',m:'CLO 5 · 10 marks',qs:[
  Q('Exercise 7 · Part-time work and study','10 marks','<p>Five students record their weekly hours of part-time work x and their weekly study hours y.</p>'+TB(['x (work, h)','7','9','11','11','12'],[['y (study, h)','29','27','13','25','6']])+'<p>x̄ = 10, s<sub>x</sub> = 2 · ȳ = 20, s<sub>y</sub> = 10</p>',['Draw the scatterplot. Describe the trend, strength and shape in context.','Build the z-score table and find r.','Find the slope b and the intercept a. Write the regression line.','Interpret the slope. Does the intercept have a practical meaning here? Explain.','Predict the study hours of a student who works 8 hours a week.','Find the residual for the student who works 11 hours and studies 25 hours.','Find r² and interpret it.','Should the line be used for a student who works 30 hours? Explain.'],14),
  `<div class="q"><div class="qh"><b>Exercise 7 · continue</b><span>scatterplot and working</span></div><div class="space grid" style="height:235mm"></div></div>`,
  Q('Exercise 8 · Flat size and rent','10 marks','<p>For flats in one district: size x (m²) and monthly rent y (AED thousand).</p>'+TB(['','Mean','SD'],[['x (m²)','x̄ = 80','s<sub>x</sub> = 20'],['y (AED thousand)','ȳ = 7','s<sub>y</sub> = 1.5']])+'<p>r = 0.9 · sizes in the data: 50 to 120 m²</p>',['Which variable is the explanatory variable?','Describe the correlation.','Find b and a. Write the regression line.','Interpret the slope in context.','Predict the rent of a 100 m² flat.','Find r² and interpret it.','A student says: “a bigger flat causes a higher rent, r proves it”. Comment.'],18)]}];
const ZT=()=>{const rows=[];for(let i=34;i>=0;i--)rows.push(-i/10);for(let i=0;i<=34;i++)rows.push(i/10);
  const tr=r=>{const neg=r<0||Object.is(r,-0);return `<tr><th>${neg?'−':''}${Math.abs(r).toFixed(1)}</th>${[...Array(10)].map((_,c)=>`<td>${Phi(Math.round((neg?r-c/100:r+c/100)*100)/100).toFixed(4)}</td>`).join('')}</tr>`;};
  const h=`<tr><th>z</th>${[...Array(10)].map((_,c)=>`<th>.0${c}</th>`).join('')}</tr>`;
  return `<div class="zt2"><table class="ct zt">${h}${rows.slice(0,35).map(tr).join('')}</table><table class="ct zt">${h}${rows.slice(35).map(tr).join('')}</table></div>`;};
(function(){
  const css=`
body.fx{background:var(--bg)}
.fx-main{padding:22px 12px 40px;font-family:var(--f-display)}
.fx-page{max-width:900px;margin:0 auto 22px;background:var(--surface);border:1px solid var(--line);border-radius:8px;box-shadow:0 10px 40px rgba(0,0,0,.08);padding:28px 40px}
.fx-top{display:flex;justify-content:space-between;font-family:var(--f-mono);font-size:.74rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);border-bottom:2px solid var(--ink);padding-bottom:8px}
.fx-page h1{text-align:center;font-size:2rem;font-weight:800;margin:16px 0 2px}.fx-sub{text-align:center;color:var(--muted);margin:0 0 10px}
.fx-name{display:flex;gap:20px;font-weight:700;margin:12px 0}.fx-name span{flex:1;border-bottom:1px solid var(--ink)}
.fx-tools{text-align:center;margin:10px 0}
.ph{display:flex;justify-content:space-between;align-items:baseline;border-bottom:3px solid #1F63B5;padding-bottom:6px;margin:6px 0 10px}.ph h2{margin:0;font-size:1.35rem}.ph span{font-family:var(--f-mono);font-size:.8rem;color:#1F63B5;font-weight:700}
.q{margin:0 0 16px}.qh{display:flex;justify-content:space-between;background:color-mix(in srgb,#1F63B5 8%,var(--surface));border-left:5px solid #1F63B5;padding:5px 10px;border-radius:0 6px 6px 0}.qh span{font-family:var(--f-mono);font-size:.8rem}
.q p{margin:6px 0}.q ol{margin:4px 0;padding-left:24px}.q li{margin:2px 0}
.ct{border-collapse:collapse;font-family:var(--f-mono);font-size:.85rem;margin:6px 0}.ct th,.ct td{border:1px solid #999;padding:3px 9px;text-align:center}.ct th{background:color-mix(in srgb,var(--ink) 6%,var(--surface))}
.space.grid{background-image:linear-gradient(#e2e2e2 1px,transparent 1px),linear-gradient(90deg,#e2e2e2 1px,transparent 1px);background-size:5mm 5mm}
.space{border:1px solid #bbb;border-radius:6px;background-image:repeating-linear-gradient(transparent 0 8.6mm,#ddd 8.6mm 9mm);margin-top:6px}
.zt2{display:flex;gap:10px;flex-wrap:nowrap;overflow-x:auto}.zt{font-size:.62rem}.zt th,.zt td{padding:1px 4px}
@media print{
  :root,:root[data-theme]{--bg:#fff!important;--surface:#fff!important;--ink:#111!important;--muted:#444!important;--line:#bbb!important;color-scheme:light}
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
  @page{size:A4;margin:12mm}
  body{background:#fff!important;font-size:12px}
  .lbar,.support-note,.ca-btn,.ca-panel,.calm-start,.fx-tools{display:none!important}
  .fx-main{padding:0}.fx-page{box-shadow:none;border:0;padding:0;margin:0;max-width:none;break-before:page}.fx-page:first-of-type{break-before:auto}
  .q{break-inside:avoid}.zt{font-size:6.6px}.zt th,.zt td{padding:0 3px}
}`;
  const st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
  document.body.classList.add('lesson','fx');
  const bar=document.createElement('header'); bar.className='lbar';
  bar.innerHTML=`<div class="lbar-in"><a class="brand" href="final-revision.html"><b>MTH 105</b><span>← Final revision · Exercises</span></a><div class="lctl"><button type="button" class="pill" id="pr-top">Print / PDF</button><button type="button" class="pill" id="theme" title="Light or dark">◐</button></div></div>`;
  document.body.appendChild(bar);
  bar.querySelector('#theme').addEventListener('click',()=>GED102Theme.toggle());
  bar.querySelector('#pr-top').addEventListener('click',()=>window.print());
  const main=document.createElement('main'); main.className='fx-main';
  main.innerHTML=PARTS.map((p,i)=>p.qs.map((q,j)=>`<section class="fx-page">${i===0&&j===0?`<div class="fx-top"><span>MTH 105 · Introduction to Statistics</span><span>Fall 2026 · Nadia</span></div><h1>Final exam · Revision exercises</h1><p class="fx-sub">Four parts, like the final · 30 marks · solve on paper, show all your working</p><div class="fx-name">Name <span></span> ID <span></span></div><div class="fx-tools"><button type="button" class="btn" id="pr">Print / Save as PDF</button></div>`:''}<div class="ph"><h2>${p.t}</h2><span>${p.m}</span></div>${q}</section>`).join('')).join('')+
   `<section class="fx-page"><div class="ph"><h2>Tables</h2><span>z-table: area to the LEFT of z</span></div>${ZT()}<div class="ph" style="margin-top:14px"><h2>χ² critical values</h2><span>α = 0.05</span></div>${TB(['df','1','2','3','4'],[['χ² critical','3.841','5.991','7.815','9.488']])}</section>`;
  document.body.appendChild(main);
  main.querySelector('#pr').addEventListener('click',()=>window.print());
  document.body.appendChild(Object.assign(document.createElement('p'),{className:'support-note',textContent:'This website is interactive course support. It does not replace classes, attendance or class activities.'}));
})();
