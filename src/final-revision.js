// {"file": "final-revision.html", "title": "MTH 105 Final Revision", "wk": "#1F63B5", "wkd": "#7FB2FF"}
/* Final exam revision: four parts like the final. Brief revision, formulas, solved exercises. ?part=partN shows one part (for the PDFs). */

/* ---------- colour helpers (green = top of fraction, red = bottom, purple = brackets, orange = + and Σ) ---------- */
const CT=s=>s.replace(/[()]/g,c=>`<span class="kb">${c}</span>`).replace(/[+Σ]/g,c=>`<span class="ks">${c}</span>`);
const FR=(n,d)=>`<span class="fr"><span class="n">${CT(n)}</span><span class="d">${CT(d)}</span></span>`;
const EQ=h=>`<div class="eq">${h}</div>`;
const V=(s,c='v1')=>`<span class="${c}">${s}</span>`;           // coloured value
const ANS=s=>`<span class="ans">${s}</span>`;
const KEYS=(ks,res)=>`<div class="keys"><span class="kl">Calculator</span>${ks.map(k=>`<kbd${/^(SHIFT|nCr|=|x²|√|\^|Ans)$/.test(k)?' class="fn"':''}>${k}</kbd>`).join('')}${res!==undefined?`<span class="kr">${res}</span>`:''}</div>`;
const CALC=(e,r)=>`<div class="cimg">${Board.calc(e,r)}</div>`;
const DECIDE=(q,a)=>`<div class="decide"><span class="dq">Decide · ${q}</span><span class="da">${a}</span></div>`;
const STEP=(n,title,why,body,side='')=>`<div class="step"><div class="sn">${n}</div><div class="sb"><div class="st">${title}</div>${why?`<div class="sw">${why}</div>`:''}${body}</div>${side?`<div class="ss">${side}</div>`:''}</div>`;
const BOX=(cls,title,body)=>`<div class="box ${cls}"><div class="bt">${title}</div>${body}</div>`;
const WORDS=a=>`<div class="words">${a.map(([s,m])=>`<div><b>${s}</b><span>${m}</span></div>`).join('')}</div>`;
const MIS=(bad,good)=>`<div class="mis"><div class="bad"><b>✗ Mistake</b>${bad}</div><div class="good"><b>✓ Correct</b>${good}</div></div>`;
const bell=(m,lab='')=>{const P=[];for(let i=0;i<=40;i++){const x=-3+i*0.15;P.push([10+i*2,34-26*Math.exp(-x*x/2)]);}
  const inR=x=>m==='l'?x<=58:m==='r'?x>=58:(x>=44&&x<=58);
  const sh=P.filter(([x])=>inR(x)), d='M'+P.map(q=>q.join(',')).join(' L');
  const a=`M${sh[0][0]},34 L`+sh.map(q=>q.join(',')).join(' L')+` L${sh[sh.length-1][0]},34 Z`;
  return `<svg class="bell" viewBox="0 0 100 38" width="110" height="42" aria-hidden="true"><path d="${a}" fill="var(--c1)" opacity=".45"/><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.6"/><line x1="8" y1="34" x2="92" y2="34" stroke="currentColor" stroke-width="1.2"/></svg>`;};

/* ---------- z-table (area to the LEFT of z) ---------- */
const Phi=z=>{const t=1/(1+0.2316419*Math.abs(z)),d=0.3989423*Math.exp(-z*z/2),p=d*t*(0.3193815+t*(-0.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-p:p;};
const zrow=r=>[...Array(10)].map((_,c)=>{const z=r<0||Object.is(r,-0)?r-c/100:r+c/100;return Phi(Math.round(z*100)/100).toFixed(4);});
const rl=r=>(r<0||Object.is(r,-0)?'−':'')+Math.abs(r).toFixed(1);
const ZT=(rows,hl=[])=>`<div class="tw"><table class="zt"><tr><th>z</th>${[...Array(10)].map((_,c)=>`<th class="${hl.some(h=>h.c===c)?'hc':''}">.0${c}</th>`).join('')}</tr>${rows.map(r=>{const v=zrow(r),h=hl.find(x=>x.r===r);
  return `<tr class="${h?'hr':''}"><th>${rl(r)}</th>${v.map((x,c)=>`<td class="${h&&h.c===c?'hit':''}">${x}</td>`).join('')}</tr>`;}).join('')}</table></div>`;
const FULLZ=()=>{const rows=[];for(let i=34;i>=1;i--)rows.push(-i/10);rows.push(-0);for(let i=0;i<=34;i++)rows.push(i/10);return ZT(rows);};

/* ================= the four parts of the final ================= */
const CH=[];
const CTB=(head,rows,cls='')=>`<div class="tw"><table class="ct ${cls}"><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map((c,i)=>i===0?`<th>${c}</th>`:`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
/* small scatterplot with optional line ŷ = a + bx */
const SCAT=(xs,ys,xr,yr,ln,xl,yl)=>{const W=300,H=190,L=40,B=30,X=x=>L+(x-xr[0])/(xr[1]-xr[0])*(W-L-10),Y=y=>H-B-(y-yr[0])/(yr[1]-yr[0])*(H-B-10);
  let g=`<line x1="${L}" y1="${H-B}" x2="${W-6}" y2="${H-B}" stroke="currentColor"/><line x1="${L}" y1="${H-B}" x2="${L}" y2="6" stroke="currentColor"/>`;
  for(let x=xr[0];x<=xr[1];x++) g+=`<text x="${X(x)}" y="${H-B+14}" font-size="10" text-anchor="middle" fill="currentColor">${x}</text>`;
  for(let y=yr[0];y<=yr[1];y+=5) g+=`<text x="${L-5}" y="${Y(y)+3}" font-size="10" text-anchor="end" fill="currentColor">${y}</text>`;
  if(ln) g+=`<line x1="${X(xr[0])}" y1="${Y(ln[0]+ln[1]*xr[0])}" x2="${X(xr[1])}" y2="${Y(ln[0]+ln[1]*xr[1])}" stroke="var(--cr)" stroke-width="2"/>`;
  g+=xs.map((x,i)=>`<circle cx="${X(x)}" cy="${Y(ys[i])}" r="4.5" fill="var(--c1)"/>`).join('');
  g+=`<text x="${(W+L)/2}" y="${H-2}" font-size="10.5" text-anchor="middle" fill="currentColor">${xl}</text><text x="11" y="${(H-B)/2}" font-size="10.5" text-anchor="middle" fill="currentColor" transform="rotate(-90 11 ${(H-B)/2})">${yl}</text>`;
  return `<svg class="scat" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Scatterplot">${g}</svg>`;};

/* ---------- Part 1 · Binomial and normal (CLO 2 · 8 marks) ---------- */
CH.push({id:'part1',wk:'Part 1 · CLO 2 · 8 marks',t:'Binomial and normal distributions',href:'week-07.html',pdf:'downloads/MTH105-Final-Part1-Binomial-Normal.pdf',html:`
${BOX('what','Binomial · when?',`<div class="four"><div>① Fixed number of trials <b>n</b></div><div>② Only 2 outcomes</div><div>③ Same <b>p</b> every trial</div><div>④ Trials independent</div></div>`)}
${BOX('fm','Binomial · formulas',`<div class="fgrid">${EQ(`P(X = x) = ${V('nCx')} · ${V('p','v2')}<sup>x</sup> · ${V('q','v3')}<sup>n − x</sup>`)}${EQ(`q = 1 − p`)}${EQ(`μ = n · p`)}${EQ(`σ = √${CT('(n · p · q)')}`)}</div>
 <div class="which"><div><b>Exactly x</b>formula once</div><div><b>At least 1</b>1 − P(X = 0)</div><div><b>At most 1</b>P(X = 0) + P(X = 1)</div></div>${KEYS(['5','SHIFT','÷ nCr','2','='],'10')}`)}
${BOX('fm','Normal · formulas',`<div class="fgrid">${EQ(`z = ${FR('x − μ','σ')}`)}</div>
 <div class="which"><div>${bell('l')}<b>Less than</b>table value</div><div>${bell('r')}<b>More than</b>1 − table value</div><div>${bell('b')}<b>Between</b>big − small</div></div>`)}
${BOX('get','Reading the z-table',`<div class="read"><div><b>1</b>Round z to 2 decimals</div><div><b>2</b>Row = first decimal</div><div><b>3</b>Column = second decimal</div><div><b>4</b>Value = area to the LEFT</div></div>`)}
<h3 class="exh">Solved exercise 1 · Binomial</h3>
<div class="ex">30% of the calls to a help desk are complaints. 5 calls arrive.<ol type="a"><li>Find P(exactly 2 complaints).</li><li>Find P(at most 1 complaint).</li><li>Find the mean and the SD of the number of complaints.</li></ol></div>
${STEP(1,'Check it is binomial','The 4 conditions.',`<div class="four sm"><div>n = 5 fixed ✓</div><div>complaint / not ✓</div><div>p = 0.3 each call ✓</div><div>calls independent ✓</div></div>`)}
${STEP(2,'Write n, p, q','',EQ(`n = ${V('5')} · p = ${V('0.3','v2')} · q = 1 − 0.3 = ${V('0.7','v3')}`))}
${STEP(3,'(a) Exactly 2','x = 2, n − x = 3.',EQ(`P(X = 2) = ${V('5C2')} · ${V('0.3','v2')}<sup>2</sup> · ${V('0.7','v3')}<sup>3</sup>`)+EQ(`= 10 × 0.09 × 0.343 = ${ANS('0.3087')}`),CALC('5nCr2×0.3²×0.7^3','0.3087'))}
${STEP(4,'(b) At most 1','At most 1 = 0 or 1: add both.',DECIDE('which rule?','P(X = 0) + P(X = 1)')+EQ(`P(X = 0) = 0.7<sup>5</sup> = 0.1681`)+EQ(`P(X = 1) = 5C1 · 0.3<sup>1</sup> · 0.7<sup>4</sup> = 0.3602`)+EQ(`P(X ≤ 1) = 0.1681 ${CT('+')} 0.3602 = ${ANS('0.5282')}`),CALC('0.7^5+5×0.3×0.7^4','0.52822'))}
${STEP(5,'(c) Mean and SD','',EQ(`μ = 5 × 0.3 = ${ANS('1.5')} complaints`)+EQ(`σ = √${CT('(5 × 0.3 × 0.7)')} = √1.05 = ${ANS('1.0247')}`),CALC('√(5×0.3×0.7)','1.0247'))}
<h3 class="exh">Solved exercise 2 · Normal and the z-table</h3>
<div class="ex">The battery life of a phone is normal with μ = 20 hours and σ = 2.5 hours.<ol type="a"><li>Find P(battery lasts less than 23 hours).</li><li>Find P(more than 17.5 hours).</li><li>Find P(between 18 and 23 hours).</li></ol></div>
${STEP(1,'(a) z for 23','Brackets first.',EQ(`z = ${FR('(23 − 20)','2.5')} = ${FR('3','2.5')} = ${V('1.20')}`),CALC('(23−20)÷2.5','1.2'))}
${STEP(2,'(a) Less than','Row 1.2, column .00.',ZT([1.2],[{r:1.2,c:0}])+EQ(`P(X &lt; 23) = ${ANS('0.8849')}`),bell('l'))}
${STEP(3,'(b) More than 17.5','The table gives the left area; we want the right.',EQ(`z = ${FR('(17.5 − 20)','2.5')} = ${V('−1.00')}`)+ZT([-1.0],[{r:-1.0,c:0}])+DECIDE('which case?','More than → 1 − table')+EQ(`P(X &gt; 17.5) = 1 − 0.1587 = ${ANS('0.8413')}`),bell('r'))}
${STEP(4,'(c) Between 18 and 23','Two z-scores, then big − small.',EQ(`z = ${FR('(18 − 20)','2.5')} = ${V('−0.80')} → 0.2119`)+EQ(`P(18 &lt; X &lt; 23) = 0.8849 − 0.2119 = ${ANS('0.6730')}`),bell('b'))}
${MIS('No brackets: 23 − 20 ÷ 2.5 = 15','Brackets: (23 − 20) ÷ 2.5 = 1.20')}`});

/* ---------- Part 2 · CI and sampling (CLO 3 · 5 marks) ---------- */
CH.push({id:'part2',wk:'Part 2 · CLO 3 · 5 marks',t:'Confidence interval and sampling',href:'week-11.html',pdf:'downloads/MTH105-Final-Part2-CI-Sampling.pdf',html:`
${BOX('fm','Confidence interval · formulas',`<div class="fgrid">${EQ(`SE = ${FR('σ','√n')}`)}${EQ(`E = z* × SE`)}${EQ(`x̄ − E &lt; μ &lt; x̄ + E`)}</div>
 <div class="tw"><table class="ct"><tr><th>Confidence</th><th>90%</th><th>95%</th><th>99%</th></tr><tr><th>z*</th><td>1.645</td><td>1.96</td><td>2.576</td></tr></table></div>`)}
${BOX('kw','Sampling · the ideas',WORDS([['Parameter','describes the population (μ, σ); fixed'],['Statistic','from a sample (x̄, s); changes from sample to sample'],['μ<sub>x̄</sub> = μ','sample means centre on the population mean'],['SE = σ ÷ √n','spread of x̄; larger n → smaller SE'],['CLT','n ≥ 30 → x̄ is approximately normal']]))}
<h3 class="exh">Solved exercise 1 · Confidence interval</h3>
<div class="ex">49 bus trips take on average x̄ = 42 minutes. σ = 7 minutes.<ol type="a"><li>Find the 90% confidence interval for the mean trip time.</li><li>Interpret it.</li></ol></div>
${STEP(1,'Write the data','',EQ(`x̄ = ${V('42')} · σ = ${V('7','v2')} · n = ${V('49','v3')} · 90% → z* = ${V('1.645')}`))}
${STEP(2,'Standard error','',EQ(`SE = ${FR('7','√49')} = ${FR('7','7')} = ${V('1')}`),CALC('7÷√(49)','1'))}
${STEP(3,'Margin of error','',EQ(`E = 1.645 × 1 = ${V('1.645')}`))}
${STEP(4,'The interval','Lower on the left, upper on the right.',EQ(`42 − 1.645 &lt; μ &lt; 42 ${CT('+')} 1.645`)+EQ(`90% CI: ${ANS('(40.355 , 43.645)')} min`),CALC('42+1.645','43.645'))}
${STEP(5,'(b) Interpret','About the mean of ALL trips, with units.',`<p class="say">We are 90% confident that the mean time of all bus trips is between 40.355 and 43.645 minutes.</p>`)}
<h3 class="exh">Solved exercise 2 · Sampling (theory)</h3>
<div class="ex">Answer in one or two sentences each.<ol type="a"><li>Define a parameter and a statistic.</li><li>What is the sampling distribution of x̄?</li><li>What does the Central Limit Theorem say?</li><li>What happens to the spread of x̄ when n increases?</li><li>The mean GPA of all students is 3.1; a survey of 50 students finds 2.9. Which is the parameter?</li></ol></div>
${STEP(1,'(a) Parameter and statistic','',`<p class="say">A parameter describes the whole population and is fixed (μ, σ). A statistic comes from a sample and changes from sample to sample (x̄, s).</p>`)}
${STEP(2,'(b) Sampling distribution','',`<p class="say">The distribution of the values of x̄ from all possible samples of the same size n.</p>`)}
${STEP(3,'(c) Central Limit Theorem','',`<p class="say">When n ≥ 30, x̄ is approximately normal whatever the shape of the population, with mean μ and SE = σ ÷ √n.</p>`)}
${STEP(4,'(d) Larger n','',`<p class="say">The spread (SE = σ ÷ √n) gets smaller: the sample means are closer to μ.</p>`)}
${STEP(5,'(e) Which is which?','',`<p class="say">3.1 (all students) is the <b>parameter</b>; 2.9 (sample of 50) is a <b>statistic</b>.</p>`)}
${MIS('“90% of trips take between 40.355 and 43.645 min”','The interval is about the <b>mean</b> μ, not each trip')}`});

/* ---------- Part 3 · Chi-square (CLO 4 · 7 marks) ---------- */
CH.push({id:'part3',wk:'Part 3 · CLO 4 · 7 marks',t:'Chi-square test of independence',href:'week-12.html',pdf:'downloads/MTH105-Final-Part3-Chi-square.pdf',html:`
${BOX('fm','The 5 steps and the formulas',`<div class="read five"><div><b>1</b>H₀ and H₁</div><div><b>2</b>α, df, χ² critical</div><div><b>3</b>Expected table</div><div><b>4</b>χ² calculated</div><div><b>5</b>Decision</div></div>
 <div class="fgrid">${EQ(`df = ${CT('(rows − 1)(columns − 1)')}`)}${EQ(`E = ${FR('row total × column total','grand total')}`)}${EQ(`χ² = Σ ${FR('(O − E)²','E')}`)}</div>`)}
${BOX('get','Critical values (α = 0.05)',`<div class="tw"><table class="ct"><tr><th>df</th><td>1</td><td>2</td><td>3</td><td>4</td></tr><tr><th>χ² critical</th><td>3.841</td><td>5.991</td><td>7.815</td><td>9.488</td></tr></table></div><p class="sm">In exams, the critical value is sometimes given in the question.</p>`)}
${BOX('chk','Decision rule',`<div class="which"><div><b>χ² calculated &lt; critical</b>fail to reject H₀ → we fail to prove the dependency</div><div><b>χ² calculated &gt; critical</b>reject H₀ → the dependency is proven</div></div>`)}
<h3 class="exh">Solved exercise 1 · Reject H₀</h3>
<div class="ex">Is the programme related to the preferred study place? α = 0.05.${CTB(['','Library','Home','Café'],[['Business','30','40','30'],['Engineering','50','30','20']])}</div>
${STEP(1,'Hypotheses','',EQ(`H₀: programme and study place are independent`)+EQ(`H₁: programme and study place are dependent`))}
${STEP(2,'α, df, χ² critical','',EQ(`α = ${V('0.05')}`)+EQ(`df = ${CT('(2 − 1)(3 − 1)')} = ${V('2')}`)+EQ(`χ²<sub>critical</sub> = ${V('5.991','v2')}`))}
${STEP(3,'Expected table','Totals first, then E for each cell.',CTB(['','Library','Home','Café','Total'],[['Business','30','40','30','<b class="tc">100</b>'],['Engineering','50','30','20','<b class="tc">100</b>'],['Total','<b class="tc">80</b>','<b class="tc">70</b>','<b class="tc">50</b>','<b class="tc">200</b>']])+EQ(`Business, Library: ${FR('100 × 80','200')} = ${V('40')}`)+`<p class="sm">Observed (Expected):</p>`+CTB(['O (E)','Library','Home','Café'],[['Business','30 <span class="v2">(40)</span>','40 <span class="v2">(35)</span>','30 <span class="v2">(25)</span>'],['Engineering','50 <span class="v2">(40)</span>','30 <span class="v2">(35)</span>','20 <span class="v2">(25)</span>']]),CALC('100×80÷200','40'))}
${STEP(4,'χ² calculated','One bracket per cell, then add.',EQ(`χ² = ${FR('(30 − 40)²','40')} ${CT('+')} ${FR('(40 − 35)²','35')} ${CT('+')} ${FR('(30 − 25)²','25')} ${CT('+')} ${FR('(50 − 40)²','40')} ${CT('+')} ${FR('(30 − 35)²','35')} ${CT('+')} ${FR('(20 − 25)²','25')}`)+EQ(`χ² = 2.5 ${CT('+')} 0.714 ${CT('+')} 1 ${CT('+')} 2.5 ${CT('+')} 0.714 ${CT('+')} 1 = ${ANS('8.429')}`))}
${STEP(5,'Decision','',DECIDE('8.429 vs 5.991','calculated &gt; critical → reject H₀')+`<p class="say">The dependency is proven: at the 5% significance level (95% confidence), programme and study place are related.</p>`)}
<h3 class="exh">Solved exercise 2 · Fail to reject H₀</h3>
<div class="ex">Is the phone brand related to customer satisfaction? α = 0.05.${CTB(['','Satisfied','Not satisfied'],[['Brand A','44','16'],['Brand B','26','14']])}</div>
${STEP(1,'Hypotheses','',EQ(`H₀: brand and satisfaction are independent`)+EQ(`H₁: brand and satisfaction are dependent`))}
${STEP(2,'α, df, χ² critical','',EQ(`α = 0.05 · df = ${CT('(2 − 1)(2 − 1)')} = 1 · χ²<sub>critical</sub> = ${V('3.841','v2')}`))}
${STEP(3,'Expected table','Row totals 60, 40; column totals 70, 30; grand total 100.',CTB(['O (E)','Satisfied','Not satisfied'],[['Brand A','44 <span class="v2">(42)</span>','16 <span class="v2">(18)</span>'],['Brand B','26 <span class="v2">(28)</span>','14 <span class="v2">(12)</span>']]))}
${STEP(4,'χ² calculated','',EQ(`χ² = ${FR('(44 − 42)²','42')} ${CT('+')} ${FR('(16 − 18)²','18')} ${CT('+')} ${FR('(26 − 28)²','28')} ${CT('+')} ${FR('(14 − 12)²','12')} = ${ANS('0.794')}`),CALC('(44−42)²÷42+(16−18)²÷18+(26−28)²÷28+(14−12)²÷12','0.7937'))}
${STEP(5,'Decision','',DECIDE('0.794 vs 3.841','calculated &lt; critical → fail to reject H₀')+`<p class="say">We fail to prove the dependency: at the 5% significance level (95% confidence), we cannot say that brand and satisfaction are related.</p>`)}
${MIS('df = n − 1 = 99','df = (rows − 1)(columns − 1) = 1')}`});

/* ---------- Part 4 · Regression (CLO 5 · 10 marks) ---------- */
CH.push({id:'part4',wk:'Part 4 · CLO 5 · 10 marks',t:'Correlation and regression',href:'week-14.html',pdf:'downloads/MTH105-Final-Part4-Regression.pdf',html:`
${BOX('what','Describe a scatterplot',`<p><b>Trend</b> (positive, negative, none) · <b>strength</b> (little scatter = strong) · <b>shape</b> (linear or curved). In context, with “tend to”.</p>`)}
${BOX('fm','Formulas, in order',`<div class="fgrid">${EQ(`z = ${FR('x − x̄','s')}`)}${EQ(`r = ${FR('Σ z<sub>x</sub> · z<sub>y</sub>','n − 1')}`)}${EQ(`b = r × ${FR('s<sub>y</sub>','s<sub>x</sub>')}`)}${EQ(`a = ȳ − b · x̄`)}${EQ(`ŷ = a + bx`)}${EQ(`e = y − ŷ`)}</div>`)}
${BOX('kw','Interpret',WORDS([['r','strength: 0.7–1 strong, 0.4–0.7 moderate, below 0.4 weak'],['b','change in ŷ for each 1-unit increase in x'],['a','ŷ when x = 0 (only if x = 0 makes sense)'],['r²','% of the variation in y explained by the line'],['e','positive: point above the line']]))}
${BOX('chk','Cautions',`<div class="four"><div>Predict only <b>inside</b> the x-range</div><div>Correlation is <b>not causation</b></div><div>r: <b>linear</b> trends only</div><div>Outliers pull the line</div></div>`)}
<h3 class="exh">Solved exercise · One full question</h3>
<div class="ex">A shop records its weekly advertising spend x (AED thousand) and its weekly sales y (AED thousand).${CTB(['x','3','5','7','7','8'],[['y','35','37','39','41','48']])}x̄ = 6, s<sub>x</sub> = 2 · ȳ = 40, s<sub>y</sub> = 5
<ol type="a"><li>Draw the scatterplot and describe it.</li><li>Find r.</li><li>Find b, a and the regression line.</li><li>Interpret the slope and the intercept.</li><li>Predict sales for an advertising spend of AED 5,000; find the residual for x = 8.</li><li>Find r² and interpret it.</li><li>Should the line be used for x = 20?</li></ol></div>
${STEP(1,'(a) Scatterplot','',`<p class="say">Shops that spend more on advertising <b>tend to</b> sell more: positive, strong, linear.</p>`,SCAT([3,5,7,7,8],[35,37,39,41,48],[2,9],[30,50],null,'Advertising (AED k)','Sales (AED k)'))}
${STEP(2,'(b) z-scores and r','z = (value − mean) ÷ SD, then multiply each pair.',CTB(['x','y','z<sub>x</sub>','z<sub>y</sub>','z<sub>x</sub> · z<sub>y</sub>'],[['3','35','−1.5','−1','1.5'],['5','37','−0.5','−0.6','0.3'],['7','39','0.5','−0.2','−0.1'],['7','41','0.5','0.2','0.1'],['8','48','1','1.6','1.6'],['','','','Σ','<b>3.4</b>']])+EQ(`r = ${FR('3.4','5 − 1')} = ${ANS('0.85')}`),CALC('3.4÷4','0.85'))}
${STEP(3,'(c) Slope, intercept, line','b first, then a.',EQ(`b = 0.85 × ${FR('5','2')} = ${V('2.125')}`)+EQ(`a = 40 − 2.125 × 6 = ${V('27.25')}`)+EQ(`${ANS('ŷ = 27.25 + 2.125x')}`),CALC('40−2.125×6','27.25'))}
${STEP(4,'(d) Interpret','',`<p class="say">Slope: each extra AED 1,000 of advertising adds about AED 2,125 to predicted weekly sales.</p><p class="say">Intercept: x = 0 is outside the data (3 to 8), so a = 27.25 has no reliable meaning here.</p>`)}
${STEP(5,'(e) Predict and residual','',EQ(`ŷ = 27.25 ${CT('+')} 2.125(5) = ${ANS('37.875')} → AED 37,875`)+EQ(`x = 8: ŷ = 27.25 ${CT('+')} 2.125(8) = 44.25 · e = 48 − 44.25 = ${ANS('3.75')}`)+`<p class="sm">Positive residual: the shop sold more than predicted (point above the line).</p>`,SCAT([3,5,7,7,8],[35,37,39,41,48],[2,9],[30,50],[27.25,2.125],'Advertising (AED k)','Sales (AED k)'))}
${STEP(6,'(f) r²','',EQ(`r² = 0.85² = ${ANS('0.7225')}`)+`<p class="say">72.25% of the variation in weekly sales is explained by advertising spend.</p>`,CALC('0.85²','0.7225'))}
${STEP(7,'(g) x = 20?','',`<p class="say">No: 20 is far outside the data range (3 to 8). This is extrapolation.</p>`)}
${MIS('a = ȳ − b × x̄ typed as 40 − 2.125 then × 6','Multiply first: 40 − (2.125 × 6) = 27.25')}`});

const EXTRA=`
.ql-dl{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:14px}
.read.five{grid-template-columns:repeat(5,minmax(0,1fr))}
.tc{color:var(--cr)}
.scat{color:var(--ink);max-width:100%;height:auto}
.ss .scat{width:300px}
.step .ss:has(.scat){width:300px}
@media (max-width:700px){.read.five{grid-template-columns:1fr 1fr}.step .ss:has(.scat){width:auto}}
@media print{.ql-dl{display:none}.zt{font-size:8.5px}.zt th,.zt td{padding:1px 3px}.step .ss:has(.scat){width:230px}.ss .scat{width:230px}.ch .exh{break-after:avoid}}`;
(function(){
  const css=`
body.q2l{background:var(--bg);--c1:#1F63B5;--c2:#B5651D;--c3:#7c3aed;--cg:#15803d;--cr:#c62828;--ck:#7c3aed;--cs:#ea580c}
:root[data-theme="dark"] body.q2l{--c1:#7FB2FF;--c2:#f0a35e;--c3:#c4a5ff;--cg:#4ade80;--cr:#ff8a80;--ck:#c4a5ff;--cs:#fb923c}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) body.q2l{--c1:#7FB2FF;--c2:#f0a35e;--c3:#c4a5ff;--cg:#4ade80;--cr:#ff8a80;--ck:#c4a5ff;--cs:#fb923c}}
.ql-main{padding:22px 12px 40px}
.ql-cover,.ch{max-width:900px;margin:0 auto 22px;background:var(--surface);border:1px solid var(--line);border-radius:8px;box-shadow:0 10px 40px rgba(0,0,0,.08);padding:30px 44px}
.ql-top{display:flex;justify-content:space-between;gap:12px;font-family:var(--f-mono);font-size:.74rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);border-bottom:2px solid var(--ink);padding-bottom:8px}
.ql-cover h1{font-family:var(--f-display);font-size:clamp(1.9rem,4.5vw,2.6rem);font-weight:800;text-align:center;margin:20px 0 4px}
.ql-cover>p{text-align:center;color:var(--muted);font-family:var(--f-display);margin:0 0 14px}
.ql-toc{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.ql-toc a{display:block;text-decoration:none;color:var(--ink);border:1px solid var(--line);border-left:5px solid var(--c1);border-radius:8px;padding:9px 12px;font-family:var(--f-display);height:100%}
.ql-toc small{display:block;color:var(--c1);font-family:var(--f-mono);font-size:.7rem;text-transform:uppercase;letter-spacing:.06em}
.ql-tools{text-align:center;margin-top:14px}
.ch{scroll-margin-top:72px;font-family:var(--f-display)}
.ch-h{display:flex;justify-content:space-between;align-items:flex-end;gap:10px;border-bottom:3px solid var(--c1);padding-bottom:8px;margin-bottom:14px}
.ch-h h2{font-size:1.6rem;font-weight:800;margin:0;line-height:1.15}
.ch-h small{display:block;font-family:var(--f-mono);font-size:.74rem;letter-spacing:.08em;text-transform:uppercase;color:var(--c1)}
.ch-h a{font-size:.85rem;white-space:nowrap}
.ch p{margin:6px 0}
.box{border-radius:10px;padding:10px 14px;margin:10px 0;border:1px solid var(--line);border-left:6px solid var(--bc,var(--c1));background:color-mix(in srgb,var(--bc,var(--c1)) 6%,var(--surface))}
.box .bt{font-family:var(--f-mono);font-size:.74rem;letter-spacing:.08em;text-transform:uppercase;font-weight:700;color:var(--bc,var(--c1));margin-bottom:4px}
.box.what{--bc:var(--c1)}.box.chk{--bc:var(--cg)}.box.kw{--bc:var(--c3)}.box.fm{--bc:var(--cr)}.box.get{--bc:var(--c2)}
.egl{color:var(--muted);font-size:.95rem}
.four{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.four>div{background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:6px 8px;font-size:.92rem}
.four.sm>div{font-size:.88rem}
.words{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:6px}.words>div{display:flex;gap:8px;align-items:baseline;background:var(--surface);border-radius:8px;padding:5px 8px;border:1px solid var(--line)}
.words b{color:var(--c3);font-family:var(--f-mono);min-width:2.6em;white-space:nowrap}.words span{font-size:.9rem}
.fgrid{display:flex;flex-wrap:wrap;gap:8px 12px}
.eq{font-family:var(--f-mono);font-size:1.02rem;display:flex;align-items:center;flex-wrap:wrap;gap:.3em;margin:4px 0;padding:4px 10px;background:var(--surface);border-radius:8px;border:1px solid var(--line);width:fit-content;max-width:100%}
.fr{display:inline-flex;flex-direction:column;text-align:center;vertical-align:middle;margin:0 .15em}.fr .n{color:var(--cg);border-bottom:2px solid currentColor;padding:0 .3em}.fr .n{border-color:var(--ink)}.fr .d{color:var(--cr);padding:0 .3em}
.kb{color:var(--ck);font-weight:700}.ks{color:var(--cs);font-weight:700}
.v1{color:var(--c1);font-weight:700}.v2{color:var(--c2);font-weight:700}.v3{color:var(--c3);font-weight:700}
.ans{background:var(--cg);color:#fff;border-radius:6px;padding:1px 8px;font-weight:700}
.which{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-top:8px}.which>div{display:flex;flex-direction:column;align-items:center;text-align:center;background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:6px;font-size:.92rem}.which b{color:var(--cr)}
.bell{color:var(--ink)}
.keys{display:flex;flex-wrap:wrap;align-items:center;gap:5px;margin:6px 0}.keys .kl{font-family:var(--f-mono);font-size:.72rem;text-transform:uppercase;color:var(--muted);margin-right:4px}
.keys kbd{font-family:var(--f-mono);font-size:.85rem;background:#e8e8e4;color:#15181c;border-radius:6px;padding:2px 8px;box-shadow:0 2px 0 #9aa}.keys kbd.fn{background:#4a505b;color:#fff}
.keys .kr{font-family:var(--f-mono);font-weight:700;margin-left:6px}.keys .kr:before{content:'→ '}
.read{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin:6px 0}.read>div{background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:6px 8px;font-size:.9rem}.read>div>b:first-child{display:inline-block;width:20px;height:20px;border-radius:50%;background:var(--c2);color:#fff;text-align:center;font-size:.75rem;line-height:20px;margin-right:4px}
.tw{overflow-x:auto;margin:6px 0}
.zt,.ct{border-collapse:collapse;font-family:var(--f-mono);font-size:.82rem;background:var(--surface)}
.zt th,.zt td,.ct th,.ct td{border:1px solid var(--line);padding:3px 7px;text-align:center}
.zt th,.ct th{background:color-mix(in srgb,var(--ink) 6%,var(--surface))}
.zt .hc,.ct .hc{background:color-mix(in srgb,var(--c2) 25%,var(--surface))}
.zt tr.hr th,.ct tr.hr th,.zt tr.hr td,.ct tr.hr td{background:color-mix(in srgb,var(--c2) 14%,var(--surface))}
.zt td.hit,.ct td.hit{background:var(--c2)!important;color:#fff;font-weight:700}
.ct .tot{color:var(--cr);font-weight:700}
.fullz summary{cursor:pointer;font-weight:700;color:var(--c2);margin-top:6px}.fullz .tw{max-height:420px}
.sm{font-size:.88rem;color:var(--muted)}
.exh{font-size:1.15rem;margin:20px 0 6px;color:var(--c1)}
.ex{border:2px solid var(--ink);border-radius:10px;padding:10px 14px;font-size:1rem}.ex ol{margin:6px 0 0;padding-left:24px}
.step{display:grid;grid-template-columns:34px minmax(0,1fr) auto;gap:10px;align-items:start;border-bottom:1px dashed var(--line);padding:10px 0}
.sn{width:30px;height:30px;border-radius:50%;background:var(--c1);color:#fff;font-weight:800;display:grid;place-items:center}
.st{font-weight:800;font-size:1.02rem}.sw{color:var(--muted);font-size:.9rem;margin:1px 0 4px}
.ss{width:150px}.cimg svg{width:150px;height:auto;display:block}.ss .bell{display:block;margin:4px auto}
.decide{display:inline-flex;flex-wrap:wrap;align-items:center;gap:8px;border:2px solid var(--cs);border-radius:8px;padding:4px 10px;margin:4px 0;background:color-mix(in srgb,var(--cs) 8%,var(--surface))}
.dq{font-family:var(--f-mono);font-size:.72rem;text-transform:uppercase;letter-spacing:.06em;color:var(--cs);font-weight:700}.da{font-weight:800}
.say{border-left:4px solid var(--cg);padding:4px 10px;background:color-mix(in srgb,var(--cg) 8%,var(--surface));border-radius:0 8px 8px 0;font-weight:600}
.mis{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}.mis>div{border-radius:8px;padding:8px 10px;font-size:.92rem}.mis b{display:block;font-size:.8rem;text-transform:uppercase;letter-spacing:.05em}
.mis .bad{background:color-mix(in srgb,var(--cr) 9%,var(--surface));border:1px solid var(--cr)}.mis .bad b{color:var(--cr)}
.mis .good{background:color-mix(in srgb,var(--cg) 9%,var(--surface));border:1px solid var(--cg)}.mis .good b{color:var(--cg)}
@media (max-width:700px){.ql-cover,.ch{padding:20px 14px}.ql-main{padding:12px 6px 30px}.ql-toc,.four,.read{grid-template-columns:1fr 1fr}.step{grid-template-columns:30px minmax(0,1fr)}.ss{grid-column:2;width:140px}.mis{grid-template-columns:1fr}.ch-h{flex-direction:column;align-items:flex-start}}
@media print{
  :root,:root[data-theme]{--bg:#fff!important;--surface:#fff!important;--ink:#111!important;--muted:#444!important;--line:#bbb!important;color-scheme:light}
  body.q2l{--c1:#1F63B5;--c2:#B5651D;--c3:#7c3aed;--cg:#15803d;--cr:#c62828;--ck:#7c3aed;--cs:#ea580c}
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
  @page{size:A4;margin:10mm}
  body{background:#fff!important;font-size:12px}
  .lbar,.ql-cover,.support-note,.ca-btn,.ca-panel,.calm-start,.ch-h a,.fullz{display:none!important}
  .ql-main{padding:0}
  .ch{box-shadow:none;border:0;padding:0;margin:0;max-width:none;break-before:page}
  .ch:first-of-type{break-before:auto}
  .step,.box,.mis,.ex{break-inside:avoid}
  .ss,.cimg svg{width:105px}
}`;
  const st=document.createElement('style'); st.textContent=css+EXTRA; document.head.appendChild(st);
  document.body.classList.add('lesson','q2l');
  const el=(t,a={},h='')=>{ const e=document.createElement(t); Object.entries(a).forEach(([k,v])=>e.setAttribute(k,v)); if(h) e.innerHTML=h; return e; };

  const bar=el('header',{class:'lbar'});
  bar.innerHTML=`<div class="lbar-in"><a class="brand" href="exams.html"><b>MTH 105</b><span>← Exams · Final revision</span></a>
    <nav class="lchips" aria-label="Chapters">${CH.map((w,i)=>`<a href="#${w.id}" data-id="${w.id}">${i+1} · ${esc(w.t)}</a>`).join('')}</nav>
    <div class="lctl"><button type="button" class="pill" id="pr-top">Print / PDF</button><button type="button" class="pill" id="theme" title="Light or dark">◐</button></div></div><div class="progress"><i></i></div>`;
  document.body.appendChild(bar);
  bar.querySelector('#theme').addEventListener('click',()=>GED102Theme.toggle());
  bar.querySelector('#pr-top').addEventListener('click',()=>window.print());

  const main=el('main',{class:'ql-main'});
  const cover=el('section',{class:'ql-cover'});
  cover.innerHTML=`<div class="ql-top"><span>MTH 105 · Introduction to Statistics</span><span>Fall 2026 · Nadia</span></div>
    <h1>Final exam · Revision</h1><p>Four parts, like the final: brief revision · formulas · solved exercises</p>
    <ol class="ql-toc">${CH.map(w=>`<li><a href="#${w.id}"><small>${w.wk}</small>${w.t}</a></li>`).join('')}</ol>
    <div class="ql-dl">${CH.map((w,i)=>`<a class="btn ghost" href="${w.pdf}" download>Part ${i+1} PDF</a>`).join('')}<a class="btn" href="downloads/MTH105-Final-Revision-All.pdf" download>All parts in one PDF</a><a class="btn" href="downloads/MTH105-Final-Exercises.pdf" download>All exercises (to solve) PDF</a></div><div class="ql-tools"><button type="button" class="btn ghost" id="pr">Print this page</button></div>`;
  main.appendChild(cover);
  cover.querySelector('#pr').addEventListener('click',()=>window.print());
  const only=new URLSearchParams(location.search).get('part');
  CH.forEach((w,i)=>{
    if(only&&w.id!==only) return;
    const s=el('section',{class:'ch',id:w.id});
    s.innerHTML=`<div class="ch-h"><h2><small>${w.wk}</small>${w.t}</h2><a href="${w.href}">Lecture →</a></div>${w.html}`;
    main.appendChild(s);
  });
  document.body.appendChild(main);
  document.body.appendChild(el('p',{class:'support-note'},'This website is interactive course support. It does not replace classes, attendance or class activities.'));

  const chips=[...bar.querySelectorAll('.lchips a')], secs=[...main.querySelectorAll('.ch')];
  const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting) chips.forEach(c=>c.classList.toggle('on',c.dataset.id===e.target.id)); }),{rootMargin:'-20% 0px -70% 0px'});
  secs.forEach(x=>io.observe(x));
  const onScroll=()=>{ const d=document.documentElement; bar.querySelector('.progress i').style.width=(d.scrollTop/((d.scrollHeight-d.clientHeight)||1)*100)+'%'; };
  addEventListener('scroll',onScroll,{passive:true}); onScroll();
  const h=location.hash.slice(1); if(h&&document.getElementById(h)) setTimeout(()=>document.getElementById(h).scrollIntoView(),60);
})();
