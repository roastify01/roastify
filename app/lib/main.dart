import 'package:flutter/material.dart';
import 'package:supabase_flutter/supabase_flutter.dart';
import 'screens/auth_screen.dart';
import 'screens/app_home.dart';
const supabaseUrl='https://zgujiegpgbnqxkcctefw.supabase.co';
const supabasePublishableKey='sb_publishable_Jx_gQKvf7Ph3ToclnlZVfA_Kw21EguV';
Future<void> main() async { WidgetsFlutterBinding.ensureInitialized(); await Supabase.initialize(url:supabaseUrl,publishableKey:supabasePublishableKey); runApp(const RoastifyApp()); }
final supabase=Supabase.instance.client;
class RoastifyApp extends StatelessWidget {
 const RoastifyApp({super.key});
 @override Widget build(BuildContext context)=>MaterialApp(title:'ROASTIFY',debugShowCheckedModeBanner:false,theme:ThemeData(brightness:Brightness.dark,scaffoldBackgroundColor:const Color(0xFF090B10),colorScheme:const ColorScheme.dark(primary:Color(0xFFE7B85C),surface:Color(0xFF141923)),useMaterial3:true,inputDecorationTheme:InputDecorationTheme(filled:true,fillColor:const Color(0xFF1C2330),border:OutlineInputBorder(borderRadius:BorderRadius.circular(14),borderSide:BorderSide.none),enabledBorder:OutlineInputBorder(borderRadius:BorderRadius.circular(14),borderSide:const BorderSide(color:Colors.white12)),focusedBorder:OutlineInputBorder(borderRadius:BorderRadius.circular(14),borderSide:const BorderSide(color:Color(0xFFE7B85C))))),home:const AuthGate());
}
class AuthGate extends StatelessWidget {
 const AuthGate({super.key});
 @override Widget build(BuildContext context)=>StreamBuilder<AuthState>(stream:supabase.auth.onAuthStateChange,builder:(context,snapshot)=>supabase.auth.currentSession==null?const AuthScreen():const AppHome());
}
