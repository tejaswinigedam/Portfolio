// Screens and notes for sections 03 to 06. Needs understand.js (app) first.
const pill=(t,k='')=>`<span class="pill ${k}">${t}</span>`;
const btn=(t,attr='',k='')=>`<span class="btn ${k}" ${attr}>${t}</span>`;
const grid=(head,rows,cols,attr='')=>`<div class="box" ${attr}><div class="row th" style="grid-template-columns:${cols}">${head.map(h=>`<span>${h}</span>`).join('')}</div>${rows.map(r=>`<div class="row" style="grid-template-columns:${cols}">${r.map(c=>`<span>${c}</span>`).join('')}</div>`).join('')}</div>`;
const head=(h,sub,right='')=>`<div class="bar"><div><h1>${h}</h1><p class="sub">${sub}</p></div><div>${right}</div></div>`;
const tender='North Eastern Railway · Manning of enquiry offices at 21 stations';

// 03 Document readiness. s: 0 gaps, 1 auto-complete asked, 2 done
const docs=s=>{
 const f=file=>s==2?[file,pill('Auto-completed','ok')]:['—',pill('Pending')];
 const rows=[['Last 3 years balance sheet','Financial',...f('Balance sheet.pdf')],['Turnover certificate','Financial',...f('Turnover certificate.pdf')],['Solvency certificate','Financial',...f('Solvency certificate.pdf')],['EMD receipt','Financial',...f('EMD receipt.pdf')],['PAN card','Statutory',...f('PAN card.pdf')],['Labour licence','Statutory','—',`<span data-n="3">${pill('Prepare document','warnp')}</span>`]];
 return app(head('Checklist documents',tender,btn('Auto-complete tasks',`data-n="1" ${s==0?'data-t':''}`,'primary'))
 +`<div class="meter" data-n="2"><i style="width:${s==2?83:0}%"></i></div><p class="sub" style="margin:6px 0 12px">${s==2?'5 of 6':'0 of 6'} documents ready</p>`
 +grid(['Document','Category','Linked file','Status'],rows,'2fr 1fr 2fr 1.2fr','data-n="4"')
 +(s==1?`<div class="modal"><h2>Auto-complete tasks?</h2><p>5 documents match files already in your library. Attach them?</p>${btn('Cancel')}${btn('Yes, attach','data-t','primary')}</div>`:''));
};

// 04 Preparation plan. s: 0 unassigned, 1 selected, 2 assigned
const plan=s=>{
 const cols='2.4fr 1.3fr 1.3fr 1fr';
 const group=(name,who,due,page,tasks,attr='')=>`<h2 class="cat">${name}</h2>`+grid(['Task','Assignee','Due date','References'],tasks.map((t,i)=>[`<i class="chk ${s==1?'on':''}"></i>${t}`,s==2?who:'<span class="sub">Unassigned</span>',s==2?due:'<span class="sub">Add date</span>',`<span class="link" ${attr&&i==0?'data-n="3"':''}>${page}</span>`]),cols,attr);
 return app(head('Checklist creator',tender,btn('Go to saved checklist'))
 +group('Financial','Ankit Gupta','11 Aug','Page 3',['Current year balance sheet','Solvency certificate'],'data-n="1"')
 +group('Statutory','Ajay Jadeja','14 Aug','Page 3',['Labour licence','ESI registration certificate'])
 +group('Forms','Dinesh Pavan','18 Aug','Page 5',['Bidder information form','Power of attorney'])
 +(s==1?`<div class="dock" data-n="2">6 tasks selected ${btn('Add due date')}${btn('Add assignee','data-t','primary')}${btn('Merge tasks')}</div>`:s==2?`<div class="dock">6 tasks assigned to 3 people</div>`:''));
};

// 05 Submission. s: 0 organise, 1 review, 2 rejected, 3 approved
const files=['Balance sheet.pdf','Turnover certificate.pdf','Solvency certificate.pdf','PAN card.pdf','Labour licence.pdf','Bidder information form.pdf'];
const master=s=>{
 const state=[pill('Draft'),pill('Pending approval','warnp'),pill('Rejected','bad'),pill('Approved','ok')][s];
 const action=[btn('Send for approval','data-t','primary'),btn('Reject','data-t')+btn('Approve','','primary'),btn('Revise','data-t','primary'),btn('Go to tender uploading portal')+btn('Mark bid as submitted','data-t','primary')][s];
 return app(head('Master file',tender,`<span data-n="4">${action}</span>`)
 +`<div class="split2"><div class="box" data-n="1"><h2>Order of documents</h2>${files.map((f,i)=>`<div class="file"><b>${i+1}</b>${f}</div>`).join('')}</div>
 <div class="box"><div class="bar"><h2>Master.pdf</h2><span data-n="3">${state}</span></div><p class="sub"><span data-n="2">${s==0?18:14} MB of 15 MB portal limit</span></p>
 ${s==0?`<p class="warn">Over the portal limit. ${btn('Compress')}</p>`:''}<div class="paper"><i></i><i></i><i></i><i></i><i></i></div>
 ${s==2?'<p class="reason">Reason for rejection: power of attorney is missing a signature.</p>':''}</div></div>`);
};

// 06 Outcomes (concept). s: 0 awaiting result, 1 recording, 2 learning
const outcome=s=>app(head('Bid outcome',tender,s==0?btn('Record result','data-t','primary'):pill('Not awarded','bad'))
 +(s==0?`<div class="box" style="margin-top:16px"><h2>Submitted</h2><p class="sub">Waiting for the buyer to publish the result.</p></div>`
 :`<div class="cols" style="margin-top:16px"><div class="box" data-n="1"><h2>Result</h2><dl><dt>Our rank</dt><dd>L2</dd><dt>Our price</dt><dd>Rs. 10.90 Cr</dd><dt>Winning price</dt><dd>Rs. 10.62 Cr</dd><dt>Gap</dt><dd>2.6% higher</dd></dl></div>
 <div class="box" data-n="2"><h2>Why do we think we lost?</h2>${['Price','Eligibility','Missing document','Late submission'].map((x,i)=>`<span class="chip ${i==0?'on':''}">${x}</span>`).join('')}<p class="note-in">Margin was set before checking past awards for this buyer.</p>${s==1?btn('Save learning','data-t','primary'):''}</div>
 <div class="box" data-n="3"><h2>Next time, for this buyer</h2>${s==2?'<ul><li>Compare price with past winning bids</li><li>Reuse the approved documents</li><li>Start the power of attorney a week earlier</li></ul>':'<p class="sub">Appears once the reason is saved.</p>'}</div></div>
 ${s==2?'<div style="margin-top:14px">'+grid(['Recent bids with this buyer','Result','Main reason'],[['Enquiry offices, 21 stations',pill('Not awarded','bad'),'Price'],['Sample: platform announcements',pill('Awarded','ok'),'—'],['Sample: help desk staff',pill('Not awarded','bad'),'Price']],'3fr 1fr 1fr','data-n="4"')+'</div>':''}`));

const mock=(t,body)=>`<div class="mock"><b style="font-size:18px;color:#1c0f4d">${t}</b>${body}</div>`;
const lines=a=>a.map(x=>`<p style="border-bottom:1px solid #eee;padding-bottom:8px">${x}</p>`).join('');
const cardP=x=>`<p style="border:1px solid #e4e4ee;border-radius:8px;padding:10px">${x}</p>`;
const sets={
 '03':{title:'Document readiness: the decisions behind the screen',screens:[docs(0),docs(1),docs(2)],
  caps:['The tender asks for documents. None are attached yet.','Auto-complete finds matching files and asks before attaching.','Matched files are linked. What is missing stands out.'],
  shot:docs(2),
  notes:[['Reuse, not re-upload','Files already in the library fill the checklist.'],['Readiness at a glance','One bar says how close the bid is.'],['Gaps become actions','"Prepare document" instead of a blank cell.'],['File beside the need','Each requirement shows which file answers it.']],
  a:['A shared folder of company documents',mock('Company documents',lines(['Financial / FY 2023-24','Statutory registrations','Experience letters','Old bids / misc'])),'Familiar, and quick to set up.','It does not say what this tender needs or what is missing.'],
  b:['An upload slot for every requirement',mock('Upload documents',lines(files.map(f=>f.replace('.pdf','')+btn('Upload')))),'Nothing is overlooked.','The same files get uploaded again for every bid.']},
 '04':{title:'Bid preparation: the decisions behind the screen',screens:[plan(0),plan(1),plan(2)],
  caps:['Requirements arrive as tasks, grouped by category.','Select many tasks and act on them together.','Every task now has an owner and a date.'],
  shot:plan(1),
  notes:[['Grouped like the tender','Financial, statutory and forms, so owners find theirs.'],['Bulk actions','Many tasks get owners and dates in one pass.'],['Trace to the clause','Each task links to the page that asked for it.']],
  a:['A kanban board',`<div class="mock" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;align-content:start"><div><b>To do</b>${['Balance sheet','Labour licence','PAN card','Power of attorney'].map(cardP).join('')}</div><div><b>Doing</b>${cardP('Solvency certificate')}</div><div><b>Done</b>${cardP('Bidder form')}</div></div>`,'Progress is easy to see.','Long lists of similar tasks are hard to assign and date on cards.'],
  b:['A calendar of deadlines',mock('August',`<div style="display:grid;grid-template-columns:repeat(7,1fr);margin-top:14px">${Array.from({length:28},(_,i)=>`<span style="border:1px solid #eee;height:70px;padding:4px;font-size:12px">${i+1}${[11,14,18].includes(i+1)?'<br><b style="color:#1c0f4d">2 tasks</b>':''}</span>`).join('')}</div>`),'The run-up to the due date is clear.','Hides what each task needs and which have no date yet.']},
 '05':{title:'Submission: the decisions behind the screen',screens:[master(0),master(1),master(2),master(3)],
  caps:['Documents are ordered into one master file. The size limit is flagged.','The approver reviews the whole file.','A rejection carries a reason.','Approved: go to the portal and mark the bid submitted.'],
  shot:master(0),
  notes:[['Order is visible','The checklist becomes a numbered master file.'],['Portal limit up front','Size is checked before upload day.'],['One status','Draft, pending, rejected or approved.'],['One next step','The action changes with the status.']],
  a:['Download the files and merge them outside',mock('Downloads',lines(files)),'No extra product work.','Order, size and approval are tracked by hand across tools.'],
  b:['A step-by-step submission wizard',mock('Step 2 of 5: arrange files',lines(['1. Pick files','2. Arrange files','3. Compress','4. Approval','5. Submit'])),'Guides a first-time user.','Revising after a rejection means walking through the steps again.']},
 '06':{title:'Learning from outcomes: the decisions behind the concept',screens:[outcome(0),outcome(1),outcome(2)],
  caps:['A submitted bid waits for its result.','Record the price gap and the likely reason.','The reason becomes advice for the next bid.'],
  shot:outcome(2),
  notes:[['Facts first','Rank and price gap sit before opinion.'],['Reason as a tag','Tags can be compared across bids.'],['Into the next bid','Learning shows up as things to do.'],['Pattern by buyer','Repeated reasons become visible.']],
  a:['A free-text debrief note',mock('Debrief',lines(['We lost on price. Check older awards next time and start the paperwork earlier.'])),'Takes a minute to write.','Notes are rarely reread and cannot be compared.'],
  b:['An analytics dashboard',mock('Win rate',`<div style="display:flex;align-items:flex-end;gap:30px;height:280px;margin-top:20px">${[40,65,30,55,45].map(h=>`<i style="width:60px;height:${h}%;background:#cfc3fb"></i>`).join('')}</div>`),'Shows the trend for leadership.','Needs a lot of bid history and does not say what to do next.']}
};
const key=new URLSearchParams(location.search).get('s'), cfg=sets[key]||sets['03'];
