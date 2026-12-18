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
async function affiliatePage(){
 var u=await session();
 if(!u)return frame('Become a Roastify affiliate','Earn commissions by recommending Roastify courses and products.','<div class="rf-card"><p>Sign in or create a Roastify account first. Your referral will be remembered when you sign in.</p><a class="btn f" href="#account">Sign in / Create account</a></div>');
 var q=await client.from('roastify_affiliates').select('*').eq('user_id',u.id).maybeSingle();
 if(q.error)return frame('Affiliate dashboard unavailable','We could not load your affiliate profile.','<div class="rf-status rf-danger">'+esc(q.error.message)+'</div>');\n var a=q.data;
 if(!a)return frame('Join the affiliate program','Apply to promote Roastify. Applications are reviewed by our team.','<div class="rf-card"><h3>Commission rates</h3><p>Academy courses: <b>20%</b></p><p>Market products: <b>15%</b></p><button class="btn f" id="ra-apply">Apply to become an affiliate</button><div id="ra-msg" class="rf-status"></div></div>');
 if(a.status!=='approved')return frame('Affiliate application','Your application status: '+a.status+'.','<div class="rf-card"><h3>What happens next?</h3><p>Once approved, your unique referral link and earnings dashboard will become available here.</p><div id="ra-msg" class="rf-status"></div></div>');
 var results=await Promise.all([
 client.from('roastify_referrals').select('id',{count:'exact',head:true}).eq('affiliate_user_id',u.id),
 client.from('roastify_affiliate_commissions').select('*').eq('affiliate_user_id',u.id).order('created_at',{ascending:false}).limit(100),
 client.from('roastify_affiliate_payouts').select('*').eq('affiliate_user_id',u.id).order('created_at',{ascending:false}).limit(50)
 ]);
 var failed=results.find(function(x){return x.error;});if(failed)return frame('Affiliate dashboard unavailable','We could not load your affiliate activity.','<div class="rf-status rf-danger">'+esc(failed.error.message)+'</div>');\n var commissions=results[1].data||[],payouts=results[2].data||[];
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
 var r=await Promise.all([client.from('roastify_affiliates').select('*').order('created_at',{ascending:false}),client.from('roastify_affiliate_payouts').select('*').order('created_at',{ascending:false})]);
 var failed=r.find(function(x){return x.error;});if(failed)return frame('Affiliate controls unavailable','We could not load the affiliate administration data.','<div class="rf-status rf-danger">'+esc(failed.error.message)+'</div>');\n var aff=r[0].data||[],pays=r[1].data||[];
 return frame('Affiliate administration','Approve affiliates and review payout requests.','<section class="rf-card"><h3>Affiliate applications</h3><div class="rf-scroll"><table class="rf-table"><tr><th>User</th><th>Code</th><th>Status</th><th>Clicks</th><th>Action</th></tr>'+aff.map(a=>'<tr><td>'+esc(a.user_id)+'</td><td>'+esc(a.referral_code)+'</td><td>'+esc(a.status)+'</td><td>'+Number(a.click_count||0)+'</td><td>'+(a.status==='approved'?'<button class="btn" data-ra-status="suspended" data-ra-user="'+a.user_id+'">Suspend</button>':'<button class="btn f" data-ra-status="approved" data-ra-user="'+a.user_id+'">Approve</button> <button class="btn" data-ra-status="rejected" data-ra-user="'+a.user_id+'">Reject</button>')+'</td></tr>').join('')+'</table></div></section><section class="rf-card"><h3>Payout requests</h3><div class="rf-scroll"><table class="rf-table"><tr><th>Affiliate</th><th>Amount</th><th>Details</th><th>Status</th><th>Action</th></tr>'+pays.map(p=>'<tr><td>'+esc(p.affiliate_user_id)+'</td><td>'+rupee(p.amount_inr)+'</td><td>'+esc(p.payout_details)+'</td><td>'+esc(p.status)+'</td><td>'+(p.status==='pending'?'<button class="btn f" data-ra-payout="paid" data-ra-id="'+p.id+'">Mark paid</button> <button class="btn" data-ra-payout="rejected" data-ra-id="'+p.id+'">Reject</button>':'—')+'</td></tr>').join('')+'</table></div></section><div id="ra-msg" class="rf-status"></div><a class="btn" href="#affiliate">Affiliate dashboard</a>');
}
async function render(){
 var hash=location.hash.slice(1).split('?')[0];if(hash!=='affiliate'&&hash!=='affiliate-admin')return;
 var root=document.getElementById('app');if(!root)return;
 try{await init();root.innerHTML=hash==='affiliate'?await affiliatePage():await adminPage();bind();}catch(e){root.innerHTML=frame('Affiliate program unavailable','Please refresh and try again.','<div class="rf-status">'+esc(e.message)+'</div>');}
}
function bind(){
 var b=document.getElementById('ra-apply');if(b)b.onclick=async()=>{b.disabled=true;var r=await client.rpc('roastify_affiliate_apply');if(r.error)message(r.error.message,true);else await render();};
 b=document.getElementById('ra-copy');if(b)b.onclick=async()=>{try{await navigator.clipboard.writeText(document.getElementById('ra-link').value);message('Referral link copied.');}catch(e){message('Copy failed. Select and copy the link manually.',true);}};
 var f=document.getElementById('ra-payout');if(f)f.onsubmit=async e=>{e.preventDefault();var d=Object.fromEntries(new FormData(f));var r=await client.rpc('roastify_affiliate_request_payout',{p_amount:Number(d.amount),p_details:d.details});if(r.error)message(r.error.message,true);else await render();};
 document.querySelectorAll('[data-ra-status]').forEach(x=>x.onclick=async()=>{var r=await client.from('roastify_affiliates').update({status:x.dataset.raStatus,reviewed_at:new Date().toISOString(),reviewed_by:(await session()).id}).eq('user_id',x.dataset.raUser);if(r.error)message(r.error.message,true);else await render();});
 document.querySelectorAll('[data-ra-payout]').forEach(x=>x.onclick=async()=>{var r=await client.from('roastify_affiliate_payouts').update({status:x.dataset.raPayout,reviewed_at:new Date().toISOString(),reviewed_by:(await session()).id}).eq('id',x.dataset.raId);if(r.error)message(r.error.message,true);else await render();});
}
function addNav(){var n=document.getElementById('links');if(n&&!n.querySelector('a[data-ra-nav]')){var a=document.createElement('a');a.href='#affiliate';a.textContent='Affiliate';a.dataset.raNav='1';n.appendChild(a);}}
async function boot(){await capture();try{await init();await attribute();client.auth.onAuthStateChange(function(event){if(event==='SIGNED_IN')setTimeout(attribute,0);});}catch(e){}addNav();render();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
window.addEventListener('hashchange',function(){addNav();render();});
})();
