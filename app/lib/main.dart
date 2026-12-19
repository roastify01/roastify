import 'package:flutter/material.dart';

void main() => runApp(const RoastifyApp());
const bg=Color(0xFF090B10), panel=Color(0xFF141923), gold=Color(0xFFE7B85C), muted=Color(0xFF9AA4B5);

class RoastifyApp extends StatelessWidget {
  const RoastifyApp({super.key});
  @override Widget build(BuildContext context)=>MaterialApp(
    title:'ROASTIFY',debugShowCheckedModeBanner:false,
    theme:ThemeData(brightness:Brightness.dark,scaffoldBackgroundColor:bg,useMaterial3:true,colorScheme:const ColorScheme.dark(primary:gold,surface:panel)),
    home:const AppShell(),
  );
}
class AppShell extends StatefulWidget { const AppShell({super.key}); @override State<AppShell> createState()=>_AppShellState(); }
class _AppShellState extends State<AppShell> {
  int tab=0; String? selectedTool;
  final names=['Home','AI Assistant','Discover tools','My workspace','Account'];
  final icons=[Icons.grid_view_rounded,Icons.auto_awesome,Icons.apps_rounded,Icons.folder_copy_outlined,Icons.person_outline];
  @override Widget build(BuildContext context) {
    final wide=MediaQuery.sizeOf(context).width>=900;
    final Widget page=selectedTool!=null
      ? ToolWorkspace(name:selectedTool!,back:()=>setState(()=>selectedTool=null))
      : switch(tab){0=>HomePage(open:(v)=>setState(()=>selectedTool=v)),1=>const AssistantPage(),2=>ToolsPage(open:(v)=>setState(()=>selectedTool=v)),3=>const WorkspacePage(),_=>const AccountPage()};
    return Scaffold(
      body:SafeArea(child:Row(children:[
        if(wide) Container(width:245,color:panel,padding:const EdgeInsets.all(18),child:Column(crossAxisAlignment:CrossAxisAlignment.start,children:[
          const Brand(),const SizedBox(height:36),const Text('WORKSPACE',style:TextStyle(color:muted,fontSize:10,letterSpacing:1.6)),
          const SizedBox(height:12),
          for(int i=0;i<names.length;i++) ListTile(dense:true,selected:tab==i&&selectedTool==null,selectedTileColor:gold.withOpacity(.13),shape:RoundedRectangleBorder(borderRadius:BorderRadius.circular(12)),leading:Icon(icons[i],color:tab==i&&selectedTool==null?gold:muted),title:Text(names[i],style:const TextStyle(fontSize:13)),onTap:()=>setState(() { tab=i; selectedTool=null; })),
          const Spacer(),const Text('ROASTIFY • APP EDITION',style:TextStyle(color:muted,fontSize:9)),
        ])),
        Expanded(child:Column(children:[
          Container(height:66,padding:const EdgeInsets.symmetric(horizontal:20),decoration:const BoxDecoration(border:Border(bottom:BorderSide(color:Colors.white12))),child:Row(children:[if(!wide)const Brand() else const Text('Your command center',style:TextStyle(color:muted)),const Spacer(),const Icon(Icons.notifications_none,color:muted),const SizedBox(width:14),const CircleAvatar(radius:16,backgroundColor:Color(0xFF302A20),child:Icon(Icons.person,color:gold,size:18))])),
          Expanded(child:AnimatedSwitcher(duration:const Duration(milliseconds:200),child:page)),
        ])),
      ])),
      bottomNavigationBar:wide?null:NavigationBar(selectedIndex:tab,onDestinationSelected:(v)=>setState(() { tab=v; selectedTool=null; }),backgroundColor:panel,indicatorColor:gold.withOpacity(.16),destinations:const[
        NavigationDestination(icon:Icon(Icons.grid_view_rounded),label:'Home'),
        NavigationDestination(icon:Icon(Icons.auto_awesome),label:'Assistant'),
        NavigationDestination(icon:Icon(Icons.apps_rounded),label:'Tools'),
        NavigationDestination(icon:Icon(Icons.folder_copy_outlined),label:'Workspace'),
        NavigationDestination(icon:Icon(Icons.person_outline),label:'Account'),
      ]),
    );
  }
}
class Brand extends StatelessWidget { const Brand({super.key}); @override Widget build(BuildContext context)=>Row(children:[
  Container(width:38,height:38,decoration:BoxDecoration(color:gold,borderRadius:BorderRadius.circular(12)),child:const Center(child:Text('R',style:TextStyle(color:bg,fontSize:25,fontWeight:FontWeight.w900)))),
  const SizedBox(width:10),const Column(crossAxisAlignment:CrossAxisAlignment.start,children:[Text('ROASTIFY',style:TextStyle(fontWeight:FontWeight.w900,letterSpacing:2)),Text('YOUR AI WORKSPACE',style:TextStyle(color:muted,fontSize:8,letterSpacing:1.2))]),
]);}
class Frame extends StatelessWidget { final Widget child; const Frame({required this.child,super.key}); @override Widget build(BuildContext context)=>SingleChildScrollView(padding:const EdgeInsets.all(22),child:Center(child:ConstrainedBox(constraints:const BoxConstraints(maxWidth:1100),child:child))); }
class Heading extends StatelessWidget { final String eyebrow,title,subtitle; const Heading(this.eyebrow,this.title,this.subtitle,{super.key}); @override Widget build(BuildContext context)=>Column(crossAxisAlignment:CrossAxisAlignment.start,children:[
  Text(eyebrow.toUpperCase(),style:const TextStyle(color:gold,fontSize:10,letterSpacing:1.7,fontWeight:FontWeight.bold)),const SizedBox(height:8),
  Text(title,style:const TextStyle(fontSize:29,fontWeight:FontWeight.w800)),const SizedBox(height:7),Text(subtitle,style:const TextStyle(color:muted)),
]);}
class HomePage extends StatelessWidget {
  final ValueChanged<String> open; const HomePage({required this.open,super.key});
  @override Widget build(BuildContext context)=>Frame(child:Column(crossAxisAlignment:CrossAxisAlignment.start,children:[
    const Heading('Your space to create','Think bigger. Get more done.','Welcome to your AI-powered workspace.'),
    const SizedBox(height:22),
    Container(width:double.infinity,padding:const EdgeInsets.all(22),decoration:BoxDecoration(borderRadius:BorderRadius.circular(22),border:Border.all(color:gold.withOpacity(.3)),gradient:const LinearGradient(colors:[Color(0xFF302719),Color(0xFF171B25)])),child:Wrap(alignment:WrapAlignment.spaceBetween,spacing:20,runSpacing:16,children:[
      const SizedBox(width:260,child:Column(crossAxisAlignment:CrossAxisAlignment.start,children:[Text('ROASTIFY AI',style:TextStyle(color:gold,letterSpacing:2,fontSize:10)),SizedBox(height:12),Text('What will you create today?',style:TextStyle(fontSize:25,fontWeight:FontWeight.w800)),SizedBox(height:8),Text('Start with an idea. Build something brilliant.',style:TextStyle(color:muted,fontSize:12))])),
      FilledButton.icon(onPressed:()=>open('AI Chat Assistant'),icon:const Icon(Icons.arrow_forward),label:const Text('Open AI assistant'),style:FilledButton.styleFrom(backgroundColor:gold,foregroundColor:bg)),
    ])),
    const SizedBox(height:25),const Text('QUICK ACCESS',style:TextStyle(color:gold,fontSize:10,letterSpacing:1.6)),
    const SizedBox(height:12),LayoutBuilder(builder:(context,c){final n=c.maxWidth>760?4:c.maxWidth>480?2:1;final data=[('AI Chat Assistant','Chat, brainstorm and plan',Icons.forum_outlined),('Writing Studio','Create and refine content',Icons.edit_note),('Text Summarizer','Extract key points',Icons.subject),('QR Studio','Create QR codes',Icons.qr_code_2)];return GridView.count(shrinkWrap:true,physics:const NeverScrollableScrollPhysics(),crossAxisCount:n,crossAxisSpacing:12,mainAxisSpacing:12,childAspectRatio:n==1?3.3:1.5,children:data.map((d)=>ToolCard(d.$1,d.$2,d.$3,()=>open(d.$1))).toList());}),
  ]));
}
class ToolCard extends StatelessWidget {
  final String title,detail;final IconData icon;final VoidCallback tap;
  const ToolCard(this.title,this.detail,this.icon,this.tap,{super.key});
  @override Widget build(BuildContext context)=>Material(color:panel,borderRadius:BorderRadius.circular(16),child:InkWell(onTap:tap,borderRadius:BorderRadius.circular(16),child:Container(padding:const EdgeInsets.all(15),decoration:BoxDecoration(borderRadius:BorderRadius.circular(16),border:Border.all(color:Colors.white12)),child:Column(crossAxisAlignment:CrossAxisAlignment.start,mainAxisAlignment:MainAxisAlignment.spaceBetween,children:[
    Icon(icon,color:gold,size:26),Column(crossAxisAlignment:CrossAxisAlignment.start,children:[Text(title,style:const TextStyle(fontWeight:FontWeight.bold,fontSize:13)),const SizedBox(height:4),Text(detail,style:const TextStyle(color:muted,fontSize:10))]),
  ]))));
}
class ToolsPage extends StatefulWidget { final ValueChanged<String> open; const ToolsPage({required this.open,super.key}); @override State<ToolsPage> createState()=>_ToolsPageState(); }
class _ToolsPageState extends State<ToolsPage>{
  final search=TextEditingController();String category='All';
  final data=[('AI Chat Assistant','AI & productivity',Icons.forum,'Chat and brainstorm'),('Writing Studio','Content creation',Icons.edit,'Draft and polish text'),('Text Summarizer','AI & productivity',Icons.subject,'Extract key points'),('QR Studio','Business tools',Icons.qr_code,'Create QR codes'),('Caption Generator','Content creation',Icons.campaign,'Social captions'),('Email Writer','Business tools',Icons.mail,'Professional emails'),('Idea Generator','AI & productivity',Icons.lightbulb,'Explore ideas'),('Resume Assistant','Career tools',Icons.badge,'Improve CV content')];
  @override Widget build(BuildContext context){final found=data.where((e)=>(category=='All'||e.$2==category)&&(e.$1+' '+e.$4).toLowerCase().contains(search.text.toLowerCase())).toList();return Frame(child:Column(crossAxisAlignment:CrossAxisAlignment.start,children:[
    const Heading('Tool library','Discover tools','Focused workspaces for your everyday tasks.'),
    const SizedBox(height:18),TextField(controller:search,onChanged:(_)=>setState((){}),decoration:const InputDecoration(prefixIcon:Icon(Icons.search),hintText:'Search tools...')),
    const SizedBox(height:12),Wrap(spacing:7,children:['All','AI & productivity','Content creation','Business tools','Career tools'].map((v)=>ChoiceChip(label:Text(v),selected:category==v,onSelected:(_)=>setState(()=>category=v),selectedColor:gold.withOpacity(.2))).toList()),
    const SizedBox(height:16),LayoutBuilder(builder:(context,c){final n=c.maxWidth>850?3:c.maxWidth>520?2:1;return GridView.count(shrinkWrap:true,physics:const NeverScrollableScrollPhysics(),crossAxisCount:n,crossAxisSpacing:12,mainAxisSpacing:12,childAspectRatio:n==1?3.2:1.6,children:found.map((e)=>ToolCard(e.$1,e.$4,e.$3,()=>widget.open(e.$1))).toList());}),
    if(found.isEmpty)const Text('No matching tools found.',style:TextStyle(color:muted)),
  ]));}
}
class ToolWorkspace extends StatefulWidget {final String name;final VoidCallback back;const ToolWorkspace({required this.name,required this.back,super.key});@override State<ToolWorkspace> createState()=>_ToolWorkspaceState();}
class _ToolWorkspaceState extends State<ToolWorkspace>{
  final input=TextEditingController();String? message;
  @override Widget build(BuildContext context)=>Frame(child:Column(crossAxisAlignment:CrossAxisAlignment.start,children:[
    TextButton.icon(onPressed:widget.back,icon:const Icon(Icons.arrow_back),label:const Text('Back to tools')),
    const Heading('Dedicated tool workspace','', 'A focused app workspace, not a website page.'),
    Text(widget.name,style:const TextStyle(fontSize:24,fontWeight:FontWeight.bold)),const SizedBox(height:18),
    Container(padding:const EdgeInsets.all(18),decoration:BoxDecoration(color:panel,borderRadius:BorderRadius.circular(18),border:Border.all(color:Colors.white12)),child:Column(crossAxisAlignment:CrossAxisAlignment.start,children:[
      const Text('YOUR INPUT',style:TextStyle(color:gold,fontSize:10,letterSpacing:1.5)),const SizedBox(height:12),
      TextField(controller:input,minLines:5,maxLines:8,decoration:const InputDecoration(hintText:'Describe what you want to create...')),
      const SizedBox(height:12),FilledButton.icon(onPressed:()=>setState(()=>message=input.text.trim().isEmpty?'Please enter some text first.':'Input captured. Secure AI backend connection is required for live generation.'),icon:const Icon(Icons.auto_awesome),label:const Text('Generate'),style:FilledButton.styleFrom(backgroundColor:gold,foregroundColor:bg)),
      if(message!=null)Padding(padding:const EdgeInsets.only(top:12),child:Text(message!,style:const TextStyle(color:gold,fontSize:12))),
    ])),
  ]));}
}
class AssistantPage extends StatelessWidget {const AssistantPage({super.key});@override Widget build(BuildContext context)=>const Frame(child:Column(crossAxisAlignment:CrossAxisAlignment.start,children:[Heading('ROASTIFY AI','AI Assistant','A dedicated conversation space for questions, ideas and planning.'),SizedBox(height:22),InfoPanel(Icons.forum,'Your next idea starts here','The chat panel is designed. Connect a secure AI service before live responses are enabled.') ]));}
class WorkspacePage extends StatelessWidget {const WorkspacePage({super.key});@override Widget build(BuildContext context)=>const Frame(child:Column(crossAxisAlignment:CrossAxisAlignment.start,children:[Heading('Personal space','My workspace','Your saved work and recent activity.'),SizedBox(height:22),InfoPanel(Icons.bookmark_border,'Nothing saved yet','Saved projects and history will appear after account and database integration.') ]));}
class AccountPage extends StatelessWidget {const AccountPage({super.key});@override Widget build(BuildContext context)=>const Frame(child:Column(crossAxisAlignment:CrossAxisAlignment.start,children:[Heading('Profile & preferences','Account','Manage your ROASTIFY identity and preferences.'),SizedBox(height:18),InfoPanel(Icons.person_outline,'Your ROASTIFY account','Connect your existing Supabase Auth project for sign-in and profile management.'),SizedBox(height:12),InfoPanel(Icons.shield_outlined,'Security & privacy','Sessions and account protection.'),SizedBox(height:12),InfoPanel(Icons.workspace_premium_outlined,'Plan & billing','Subscription and billing controls.'),SizedBox(height:12),InfoPanel(Icons.notifications_none,'Notifications','Notification preferences.') ]));}
class InfoPanel extends StatelessWidget {final IconData icon;final String title,detail;const InfoPanel(this.icon,this.title,this.detail,{super.key});@override Widget build(BuildContext context)=>Container(width:double.infinity,padding:const EdgeInsets.all(20),decoration:BoxDecoration(color:panel,borderRadius:BorderRadius.circular(17),border:Border.all(color:Colors.white12)),child:Row(children:[Icon(icon,color:gold,size:27),const SizedBox(width:15),Expanded(child:Column(crossAxisAlignment:CrossAxisAlignment.start,children:[Text(title,style:const TextStyle(fontWeight:FontWeight.bold)),const SizedBox(height:5),Text(detail,style:const TextStyle(color:muted,fontSize:11,height:1.5))]))]));}
