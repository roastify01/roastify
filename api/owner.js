const crypto = require('crypto');
const COOKIE = 'roastify_owner';
const TTL = 8 * 60 * 60;
const attempts = globalThis.__roastifyOwnerAttempts || (globalThis.__roastifyOwnerAttempts = new Map());
function reply(res, status, body, headers) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  Object.entries(headers || {}).forEach(([k,v]) => res.setHeader(k,v));
  res.end(JSON.stringify(body));
}
function cookie(req) {
  const v = (req.headers.cookie || '').split(';').map(x=>x.trim()).find(x=>x.startsWith(COOKIE+'='));
  return v ? decodeURIComponent(v.slice(COOKIE.length+1)) : '';
}
function mac(s, key) { return crypto.createHmac('sha256', key).update(s).digest('base64url'); }
function session(req) {
  const key = process.env.OWNER_ACCESS_CODE;
  if (!key) return false;
  const p = cookie(req).split('.');
  if (p.length !== 2) return false;
  const expected = Buffer.from(mac(p[0], key)), actual = Buffer.from(p[1]);
  if (expected.length !== actual.length || !crypto.timingSafeEqual(expected, actual)) return false;
  try { return JSON.parse(Buffer.from(p[0], 'base64url').toString()).exp > Date.now(); } catch (_) { return false; }
}
function setSession(res) {
  const payload = Buffer.from(JSON.stringify({exp:Date.now()+TTL*1000})).toString('base64url');
  res.setHeader('Set-Cookie', COOKIE+'='+encodeURIComponent(payload+'.'+mac(payload,process.env.OWNER_ACCESS_CODE))+'; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age='+TTL);
}
async function db(path, method, body) {
  const key=process.env.SUPABASE_SERVICE_ROLE_KEY;
  if(!key) throw new Error('SUPABASE_SERVICE_ROLE_KEY is missing.');
  const base=process.env.SUPABASE_URL || 'https://zgujiegpgbnqxkcctefw.supabase.co';
  const r=await fetch(base+'/rest/v1/'+path,{method:method||'GET',headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json',Prefer:method==='GET'?'count=exact':'return=representation'},body:body===undefined?undefined:JSON.stringify(body)});
  const t=await r.text(); let j; try{j=t?JSON.parse(t):null;}catch(_){j=t;}
  if(!r.ok) throw new Error((j&&j.message)||'Database request failed ('+r.status+').');
  return j;
}
const tables=['profiles','payment_requests','courses','lessons','products','enrollments','orders','activity_logs','affiliate_profiles','affiliate_attributions','affiliate_clicks','affiliate_commissions','affiliate_payout_requests','roastify_affiliates','roastify_referrals','roastify_affiliate_commissions','roastify_affiliate_payouts'];
const editable={profiles:['status'],payment_requests:['status','reviewed_at','admin_note'],courses:['title','slug','description','price_inr','is_free','is_published','sort_order'],products:['title','slug','category','description','price_inr','is_published','asset_path'],orders:['status'],enrollments:['status'],lessons:['title','content','video_url','sort_order','is_preview'],roastify_affiliates:['status','reviewed_at'],roastify_affiliate_commissions:['status'],roastify_affiliate_payouts:['status','admin_note','reviewed_at'],affiliate_profiles:['status','academy_rate','market_rate'],affiliate_payout_requests:['status','reviewed_at']};
const creatable={courses:['title','slug','description','price_inr','is_free','is_published','sort_order'],products:['title','slug','category','description','price_inr','asset_path','is_published'],lessons:['course_id','title','content','video_url','sort_order','is_preview']};
function allowed(v, fields){const o={};fields.forEach(k=>{if(v&&Object.prototype.hasOwnProperty.call(v,k))o[k]=v[k];});if(!Object.keys(o).length)throw new Error('No allowed fields supplied.');return o;}
module.exports=async function(req,res){
  try{
    if(req.headers.origin){try{if(new URL(req.headers.origin).host!==req.headers.host)return reply(res,403,{error:'Origin rejected.'});}catch(_){return reply(res,403,{error:'Origin rejected.'});}}
    const action=req.method==='GET'?String((req.query&&req.query.action)||'session'):String((req.body&&req.body.action)||'');
    if(action==='login'&&req.method==='POST'){
      const key=process.env.OWNER_ACCESS_CODE;
      if(!key||key.length<12)return reply(res,503,{error:'Add OWNER_ACCESS_CODE (at least 12 characters) to Vercel Production.'});
      const ip=String(req.headers['x-forwarded-for']||'unknown').split(',')[0];
      const now=Date.now(),old=attempts.get(ip);
      if(old&&now-old.start<900000&&old.count>=8)return reply(res,429,{error:'Too many attempts. Wait 15 minutes.'});
      if(!old||now-old.start>=900000)attempts.set(ip,{start:now,count:1});else old.count++;
      const a=Buffer.from(String(req.body.code||'')),b=Buffer.from(key);
      if(a.length!==b.length||!crypto.timingSafeEqual(a,b))return reply(res,401,{error:'Incorrect access code.'});
      setSession(res);return reply(res,200,{ok:true});
    }
    if(action==='logout'&&req.method==='POST'){res.setHeader('Set-Cookie',COOKIE+'=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0');return reply(res,200,{ok:true});}
    if(!session(req))return reply(res,401,{error:'Owner session expired. Sign in again.'});
    if(action==='session')return reply(res,200,{authenticated:true});
    if(action==='data'){
      const out=await Promise.all(tables.map(async t=>{try{return [t,await db(t+'?select=*&order=created_at.desc&limit=250')||[]];}catch(e){return [t,[],e.message];}}));
      const data=Object.fromEntries(out.map(x=>[x[0],x[1]]));data.users=data.profiles;data.payments=data.payment_requests;data.activity=data.activity_logs;
      return reply(res,200,{data:data,unavailable:out.filter(x=>x[2]).map(x=>({table:x[0],error:x[2]}))});
    }
    if(action==='update'){
      const t=String(req.body.table||''),id=String(req.body.id||'');
      if(!editable[t]||!id)return reply(res,400,{error:'Invalid table or record ID.'});
      const v=allowed(req.body.values,editable[t]);
      const keyColumn=['roastify_affiliates','affiliate_profiles'].includes(t)?'user_id':'id';
      return reply(res,200,{ok:true,rows:await db(t+'?'+keyColumn+'=eq.'+encodeURIComponent(id),'PATCH',v)});
    }
    if(action==='create'){
      const t=String(req.body.table||'');
      if(!creatable[t])return reply(res,400,{error:'Creation is not enabled for this table.'});
      return reply(res,200,{ok:true,rows:await db(t,'POST',allowed(req.body.values,creatable[t]))});
    }
    return reply(res,404,{error:'Unknown action.'});
  }catch(e){return reply(res,500,{error:e.message||'Server error.'});}
};