function reply(res,status,body){res.statusCode=status;res.setHeader('Content-Type','application/json; charset=utf-8');res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');res.end(JSON.stringify(body));}
function clean(v,max){return String(v||'').trim().slice(0,max);}
function esc(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
module.exports=async function(req,res){
  if(req.method!=='POST'){res.setHeader('Allow','POST');return reply(res,405,{error:'Method not allowed.'});}
  try{
    const key=process.env.BREVO_API_KEY;
    if(!key)return reply(res,503,{error:'Email service is not configured.'});
    const b=req.body||{};
    if(clean(b.website,200))return reply(res,200,{ok:true});
    const name=clean(b.name,120),email=clean(b.email,254),phone=clean(b.phone,40),service=clean(b.service,120),budget=clean(b.budget,80),description=clean(b.description,5000);
    if(name.length<2||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||description.length<10)return reply(res,400,{error:'Please provide a valid name, email and project description.'});
    const details='<p><b>Name:</b> '+esc(name)+'</p><p><b>Email:</b> '+esc(email)+'</p><p><b>Phone:</b> '+esc(phone||'Not provided')+'</p><p><b>Service:</b> '+esc(service)+'</p><p><b>Budget:</b> '+esc(budget)+'</p><p><b>Project details:</b><br>'+esc(description).replace(/\n/g,'<br>')+'</p>';
    const send=async payload=>{const r=await fetch('https://api.brevo.com/v3/smtp/email',{method:'POST',headers:{'api-key':key,'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(payload)});const t=await r.text();if(!r.ok)throw new Error('Brevo rejected the email ('+r.status+'): '+t.slice(0,300));return true;};
    await send({sender:{name:'Roastify',email:'support@theroastify.site'},to:[{email:'support@theroastify.site',name:'Roastify Support'}],replyTo:{email:email,name:name},subject:'New Roastify enquiry: '+service,htmlContent:'<h2>New website enquiry</h2>'+details});
    try{
      await send({sender:{name:'Roastify',email:'support@theroastify.site'},to:[{email:email,name:name}],subject:'We received your enquiry — Roastify',htmlContent:'<p>Hi '+esc(name)+',</p><p>Thank you for contacting Roastify. We have received your enquiry and will reply to you as soon as possible.</p><hr>'+details+'<p>Regards,<br>Roastify Support</p>'});
    }catch(confirmationError){
      console.error('Brevo customer confirmation failed:',confirmationError.message);
      return reply(res,502,{ok:false,error:'Your enquiry reached Roastify, but the confirmation email could not be sent. Please check your email address or contact support@theroastify.site.'});
    }
    return reply(res,200,{ok:true,confirmationSent:true});
  }catch(e){
    console.error('Brevo enquiry delivery failed:',e.message);
    return reply(res,502,{ok:false,error:'We could not send your enquiry right now. Please try again or email support@theroastify.site.'});
  }
};