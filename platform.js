/* Roastify secure platform: Supabase Auth, Academy, Market, QR Studio and Admin. */
(function(){
'use strict';
var URL='https://zgujiegpgbnqxkcctefw.supabase.co', KEY='sb_publishable_Jx_gQKvf7Ph3ToclnlZVfA_Kw21EguV', EMAIL='roastify01@gmail.com';
var db=null,user=null,profile=null,busy=false;
var $=function(s){return document.querySelector(s);};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});};
var money=function(n){return '₹'+Number(n||0).toLocaleString('en-IN');};
var css=document.createElement('style');
css.textContent='.rf-shell{max-width:1150px;margin:0 auto}.rf-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px;margin:20px 0}.rf-card{background:#111c;border:1px solid #d4af3755;padding:20px;border-radius:5px}.rf-card h3{color:var(--champ);margin:0 0 8px}.rf-muted{color:#b8b2a0;font-size:.9rem}.rf-tag{display:inline-block;border:1px solid #d4af3766;border-radius:30px;padding:3px 10px;color:var(--champ);font-size:.75rem;margin:2px}.rf-form{display:grid;gap:12px;max-width:650px}.rf-form label{display:grid;gap:5px;color:#c9c1ad}.rf-form input,.rf-form textarea,.rf-form select{width:100%;padding:11px;background:#101010;color:white;border:1px solid #d4af3766;border-radius:3px;font:inherit}.rf-row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}.rf-status{padding:10px;border:1px solid #d4af3766;margin:12px 0;color:#f4d27a;white-space:pre-wrap}.rf-table{width:100%;border-collapse:collapse;min-width:650px}.rf-table th,.rf-table td{padding:10px;border-bottom:1px solid #d4af3733;text-align:left;vertical-align:top}.rf-scroll{overflow:auto}.rf-lesson{border:1px solid #d4af3744;padding:14px;margin:10px 0;background:#101010}.rf-lesson summary{color:var(--champ);cursor:pointer;font-weight:700}.rf-admin-nav{display:flex;gap:8px;flex-wrap:wrap;margin:18px 0}.rf-admin-nav button{background:#111;border:1px solid #d4af3766;color:#f4d27a;padding:9px 14px;cursor:pointer}.rf-qr{background:#fff;display:grid;place-items:center;padding:16px;min-height:250px;margin:14px 0}.rf-qr img,.rf-qr canvas{max-width:100%}.rf-danger{color:#ff9a9a}.rf-good{color:#a5e6a5}';
document.head.appendChild(css);
function load(){if(db)return Promise.resolve();return new Promise(function(ok,no){if(window.supabase){db=window.supabase.createClient(URL,KEY);ok();return;}var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';s.onload=function(){db=window.supabase.createClient(URL,KEY);ok();};s.onerror=function(){no(new Error('Account service failed to load. Refresh and try again.'));};document.head.appendChild(s);});}
async function refresh(){await load();var r=await db.auth.getUser();user=r.data.user||null;profile=null;if(user){var p=await db.from('profiles').select('*').eq('id',user.id).maybeSingle();profile=p.data||null;}return user;}
async function log(e,d){if(user)try{await db.rpc('log_roastify_activity',{p_event_type:e,p_details:d||{}});}catch(x){}}
function frame(t,s,b){return '<div class="rf-shell"><div class="tag">ROASTIFY · SECURE PLATFORM</div><h1>'+t+'</h1><p class="rf-muted">'+(s||'')+'</p>'+b+'</div>';}
function msg(id,s,bad){var e=document.getElementById(id);if(e){e.textContent=s;e.className='rf-status '+(bad?'rf-danger':'');}}
async function account(){
 await refresh();
 if(user){
  var req=await db.from('payment_requests').select('*').eq('user_id',user.id).order('created_at',{ascending:false}).limit(30);
  var items=(req.data||[]).map(function(p){
   return '<div class="rf-lesson"><b>'+esc(p.item_title)+'</b> · '+money(p.amount_inr)+' · '+esc(p.status)+'<p class="rf-muted">Request '+esc(p.id)+' · UTR: '+esc(p.utr||'Not submitted')+'</p>'+(p.status==='pending'?'<form class="rf-form" data-rf-utr="'+p.id+'"><label>UPI UTR / reference number<input name="utr" required minlength="6" maxlength="80"></label><button class="btn f">Submit UTR after payment</button></form>':'')+'</div>';
  }).join('')||'<p class="rf-muted">No purchase requests yet.</p>';
  return frame('Your account','Manage your Roastify learning and purchases.','<div class="rf-card"><h3>Signed in</h3><p>'+esc(user.email)+'</p><p>Role: '+esc(profile&&profile.role||'student')+' · Status: '+esc(profile&&profile.status||'active')+'</p><div class="rf-row"><a class="btn f" href="#academy">Academy</a><a class="btn" href="#market">Market</a>'+(profile&&profile.role==='admin'?'<a class="btn" href="#admin">Admin dashboard</a>':'')+'<button class="btn" id="rf-out">Sign out</button></div><h3>My payment requests</h3>'+items+'<div id="rf-account-msg" class="rf-status"></div></div>');
 }
 return frame('Sign in / Create account','Create a student account to save progress and purchases.','<div class="rf-grid"><form class="rf-card rf-form" id="rf-login"><h3>Sign in</h3><label>Email<input name="email" type="email" required></label><label>Password<input name="password" type="password" required></label><button class="btn f">Sign in</button><div id="rf-login-msg" class="rf-status"></div></form><form class="rf-card rf-form" id="rf-signup"><h3>Create account</h3><label>Name<input name="name" required minlength="2"></label><label>Email<input name="email" type="email" required></label><label>Password<input name="password" type="password" required minlength="8"></label><button class="btn f">Create account</button><div id="rf-signup-msg" class="rf-status"></div></form></div><p class="rf-muted">The administrator role is reserved for '+EMAIL+'. Create/sign in using that email to access the admin area.</p>');
}
async function academy(){
 await refresh();
 var r=await db.from('courses').select('*').eq('is_published',true).order('sort_order');
 if(r.error)return frame('Academy','Course catalogue unavailable.','<div class="rf-status">'+esc(r.error.message)+'</div>');
 var en=[];
 if(user){var er=await db.from('enrollments').select('course_id').eq('user_id',user.id).eq('status','active');en=er.data||[];}
 var html='';
 for(var i=0;i<(r.data||[]).length;i++){
  var c=r.data[i],access=c.is_free||en.some(function(x){return x.course_id===c.id;})||(profile&&profile.role==='admin'),lessons=[];
  if(access){var lr=await db.from('lessons').select('*').eq('course_id',c.id).order('sort_order');lessons=lr.data||[];}
  html+='<article class="rf-card"><span class="rf-tag">'+(c.is_free?'FREE COURSE':'PREMIUM COURSE')+'</span><h3>'+esc(c.title)+'</h3><p>'+esc(c.description)+'</p><p class="rf-muted">'+(c.is_free?'Free access':money(c.price_inr)+' · one-time')+'</p>';
  if(access){html+='<span class="rf-tag rf-good">Unlocked</span>';if(lessons.length){for(var j=0;j<lessons.length;j++){var l=lessons[j];html+='<details class="rf-lesson"><summary>'+esc(l.title)+'</summary><p>'+esc(l.content)+'</p>'+(l.video_url?'<a href="'+esc(l.video_url)+'" target="_blank" rel="noopener">Watch lesson</a>':'')+(user?'<button class="btn" data-rf-done="'+l.id+'">Mark complete</button>':'')+'</details>';}}else html+='<p class="rf-muted">Lessons are being prepared.</p>';}
  else html+='<p>🔒 Locked until payment is verified.</p><button class="btn f" data-rf-course="'+c.id+'" data-title="'+esc(c.title)+'" data-price="'+c.price_inr+'">Request UPI QR by email</button>';
  html+='</article>';
 }
 return frame('Roastify Academy','Exactly two courses are free. All other courses remain locked until payment approval.',(!user?'<div class="rf-status">Free courses are available without paying. <a href="#account">Sign in</a> to save progress or request paid access.</div>':'')+'<div class="rf-grid">'+html+'</div><div id="rf-academy-msg" class="rf-status"></div>');
}
async function market(){
 await refresh();var r=await db.from('products').select('*').eq('is_published',true).order('category').order('title');
 if(r.error)return frame('Market','Products unavailable.','<div class="rf-status">'+esc(r.error.message)+'</div>');
 var h=(r.data||[]).map(function(p){return '<article class="rf-card"><span class="rf-tag">'+esc(p.category)+'</span><h3>'+esc(p.title)+'</h3><p>'+esc(p.description)+'</p><div class="rf-row"><b>'+money(p.price_inr)+'</b>'+(user?'<button class="btn f" data-rf-product="'+p.id+'" data-title="'+esc(p.title)+'" data-price="'+p.price_inr+'">Request purchase</button>':'<a class="btn" href="#account">Sign in to buy</a>')+'</div></article>';}).join('');
 return frame('Roastify Market','Browse digital products. Orders are confirmed after manual UPI verification.',(!user?'<div class="rf-status">Sign in to create and track purchase requests. <a href="#account">Sign in / Create account</a></div>':'')+'<div class="rf-grid">'+h+'</div><div id="rf-market-msg" class="rf-status"></div>');
}
async function qr(){
 await refresh();
 return frame('QR Studio','Generate QR codes and save your projects to your account.','<div class="rf-grid"><section class="rf-card rf-form"><label>Project name<input id="rf-qr-title" value="My QR code"></label><label>QR type<select id="rf-qr-type"><option value="url">Website URL</option><option value="text">Text</option><option value="email">Email</option><option value="phone">Phone</option></select></label><label>Content<input id="rf-qr-value" placeholder="https://example.com"></label><button class="btn f" id="rf-qr-gen">Generate QR</button><div id="rf-qr-msg" class="rf-status"></div></section><section class="rf-card"><h3>Preview</h3><div class="rf-qr" id="rf-qr-out">QR preview</div><button class="btn" id="rf-qr-download" disabled>Download PNG</button><button class="btn" id="rf-qr-save" disabled>Save project</button></section></div>'+(user?'<section class="rf-card"><h3>Saved projects</h3><div id="rf-qr-history">Loading…</div></section>':'<div class="rf-status">QR generation is free. <a href="#account">Sign in</a> to save projects across devices.</div>'));
}
async function admin(){
 await refresh();if(!user)return frame('Admin Dashboard','Administrator sign-in required.','<div class="rf-status">Sign in with the administrator account. <a href="#account">Sign in</a></div>');
 if(!profile||profile.role!=='admin'||profile.status!=='active')return frame('Access denied','Restricted area.','<div class="rf-status rf-danger">Your account does not have administrator privileges.</div>');
 var names=['profiles','payment_requests','courses','lessons','products','enrollments','orders','activity_logs'],data={};
 for(var i=0;i<names.length;i++){var r=await db.from(names[i]).select('*').order('created_at',{ascending:false}).limit(100);data[names[i]]=r.data||[];}
 window.rfAdminData=data;
 var counts='<div class="rf-grid">'+[['Users','profiles'],['Payments','payment_requests'],['Courses','courses'],['Products','products']].map(function(x){return '<div class="rf-card"><span class="rf-muted">'+x[0]+'</span><h2>'+data[x[1]].length+'</h2></div>';}).join('')+'</div>';
 var tabs=['users','payments','courses','products','enrollments','orders','activity'];
 return frame('Admin Dashboard','Control accounts, payment approvals, courses, products and activity.',counts+'<div class="rf-admin-nav">'+tabs.map(function(t){return '<button data-rf-tab="'+t+'">'+t+'</button>';}).join('')+'</div><div id="rf-admin-panel"></div><div id="rf-admin-msg" class="rf-status"></div>');
}
function table(tab){
 var d=window.rfAdminData||{},rows=d[tab]||[];
 if(tab==='users')return '<div class="rf-scroll"><table class="rf-table"><tr><th>Email</th><th>Role</th><th>Status</th><th>Action</th></tr>'+rows.map(function(u){return '<tr><td>'+esc(u.email)+'</td><td>'+esc(u.role)+'</td><td>'+esc(u.status)+'</td><td><button class="btn" data-rf-user="'+u.id+'" data-state="'+(u.status==='active'?'suspended':'active')+'">'+(u.status==='active'?'Suspend':'Reactivate')+'</button></td></tr>';}).join('')+'</table></div>';
 if(tab==='payments')return '<div class="rf-scroll"><table class="rf-table"><tr><th>Item</th><th>Amount</th><th>UTR</th><th>Status</th><th>Review</th></tr>'+rows.map(function(p){return '<tr><td>'+esc(p.item_title)+'</td><td>'+money(p.amount_inr)+'</td><td>'+esc(p.utr||'—')+'</td><td>'+esc(p.status)+'</td><td>'+(p.status==='pending'||p.status==='submitted'?'<button class="btn f" data-rf-pay="'+p.id+'" data-action="approved">Approve</button><button class="btn" data-rf-pay="'+p.id+'" data-action="rejected">Reject</button>':'—')+'</td></tr>';}).join('')+'</table></div>';
 if(tab==='courses')return '<div class="rf-card"><h3>Add course</h3><form id="rf-new-course" class="rf-form"><label>Title<input name="title" required></label><label>Slug<input name="slug" required></label><label>Description<textarea name="description"></textarea></label><label>Price INR<input name="price" type="number" min="0" value="499"></label><button class="btn f">Create unpublished course</button></form></div><div class="rf-card"><h3>Add lesson</h3><form id="rf-new-lesson" class="rf-form"><label>Course<select name="course_id">'+rows.map(function(c){return \'<option value="\'+c.id+\'">\'+esc(c.title)+\'</option>\';}).join(\'\')+'</select></label><label>Lesson title<input name="title" required></label><label>Lesson content<textarea name="content" rows="5" required></textarea></label><label>Video URL (optional)<input name="video_url" type="url"></label><label>Sort order<input name="sort_order" type="number" value="1" min="1"></label><button class="btn f">Add lesson</button></form></div><div class="rf-scroll"><table class="rf-table"><tr><th>Course</th><th>Price</th><th>Free</th><th>Published</th><th>Action</th></tr>'+rows.map(function(c){return '<tr><td>'+esc(c.title)+'</td><td>'+money(c.price_inr)+'</td><td>'+c.is_free+'</td><td>'+c.is_published+'</td><td><button class="btn" data-rf-cpub="'+c.id+'" data-value="'+(!c.is_published)+'">Toggle publish</button></td></tr>';}).join('')+'</table></div>';
 if(tab==='products')return '<div class="rf-card"><h3>Add product</h3><form id="rf-new-product" class="rf-form"><label>Title<input name="title" required></label><label>Slug<input name="slug" required></label><label>Category<input name="category" value="Digital"></label><label>Description<textarea name="description"></textarea></label><label>Price INR<input name="price" type="number" min="0" required></label><button class="btn f">Create unpublished product</button></form></div><div class="rf-scroll"><table class="rf-table"><tr><th>Product</th><th>Price</th><th>Published</th><th>Action</th></tr>'+rows.map(function(p){return '<tr><td>'+esc(p.title)+'</td><td>'+money(p.price_inr)+'</td><td>'+p.is_published+'</td><td><button class="btn" data-rf-ppub="'+p.id+'" data-value="'+(!p.is_published)+'">Toggle publish</button></td></tr>';}).join('')+'</table></div>';
 var arr=tab==='activity'?'activity_logs':tab;
 if(tab==='activity')return '<div class="rf-scroll"><table class="rf-table"><tr><th>When</th><th>User</th><th>Event</th><th>Details</th></tr>'+rows.map(function(a){return '<tr><td>'+new Date(a.created_at).toLocaleString()+'</td><td>'+esc(a.user_id)+'</td><td>'+esc(a.event_type)+'</td><td>'+esc(JSON.stringify(a.details))+'</td></tr>';}).join('')+'</table></div>';
 return '<div class="rf-scroll"><table class="rf-table"><tr><th>User</th><th>Item</th><th>Status</th><th>Created</th></tr>'+rows.map(function(a){return '<tr><td>'+esc(a.user_id)+'</td><td>'+esc(a.course_id||a.product_id)+'</td><td>'+esc(a.status)+'</td><td>'+new Date(a.created_at||a.granted_at).toLocaleString()+'</td></tr>';}).join('')+'</table></div>';
}
async function buy(type,id,title,price,target){
 if(!user){location.hash='#account';return;}
 var r=await db.from('payment_requests').insert({user_id:user.id,item_type:type,item_id:id,item_title:title,amount_inr:Number(price),status:'pending'}).select().single();
 if(r.error){msg(target,r.error.message,true);return;}
 await log('payment_request_created',{type:type,title:title,amount:Number(price)});
 var body='Hello Roastify,\n\nPlease send me the UPI QR code for:\n'+title+'\nAmount shown: '+money(price)+'\nMy account: '+user.email+'\nRequest ID: '+r.data.id+'\n\nI will pay and reply with the UTR/reference number.';
 var href='mailto:'+EMAIL+'?subject='+encodeURIComponent('UPI QR request — '+title)+'&body='+encodeURIComponent(body);
 var el=document.getElementById(target);if(el)el.innerHTML='Request saved. <a href="'+href+'">Email Roastify to receive your UPI QR</a>. After paying, submit the UTR to Roastify for manual verification.';
}
async function bind(){
 var f=$('#rf-login');if(f)f.onsubmit=async function(e){e.preventDefault();var d=new FormData(f),r=await db.auth.signInWithPassword({email:d.get('email'),password:d.get('password')});if(r.error){msg('rf-login-msg',r.error.message,true);return;}await refresh();await log('login');location.hash='#account';};
 f=$('#rf-signup');if(f)f.onsubmit=async function(e){e.preventDefault();var d=new FormData(f),r=await db.auth.signUp({email:d.get('email'),password:d.get('password'),options:{data:{full_name:d.get('name')}}});msg('rf-signup-msg',r.error?r.error.message:(r.data.session?'Account created.':'Account created. Check your email to confirm, then sign in.'),!!r.error);};
 var out=$('#rf-out');if(out)out.onclick=async function(){await log('logout');await db.auth.signOut();location.hash='#account';};
 document.querySelectorAll('[data-rf-utr]').forEach(function(form){form.onsubmit=async function(e){e.preventDefault();var val=new FormData(form).get('utr').trim();if(!/^[A-Za-z0-9-]{6,80}$/.test(val)){msg('rf-account-msg','Enter a valid UTR/reference number.',true);return;}var r=await db.from('payment_requests').update({utr:val,status:'submitted'}).eq('id',form.dataset.rfUtr);msg('rf-account-msg',r.error?r.error.message:'UTR submitted. Roastify will verify your payment.',!!r.error);if(!r.error){await log('payment_utr_submitted',{request_id:form.dataset.rfUtr});location.hash='#account';}};});

 document.querySelectorAll('[data-rf-course]').forEach(function(b){b.onclick=function(){buy('course',b.dataset.rfCourse,b.dataset.title,b.dataset.price,'rf-academy-msg');};});
 document.querySelectorAll('[data-rf-product]').forEach(function(b){b.onclick=function(){buy('product',b.dataset.rfProduct,b.dataset.title,b.dataset.price,'rf-market-msg');};});
 document.querySelectorAll('[data-rf-done]').forEach(function(b){b.onclick=async function(){var r=await db.from('lesson_progress').upsert({user_id:user.id,lesson_id:b.dataset.rfDone,completed:true,updated_at:new Date().toISOString()},{onConflict:'user_id,lesson_id'});msg('rf-academy-msg',r.error?r.error.message:'Progress saved.',!!r.error);if(!r.error)await log('lesson_completed',{lesson_id:b.dataset.rfDone});};});
 if($('#rf-qr-gen')){
  var payload='';
  $('#rf-qr-gen').onclick=async function(){var type=$('#rf-qr-type').value,raw=$('#rf-qr-value').value.trim();if(!raw){msg('rf-qr-msg','Enter content.',true);return;}payload=type==='email'?'mailto:'+raw:type==='phone'?'tel:'+raw:raw;if(type==='url'&&!/^https?:\/\//i.test(raw)){msg('rf-qr-msg','Enter a full http(s) URL.',true);return;}
   if(!window.QRCode)await new Promise(function(ok,no){var s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';s.onload=ok;s.onerror=no;document.head.appendChild(s);});
   $('#rf-qr-out').innerHTML='';new QRCode($('#rf-qr-out'),{text:payload,width:220,height:220});$('#rf-qr-download').disabled=false;$('#rf-qr-save').disabled=false;msg('rf-qr-msg','QR generated.');await log('qr_generated',{type:type});
  };
  $('#rf-qr-download').onclick=function(){var o=$('#rf-qr-out'),c=o.querySelector('canvas'),im=o.querySelector('img'),url;if(c)url=c.toDataURL('image/png');else if(im){var cv=document.createElement('canvas');cv.width=im.naturalWidth;cv.height=im.naturalHeight;cv.getContext('2d').drawImage(im,0,0);url=cv.toDataURL('image/png');}if(url){var a=document.createElement('a');a.href=url;a.download='roastify-qr.png';a.click();}};
  $('#rf-qr-save').onclick=async function(){if(!user){msg('rf-qr-msg','Sign in to save QR projects.');return;}var r=await db.from('qr_projects').insert({user_id:user.id,title:$('#rf-qr-title').value,qr_type:$('#rf-qr-type').value,payload:payload});msg('rf-qr-msg',r.error?r.error.message:'Project saved.',!!r.error);if(!r.error)historyQr();};
  historyQr();
 }
 var panel=$('#rf-admin-panel');if(panel){
  var tabs=document.querySelectorAll('[data-rf-tab]');tabs.forEach(function(b){b.onclick=function(){panel.innerHTML=table(b.dataset.rfTab);bindAdminPanel();};});if(tabs[0])tabs[0].click();
 }
}
async function historyQr(){var el=$('#rf-qr-history');if(!el||!user)return;var r=await db.from('qr_projects').select('*').order('created_at',{ascending:false}).limit(30);el.innerHTML=r.error?esc(r.error.message):(r.data||[]).map(function(x){return '<div class="rf-lesson"><b>'+esc(x.title)+'</b><p class="rf-muted">'+esc(x.qr_type)+' · '+new Date(x.created_at).toLocaleString()+'</p><code>'+esc(x.payload)+'</code></div>';}).join('')||'No saved QR projects yet.';}
async function bindAdminPanel(){
 document.querySelectorAll('[data-rf-user]').forEach(function(b){b.onclick=async function(){var r=await db.from('profiles').update({status:b.dataset.state}).eq('id',b.dataset.rfUser);msg('rf-admin-msg',r.error?r.error.message:'User status updated.',!!r.error);if(!r.error)location.hash='#admin';};});
 document.querySelectorAll('[data-rf-pay]').forEach(function(b){b.onclick=async function(){var r=await db.from('payment_requests').update({status:b.dataset.action,reviewed_by:user.id,reviewed_at:new Date().toISOString()}).eq('id',b.dataset.rfPay);msg('rf-admin-msg',r.error?r.error.message:'Payment reviewed. Approved course payments automatically grant enrolment.',!!r.error);if(!r.error)location.hash='#admin';};});
 document.querySelectorAll('[data-rf-cpub]').forEach(function(b){b.onclick=async function(){var r=await db.from('courses').update({is_published:b.dataset.value==='true'}).eq('id',b.dataset.rfCpub);msg('rf-admin-msg',r.error?r.error.message:'Course updated.',!!r.error);if(!r.error)location.hash='#admin';};});
 document.querySelectorAll('[data-rf-ppub]').forEach(function(b){b.onclick=async function(){var r=await db.from('products').update({is_published:b.dataset.value==='true'}).eq('id',b.dataset.rfPpub);msg('rf-admin-msg',r.error?r.error.message:'Product updated.',!!r.error);if(!r.error)location.hash='#admin';};});
 var f=$('#rf-new-course');if(f)f.onsubmit=async function(e){e.preventDefault();var d=new FormData(f),r=await db.from('courses').insert({title:d.get('title'),slug:d.get('slug'),description:d.get('description'),price_inr:Number(d.get('price')),is_free:false,is_published:false,sort_order:99});msg('rf-admin-msg',r.error?r.error.message:'Course created as unpublished. Only the two seeded courses are free.',!!r.error);if(!r.error)location.hash='#admin';};
 f=$('#rf-new-lesson');if(f)f.onsubmit=async function(e){e.preventDefault();var d=new FormData(f),r=await db.from('lessons').insert({course_id:d.get('course_id'),title:d.get('title'),content:d.get('content'),video_url:d.get('video_url')||null,sort_order:Number(d.get('sort_order')),is_preview:false});msg('rf-admin-msg',r.error?r.error.message:'Lesson added.',!!r.error);if(!r.error)location.hash='#admin';};
 f=$('#rf-new-product');if(f)f.onsubmit=async function(e){e.preventDefault();var d=new FormData(f),r=await db.from('products').insert({title:d.get('title'),slug:d.get('slug'),category:d.get('category'),description:d.get('description'),price_inr:Number(d.get('price')),is_published:false});msg('rf-admin-msg',r.error?r.error.message:'Product created as unpublished.',!!r.error);if(!r.error)location.hash='#admin';};
}
async function render(){
 var page=(location.hash.slice(1)||'home');if(['account','academy','market','qr-studio','admin'].indexOf(page)<0)return;if(busy)return;busy=true;
 try{await load();var app=$('#app'),html=page==='account'?await account():page==='academy'?await academy():page==='market'?await market():page==='qr-studio'?await qr():await admin();app.innerHTML=html;await bind();document.title=(page==='admin'?'Admin Dashboard':page[0].toUpperCase()+page.slice(1))+' — ROASTIFY';if(user)await log('page_view',{page:page});}
 catch(e){$('#app').innerHTML=frame('Platform unavailable','Please refresh and try again.','<div class="rf-status rf-danger">'+esc(e.message)+'</div>');}
 finally{busy=false;}
}
window.addEventListener('hashchange',function(){setTimeout(render,0);});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render);else setTimeout(render,0);
var nav=$('#links');if(nav){['account','admin'].forEach(function(p){if(!nav.querySelector('[href="#'+p+'"]')){var a=document.createElement('a');a.href='#'+p;a.textContent=p==='account'?'Account':'Admin';nav.appendChild(a);}});}
var footer=$('footer');if(footer&&!footer.querySelector('[href="#admin"]')){var c=document.createElement('div');c.innerHTML='<strong style="color:var(--gold)">Platform</strong><a href="#account">Student account</a><a href="#admin">Admin dashboard</a>';footer.appendChild(c);}
})();