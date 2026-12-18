(function(){
'use strict';
var URL='https://zgujiegpgbnqxkcctefw.supabase.co',KEY='sb_publishable_Jx_gQKvf7Ph3ToclnlZVfA_Kw21EguV',SITE='https://theroastify.site';
var client=null,ready=false,codeParam=new URLSearchParams(location.search).get('ref');
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function rupee(v){return '₹'+Number(v||0).toLocaleString('en-IN');}
function message(t,bad){var e=document.getElementById('ra-msg');if(e){e.textContent=t;e.style.color=bad?'#ff9b9b':'#a7e7b0';}}
function frame(title,desc,body){return '<div class="rf-shell"><span class="rf-tag">ROASTIFY · AFFILIATE NETWORK</span><h1>'+esc(title)+'</h1><p class="rf-muted">'+esc(desc)+'</p>'+body+'</div>';}
async function init(){if(client)return client;if(window.roastifyGetSupabase){client=await window.roastifyGetSupabase();return client;}if(!window.supabase){await new Promise(function(resolve,reject){var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';s.onload=resolve;s.onerror=reject;document.head.appendChild(s);});}client=window.supabase.createClient(URL,KEY);return client;}
async function session(){await init();var r=await client.auth.getUser();return r.data.user||null;}
async function attribute(){try{var code=localStorage.getItem('roastify_ref_code');if(!code)return;var u=await session();if(!u)return;var r=await client.rpc('roastify_affiliate_attribute',{p_code:code});if(!r.error)localStorage.removeItem('roastify_ref_code');}catch(e){}}
async function capture(){if(codeParam){localStorage.setItem('roastify_ref_code',codeParam.toUpperCase());try{await init();await client.rpc('roastify_affiliate_track_click',{p_code:codeParam});}catch(e){}}}
function applicationForm(u,app){
 var value=(k)=>esc(app&&app[k]||'');
 return frame('Apply to become a Roastify affiliate','Tell us about your audience and how you plan to promote Roastify. Our team reviews every application.','<form id="ra-application" class="rf-card rf-form" novalidate><div class="rf-form-grid"><label>Full name *<input name="full_name" required minlength="2" value="'+value('full_name')+'" placeholder="Your full name"></label><label>Email address *<input name="email" type="email" required value="'+value('email')+'" placeholder="name@example.com"></label><label>Phone / WhatsApp *<input name="phone" required minlength="8" value="'+value('phone')+'" placeholder="+91..."></label><label>Website / portfolio<input name="website" type="url" value="'+value('website')+'" placeholder="https://"></label><label>Primary platform *<select name="primary_platform" required><option value="">Choose platform</option>'+['Instagram','YouTube','Facebook','Website / Blog','LinkedIn','Telegram / WhatsApp','Other'].map(x=>'<option '+(app&&app.primary_platform===x?'selected':'')+'>'+x+'</option>').join('')+'</select></label><label>Profile / channel URL or handle<input name="social_handle" value="'+value('social_handle')+'" placeholder="@yourhandle or profile URL"></label><label>Audience size *<select name="audience_size" required><option value="">Select audience size</option>'+['Below 1,000','1,000–5,000','5,001–10,000','10,001–50,000','50,001–100,000','100,000+'].map(x=>'<option '+(app&&app.audience_size===x?'selected':'')+'>'+x+'</option>').join('')+'</select></label><label>Your niche *<input name="niche" required value="'+value('niche')+'" placeholder="Education, tech, business, creators..."></label></div><fieldset><legend>How will you promote Roastify? *</legend>'+['Social media posts','YouTube videos / Shorts','Blog / SEO','Email newsletter','Community groups','Paid advertising','In-person network'].map(x=>'<label class="rf-check"><input type="checkbox" name="promotion_channels" value="'+x+'" '+(app&&(app.promotion_channels||[]).includes(x)?'checked':'')+'> '+x+'</label>').join('')+'</fieldset><label>Previous promotion / affiliate experience *<textarea name="experience" required minlength="10" rows="3" placeholder="Tell us about brands, campaigns, or communities you have worked with.">'+value('experience')+'</textarea></label><label>Your marketing plan *<textarea name="marketing_plan" required minlength="30" rows="5" placeholder="Explain who you will reach, what content you will create, and how often you will promote Roastify.">'+value('marketing_plan')+'</textarea></label><p class="rf-muted">Commission guide: Academy courses 20% · Market products 15%. Commissions are subject to verified purchases and programme terms.</p><label class="rf-check"><input type="checkbox" name="agree" required> I confirm these details are accurate and agree to follow Roastify affiliate guidelines.</label><button class="btn f" id="ra-submit" type="button">Submit affiliate application</button><div id="ra-msg" class="rf-status" aria-live="polite"></div></form>');
}
async function affiliatePage(){
 var u=await session();
 if(!u)return frame('Become a Roastify affiliate','Earn commissions by recommending Roastify courses and products.','<div class="rf-card"><p>Sign in or create a Roastify account first. Your referral will be remembered when you sign in.</p><a class="btn f" href="#account">Sign in / Create account</a></div>');
 var q=await client.from('roastify_affiliates').select('*').eq('user_id',u.id).maybeSingle();
 if(q.error)return frame('Affiliate dashboard unavailable','We could not load your affiliate profile.','<div class="rf-status rf-danger">'+esc(q.error.message)+'</div>');
 var a=q.data;
 var appQ=await client.from('roastify_affiliate_applications').select('*').eq('user_id',u.id).maybeSingle();
 if(appQ.error)return frame('Application unavailable','We could not load your application.','<div class="rf-status rf-danger">'+esc(appQ.error.message)+'</div>');
 var app=appQ.data;
 if(!a||!app)return applicationForm(u,app);
 if(a.status!=='approved')return frame('Application status','Your application is '+(app.status==='submitted'?'submitted':app.status==='under_review'?'under review':app.status)+'.','<div class="rf-card"><div class="rf-tag">APPLICATION RECEIVED</div><h2>'+esc(app.full_name)+'</h2><p>Submitted '+new Date(app.created_at).toLocaleDateString()+'</p><p>Our team will review your profile and promotion plan. You can update your details below.</p><button class="btn f" id="ra-edit">Edit application</button><div id="ra-edit-wrap"></div></div>');
 var results=await Promise.all([
 client.from('roastify_referrals').select('id',{count:'exact',head:true}).eq('affiliate_user_id',u.id),
 client.from('roastify_affiliate_commissions').select('*').eq('affiliate_user_id',u.id).order('created_at',{ascending:false}).limit(100),
 client.from('roastify_affiliate_payouts').select('*').eq('affiliate_user_id',u.id).order('created_at',{ascending:false}).limit(50)
 ]);
 var failed=results.find(function(x){return x.error;});if(failed)return frame('Affiliate dashboard unavailable','We could not load your affiliate activity.','<div class="rf-status rf-danger">'+esc(failed.error.message)+'</div>');
 var commissions=results[1].data||[],payouts=results[2].data||[];
 var earned=commissions.filter(x=>x.status==='available').reduce((n,x)=>n+Number(x.commission_inr),0);
 var reserved=payouts.filter(x=>x.status==='pending'||x.status==='paid').reduce((n,x)=>n+Number(x.amount_inr),0);
 var available=Math.max(0,earned-reserved),link=SITE+'/?ref='+encodeURIComponent(a.referral_code);
 var rows=commissions.map(x=>'<tr><td>'+esc(x.item_type)+'</td><td>'+rupee(x.sale_amount_inr)+'</td><td>'+Number(x.rate_percent)+'%</td><td>'+rupee(x.commission_inr)+'</td><td>'+esc(x.status)+'</td></tr>').join('');
 var pays=payouts.map(x=>'<tr><td>'+rupee(x.amount_inr)+'</td><td>'+esc(x.status)+'</td><td>'+new Date(x.created_at).toLocaleDateString()+'</td></tr>').join('');
 return frame('Your affiliate dashboard','Share your link and earn when referred customers make approved purchases.','<div class="rf-grid"><div class="rf-card"><span class="rf-muted">Referral clicks</span><h2>'+Number(a.click_count||0)+'</h2></div><div class="rf-card"><span class="rf-muted">Sign-ups referred</span><h2>'+Number(results[0].count||0)+'</h2></div><div class="rf-card"><span class="rf-muted">Available balance</span><h2>'+rupee(available)+'</h2></div><div class="rf-card"><span class="rf-muted">Lifetime commissions</span><h2>'+rupee(earned)+'</h2></div></div><section class="rf-card"><h3>Your referral link</h3><input id="ra-link" readonly value="'+esc(link)+'" style="width:100%;padding:12px;background:#101010;color:white;border:1px solid #d4af3766"><button class="btn f" id="ra-copy">Copy referral link</button><p class="rf-muted">Academy: 20% · Market: 15% · Self-referrals are not eligible.</p></section><section class="rf-card"><h3>Request a payout</h3><p>Minimum payout: ₹500. Payout requests are reviewed manually.</p><form id="ra-payout" class="rf-form"><label>Amount (INR)<input name="amount" type="number" min="500" max="'+available+'" step="1" required></label><label>UPI ID / payout details<input name="details" required minlength="5" placeholder="yourname@upi"></label><button class="btn f" '+(available<500?'disabled':'')+'>Request payout</button></form><div id="ra-msg" class="rf-status"></div></section><section class="rf-card"><h3>Commission history</h3><div class="rf-scroll"><table class="rf-table"><tr><th>Type</th><th>Sale</th><th>Rate</th><th>Commission</th><th>Status</th></tr>'+rows+'</table></div></section><section class="rf-card"><h3>Payout history</h3><div class="rf-scroll"><table class="rf-table"><tr><th>Amount</th><th>Status</th><th>Date</th></tr>'+pays+'</table></div></section><p><a href="#affiliate-admin" class="rf-muted">Owner affiliate controls</a></p>');
}
async function adminPage(){
 var u=await session();if(!u)return frame('Owner controls','Sign in with the Roastify owner account.','<a class="btn f" href="#account">Sign in</a>');
 var prof=await client.from('profiles').select('role,status').eq('id',u.id).maybeSingle();
 if(!prof.data||prof.data.role!=='admin'||prof.data.status!=='active')return frame('Restricted','Owner access only.','<a class="btn" href="#affiliate">Back</a>');
 var r=await Promise.all([client.from('roastify_affiliates').select('*').order('created_at',{ascending:false}),client.from('roastify_affiliate_payouts').select('*').order('created_at',{ascending:false}),client.from('roastify_affiliate_applications').select('*').order('created_at',{ascending:false})]);
 var failed=r.find(function(x){return x.error;});if(failed)return frame('Affiliate controls unavailable','We could not load the affiliate administration data.','<div class="rf-status rf-danger">'+esc(failed.error.message)+'</div>');
 var aff=r[0].data||[],pays=r[1].data||[],apps=r[2].data||[];
 return frame('Affiliate administration','Review applications, manage partners and process payouts.','<section class="rf-card"><h3>Applications & partner review</h3><div class="rf-scroll"><table class="rf-table"><tr><th>Applicant</th><th>Platform / audience</th><th>Niche</th><th>Plan</th><th>Status</th><th>Decision</th></tr>'+apps.map(a=>'<tr><td><b>'+esc(a.full_name)+'</b><br>'+esc(a.email)+'<br>'+esc(a.phone)+'<br>'+esc(a.social_handle||a.website||'')+'</td><td>'+esc(a.primary_platform)+'<br>'+esc(a.audience_size)+'</td><td>'+esc(a.niche)+'</td><td>'+esc(a.marketing_plan)+'</td><td>'+esc(a.status)+'</td><td><button class="btn f" data-ra-review="approved" data-ra-user="'+a.user_id+'">Approve</button> <button class="btn" data-ra-review="under_review" data-ra-user="'+a.user_id+'">Review</button> <button class="btn" data-ra-review="rejected" data-ra-user="'+a.user_id+'">Reject</button></td></tr>').join('')+'</table></div></section><section class="rf-card"><h3>Affiliate partners</h3><div class="rf-scroll"><table class="rf-table"><tr><th>User</th><th>Code</th><th>Status</th><th>Clicks</th><th>Action</th></tr>'+aff.map(a=>'<tr><td>'+esc(a.user_id)+'</td><td>'+esc(a.referral_code)+'</td><td>'+esc(a.status)+'</td><td>'+Number(a.click_count||0)+'</td><td>'+(a.status==='approved'?'<button class="btn" data-ra-status="suspended" data-ra-user="'+a.user_id+'">Suspend</button>':'<button class="btn f" data-ra-status="approved" data-ra-user="'+a.user_id+'">Approve</button>')+'</td></tr>').join('')+'</table></div></section><section class="rf-card"><h3>Payout requests</h3><div class="rf-scroll"><table class="rf-table"><tr><th>Affiliate</th><th>Amount</th><th>Details</th><th>Status</th><th>Action</th></tr>'+pays.map(p=>'<tr><td>'+esc(p.affiliate_user_id)+'</td><td>'+rupee(p.amount_inr)+'</td><td>'+esc(p.payout_details)+'</td><td>'+esc(p.status)+'</td><td>'+(p.status==='pending'?'<button class="btn f" data-ra-payout="paid" data-ra-id="'+p.id+'">Mark paid</button> <button class="btn" data-ra-payout="rejected" data-ra-id="'+p.id+'">Reject</button>':'—')+'</td></tr>').join('')+'</table></div></section><div id="ra-msg" class="rf-status"></div><a class="btn" href="#affiliate">Affiliate dashboard</a>');
}
async function render(){
 var hash=location.hash.slice(1).split('?')[0];if(hash!=='affiliate'&&hash!=='affiliate-admin')return;
 var root=document.getElementById('app');if(!root)return;
 try{await init();root.innerHTML=hash==='affiliate'?await affiliatePage():await adminPage();bind();}catch(e){root.innerHTML=frame('Affiliate program unavailable','Please refresh and try again.','<div class="rf-status">'+esc(e.message)+'</div>');}
}
async function submitApplication(f,b){
 if(f.dataset.submitting==='1')return;
 var invalid=f.querySelector(':invalid');
 if(invalid){message('Please complete the highlighted required fields before submitting.',true);invalid.focus();return;}
 var channels=Array.from(f.querySelectorAll('[name="promotion_channels"]:checked')).map(x=>x.value);
 if(!channels.length){message('Please select at least one promotion channel.',true);return;}
 var d=Object.fromEntries(new FormData(f).entries());
 if(!f.querySelector('[name="agree"]').checked){message('Please confirm the affiliate guidelines checkbox.',true);return;}
 f.dataset.submitting='1';b.disabled=true;b.textContent='Submitting application…';message('Submitting your application securely…');
 try{
  var r=await client.rpc('roastify_affiliate_submit_application',{p_full_name:d.full_name,p_email:d.email,p_phone:d.phone,p_website:d.website||'',p_primary_platform:d.primary_platform,p_social_handle:d.social_handle||'',p_audience_size:d.audience_size,p_niche:d.niche,p_promotion_channels:channels,p_experience:d.experience,p_marketing_plan:d.marketing_plan});
  if(r.error)throw r.error;
  message('Application submitted successfully. Loading your status…');
  await render();
 }catch(err){
  message('Submission failed: '+(err&&err.message?err.message:String(err)),true);
  f.dataset.submitting='0';b.disabled=false;b.textContent='Submit affiliate application';
 }
}
function bind(){
 var f=document.getElementById('ra-application');
 if(f){
  var submit=f.querySelector('#ra-submit');
  f.addEventListener('submit',function(e){e.preventDefault();submitApplication(f,submit);});
 }
 var edit=document.getElementById('ra-edit');if(edit)edit.onclick=async()=>{var u=await session();var a=await client.from('roastify_affiliates').select('*').eq('user_id',u.id).maybeSingle();var q=await client.from('roastify_affiliate_applications').select('*').eq('user_id',u.id).maybeSingle();document.getElementById('app').innerHTML=applicationForm(u,q.data);bind();};
 var b=document.getElementById('ra-copy');if(b)b.onclick=async()=>{try{await navigator.clipboard.writeText(document.getElementById('ra-link').value);message('Referral link copied.');}catch(e){message('Copy failed. Select and copy the link manually.',true);}};
 var f=document.getElementById('ra-payout');if(f)f.onsubmit=async e=>{e.preventDefault();var d=Object.fromEntries(new FormData(f));var r=await client.rpc('roastify_affiliate_request_payout',{p_amount:Number(d.amount),p_details:d.details});if(r.error)message(r.error.message,true);else await render();};
 document.querySelectorAll('[data-ra-review]').forEach(x=>x.onclick=async()=>{var u=(await session()).id,now=new Date().toISOString(),status=x.dataset.raReview;var q=await client.from('roastify_affiliate_applications').update({status:status,reviewed_at:now,reviewed_by:u}).eq('user_id',x.dataset.raUser);if(q.error){message(q.error.message,true);return;}var a=await client.from('roastify_affiliates').update({status:status==='approved'?'approved':status==='rejected'?'rejected':'pending',reviewed_at:now,reviewed_by:u}).eq('user_id',x.dataset.raUser);if(a.error)message(a.error.message,true);else await render();});
 document.querySelectorAll('[data-ra-status]').forEach(x=>x.onclick=async()=>{var r=await client.from('roastify_affiliates').update({status:x.dataset.raStatus,reviewed_at:new Date().toISOString(),reviewed_by:(await session()).id}).eq('user_id',x.dataset.raUser);if(r.error)message(r.error.message,true);else await render();});
 document.querySelectorAll('[data-ra-payout]').forEach(x=>x.onclick=async()=>{var r=await client.from('roastify_affiliate_payouts').update({status:x.dataset.raPayout,reviewed_at:new Date().toISOString(),reviewed_by:(await session()).id}).eq('id',x.dataset.raId);if(r.error)message(r.error.message,true);else await render();});
}
// Delegate the application click at document level so it survives any panel re-render.
document.addEventListener('click',function(e){
 var button=e.target&&e.target.closest?e.target.closest('#ra-submit'):null;
 if(!button)return;
 var form=button.closest('#ra-application');
 if(!form)return;
 e.preventDefault();
 submitApplication(form,button);
},true);
function addNav(){var n=document.getElementById('links');if(n&&!n.querySelector('a[data-ra-nav]')){var a=document.createElement('a');a.href='#affiliate';a.textContent='Affiliate';a.dataset.raNav='1';n.appendChild(a);}}
async function boot(){await capture();try{await init();await attribute();client.auth.onAuthStateChange(function(event){if(event==='SIGNED_IN')setTimeout(attribute,0);});}catch(e){}addNav();render();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
window.addEventListener('hashchange',function(){addNav();render();});
})();
