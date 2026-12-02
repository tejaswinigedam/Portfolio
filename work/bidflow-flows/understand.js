// Screens for "Interpreting tender requirements", shared by the walkthrough and the annotated page.
const icons=['M3 3h7v7H3zM14 3h7v4h-7zM14 11h7v10h-7zM3 14h7v7H3z','M4 3h16v18H4zM8 8h8M8 12h8M8 16h8','M3 6h6l2 2h10v11H3z','M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-8 14-8 14 0','M4 5h16v16H4zM4 10h16M9 3v4M15 3v4'];
const rail='<nav class="rail"><svg class="mark" viewBox="0 0 28 28"><rect width="28" height="28" rx="8" fill="#6633f5"/><path d="M7 10h9a4 4 0 0 1 0 8h-4M14.5 14.5 11 18l3.5 3.5" fill="none" stroke="#fff" stroke-width="2.4"/></svg>'+icons.map((d,i)=>`<svg class="${i==1?'on':''}" viewBox="0 0 24 24"><path d="${d}"/></svg>`).join('')+'</nav>';
const app=h=>`<div class="app">${rail}<div class="top"><span>Search</span><i>AK</i></div><div class="page">${h}</div></div>`;
const facts='<div class="facts"><div class="fact">Estimated value<b>Rs. 11.25 Cr</b></div><div class="fact">EMD<b>Rs. 7,12,500</b></div><div class="fact">Completion period<b>36 months</b></div><div class="fact">Due date<b>Not in document</b></div></div>';
const title='<p class="sub">North Eastern Railway · Commercial department · Varanasi</p><h1>Manning of enquiry offices at 21 stations</h1>';
const tabs=on=>`<div class="tabs">${['Summary','Eligibility criteria','Original bid documents','Checklist documents','Notes','Activity'].map(n=>`<span class="${n==on?'on':''}" ${on=='Summary'&&n=='Eligibility criteria'?'data-t':''}>${n}</span>`).join('')}</div>`;
const list=app(`<h1>Opportunities</h1><div class="card" data-t><b>Manning of enquiry offices at 21 stations</b><span class="sub">North Eastern Railway · Varanasi</span><p>Value Rs. 11.25 Cr · EMD Rs. 7,12,500</p><p class="link">Study bid documents</p></div>`);
const summary=app(`${title}${facts}${tabs('Summary')}<div class="cols">
<div class="box"><h2>Work and buyer</h2><dl><dt>Work</dt><dd>Face to face enquiry and information boards</dd><dt>Manpower</dt><dd>96 people</dd><dt>Stations</dt><dd>21, Varanasi division</dd><dt>Portal</dt><dd>GeM</dd></dl></div>
<div class="box"><h2>Money to arrange</h2><dl><dt>EMD</dt><dd>Rs. 7,12,500</dd><dt>EMD exemption</dt><dd>As per GeM condition</dd><dt>Performance guarantee</dt><dd>5%</dd><dt>Guarantee duration</dt><dd>42 months</dd></dl></div>
<div class="box"><h2>Mandatory documents</h2><ul>${['EMD or exemption proof','GST, EPF and ESIC registration','PAN card','Mandate form, cancelled cheque','Labour registration certificate'].map(x=>`<li>${x}</li>`).join('')}</ul><p class="warn">A missing document or undertaking gets the offer rejected.</p></div></div>`);
const sheet='<div class="doc"><div class="head"><b>TenderForm.pdf</b><span class="sub">Page 3</span></div><div class="sheet"><img src="tender-p3.jpg" alt="Tender page with the eligibility clauses"><span class="hl" style="left:11%;top:79%;width:85%;height:7.5%"><i class="tag">A</i></span><span class="hl" style="left:11%;top:18%;width:85%;height:16%"><i class="tag">B</i></span></div></div>';
// step: 0 requirement only, 1 turnover entered, 2 reading experience, 3 route confirmed
const elig=s=>app(`${title}<div style="height:10px"></div>${tabs('Eligibility criteria')}<div class="split"><div>
<div class="box crit"><h2><i class="tag">A</i> Financial turnover<em class="${s?'ok':''}">${s?'Meets':'Not checked'}</em></h2>
<p class="sub" style="margin-bottom:8px">1.5 × advertised bid value, across FY 2021-22 to the tender opening date</p>
<table><tr><th>Required turnover</th><th>Your turnover</th><th>Result</th></tr><tr><td><b>Rs. 16,87,46,957</b></td><td><span class="input" ${s==0?'data-t':''}>${s?'Rs. 21,40,00,000':''}</span></td><td>${s?'Rs. 4.5 Cr above':'—'}</td></tr></table></div>
<div class="box crit"><h2><i class="tag">B</i> Past experience<em class="${s>2?'ok':''}">${s>2?'Meets':'Not checked'}</em></h2>
<p class="sub" style="margin-bottom:8px">Similar services. Any one of these three is enough.</p>
<table><tr><th>Route</th><th>Each order at least</th><th>Do we have it?</th></tr>${[['1 order of 80%','Rs. 8,99,98,377'],['2 orders of 50%','Rs. 5,62,48,986'],['3 orders of 40%','Rs. 4,49,99,189']].map(([r,v],k)=>`<tr><td>${r}</td><td><b>${v}</b></td><td class="yn" ${s==2&&k==1?'data-t':''}><span class="${s>2&&k==1?'sel':''}">Yes</span><span>No</span></td></tr>`).join('')}</table>
<p class="warn">Certificates from private individuals are not accepted.</p></div></div>${sheet}</div>`);
const screens=[list,summary,elig(0),elig(1),elig(2),elig(3)];
