import 'package:flutter/material.dart';
import 'package:supabase_flutter/supabase_flutter.dart';
import '../main.dart';
const gold=Color(0xFFE7B85C),muted=Color(0xFF9AA4B5);
class AuthScreen extends StatefulWidget {const AuthScreen({super.key});@override State<AuthScreen> createState()=>_AuthScreenState();}
class _AuthScreenState extends State<AuthScreen>{
 final email=TextEditingController(),password=TextEditingController(),name=TextEditingController(),code=TextEditingController();
 bool register=false,needsCode=false,busy=false,obscure=true;String? notice;bool error=false;
 void show(String v,{bool isError=false}){if(mounted)setState(() { notice=v; error=isError; });}
 Future<void> submit()async{
  final mail=email.text.trim();if(!mail.contains('@'))return show('Enter a valid email address.',isError:true);
  if(password.text.length<8)return show('Password must contain at least 8 characters.',isError:true);
  setState(() { busy=true; notice=null; });
  try{if(register){final r=await supabase.auth.signUp(email:mail,password:password.text,data:{'display_name':name.text.trim()});if(r.session==null){setState(()=>needsCode=true);show('Check your inbox and enter the verification code.');}}else{await supabase.auth.signInWithPassword(email:mail,password:password.text);}}
  on AuthException catch(e){show(e.message,isError:true);}catch(_){show('Connection failed. Please try again.',isError:true);}finally{if(mounted)setState(()=>busy=false);}
 }
 Future<void> verify()async{if(code.text.trim().isEmpty)return show('Enter the code from your email.',isError:true);setState(()=>busy=true);try{await supabase.auth.verifyOTP(email:email.text.trim(),token:code.text.trim(),type:OtpType.signup);}on AuthException catch(e){show(e.message,isError:true);}catch(_){show('Verification failed.',isError:true);}finally{if(mounted)setState(()=>busy=false);}}
 Future<void> reset()async{if(!email.text.contains('@'))return show('Enter your email address first.',isError:true);setState(()=>busy=true);try{await supabase.auth.resetPasswordForEmail(email.text.trim(),redirectTo:'https://theroastify.site/reset-password');show('If registered, a reset email will be sent.');}on AuthException catch(e){show(e.message,isError:true);}catch(_){show('Could not send reset request.',isError:true);}finally{if(mounted)setState(()=>busy=false);}}
 @override void dispose(){email.dispose();password.dispose();name.dispose();code.dispose();super.dispose();}
 @override Widget build(BuildContext context)=>Scaffold(body:SafeArea(child:Center(child:SingleChildScrollView(padding:const EdgeInsets.all(24),child:ConstrainedBox(constraints:const BoxConstraints(maxWidth:440),child:Column(crossAxisAlignment:CrossAxisAlignment.stretch,children:[
  Container(width:58,height:58,alignment:Alignment.center,decoration:BoxDecoration(color:gold,borderRadius:BorderRadius.circular(18)),child:const Text('R',style:TextStyle(color:Color(0xFF090B10),fontSize:38,fontWeight:FontWeight.w900))),
  const SizedBox(height:20),const Text('ROASTIFY',style:TextStyle(fontSize:24,fontWeight:FontWeight.w900,letterSpacing:3)),const SizedBox(height:5),const Text('YOUR AI WORKSPACE',style:TextStyle(color:gold,fontSize:10,letterSpacing:2)),const SizedBox(height:34),
  Text(needsCode?'Verify your email':register?'Create your account':'Welcome back',style:const TextStyle(fontSize:27,fontWeight:FontWeight.w800)),const SizedBox(height:8),const Text('Sign in to continue to your ROASTIFY workspace.',style:TextStyle(color:muted)),const SizedBox(height:22),
  if(register&&!needsCode)TextField(controller:name,decoration:const InputDecoration(labelText:'Your name',prefixIcon:Icon(Icons.person_outline))),if(register&&!needsCode)const SizedBox(height:12),
  TextField(controller:email,enabled:!needsCode,keyboardType:TextInputType.emailAddress,decoration:const InputDecoration(labelText:'Email address',prefixIcon:Icon(Icons.mail_outline))),const SizedBox(height:12),
  if(!needsCode)TextField(controller:password,obscureText:obscure,decoration:InputDecoration(labelText:'Password',prefixIcon:const Icon(Icons.lock_outline),suffixIcon:IconButton(onPressed:()=>setState(()=>obscure=!obscure),icon:Icon(obscure?Icons.visibility_outlined:Icons.visibility_off_outlined)))),
  if(needsCode)TextField(controller:code,keyboardType:TextInputType.number,maxLength:8,decoration:const InputDecoration(labelText:'Email verification code',prefixIcon:Icon(Icons.pin_outlined))),
  if(!register&&!needsCode)Align(alignment:Alignment.centerRight,child:TextButton(onPressed:busy?null:reset,child:const Text('Forgot password?'))),const SizedBox(height:10),
  FilledButton(onPressed:busy?null:needsCode?verify:submit,style:FilledButton.styleFrom(backgroundColor:gold,foregroundColor:const Color(0xFF090B10),padding:const EdgeInsets.symmetric(vertical:16)),child:busy?const SizedBox(width:20,height:20,child:CircularProgressIndicator(strokeWidth:2)):Text(needsCode?'Verify email':register?'Create account':'Sign in')),
  if(needsCode)TextButton(onPressed:busy?null:()=>setState(()=>needsCode=false),child:const Text('Back')),
  if(!needsCode)TextButton(onPressed:busy?null:()=>setState(() { register=!register; notice=null; }),child:Text(register?'Already registered? Sign in':'New to ROASTIFY? Create an account')),
  if(notice!=null)Container(margin:const EdgeInsets.only(top:12),padding:const EdgeInsets.all(13),decoration:BoxDecoration(color:(error?Colors.red:gold).withOpacity(.10),borderRadius:BorderRadius.circular(12)),child:Text(notice!,style:TextStyle(color:error?Colors.red.shade200:gold,fontSize:12))),
  const SizedBox(height:20),const Text('Secure authentication powered by Supabase. Google sign-in requires enabling its provider in the Supabase dashboard.',textAlign:TextAlign.center,style:TextStyle(color:muted,fontSize:10,height:1.5)),
 ]))))));
}
