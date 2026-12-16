/* Roastify Market, QR Studio, Academy and leadership pages.
   Static-site features are intentionally honest: secure commerce and user accounts
   require a separately deployed backend and are not simulated here. */
(function(){
  'use strict';
  const safe = value => String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const readStore = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch (_) { return fallback; } };
  const writeStore = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) {} };

  const products = [
    {name:'Basic HTML Template',category:'Website templates',price:99,usd:'$1.99',desc:'A clean starter website template for personal and small business projects.'},
    {name:'Premium HTML Template',category:'Website templates',price:299,usd:'$4.99',desc:'A more complete template with polished sections and responsive layouts.'},
    {name:'Portfolio Template',category:'Portfolio',price:149,usd:'$2.99',desc:'Present projects, skills and contact details in a focused portfolio.'},
    {name:'Resume Template',category:'Resume & CV',price:49,usd:'$0.99',desc:'An editable resume layout designed for clear, readable applications.'},
    {name:'Business Proposal Template',category:'Business',price:99,usd:'$1.99',desc:'A structured proposal document for presenting a service or project.'},
    {name:'Social Media Design Pack',category:'Design',price:149,usd:'$2.99',desc:'Reusable social post layouts for consistent brand communication.'},
    {name:'Presentation Templates',category:'Presentation',price:99,usd:'$1.99',desc:'Presentation layouts for pitches, lessons and business updates.'},
    {name:'Notion Template Pack',category:'Productivity',price:99,usd:'$1.99',desc:'Organize tasks, notes and simple workflows in Notion.'},
    {name:'UI/UX Starter Kit',category:'Design',price:199,usd:'$3.99',desc:'Reusable interface components and page patterns for product design.'},
    {name:'E-book & Digital Guide',category:'Learning',price:49,usd:'$0.99–$3.99',desc:'Practical digital reading material and step-by-step guides.'},
    {name:'Premium Website Bundle',category:'Bundles',price:499,usd:'$8.99',desc:'A curated collection of premium website resources.'},
    {name:'Ultimate Digital Bundle',category:'Bundles',price:999,usd:'$16.99',desc:'A larger collection of digital business and design resources.'}
  ];
  const chapters = [
    ['How the Web Works','Understand the browser, server, DNS, HTTP and the request-response cycle. A website begins when a person enters a domain: DNS resolves the name to an address, the browser requests resources, and the server returns HTML, CSS, JavaScript and media. The browser parses HTML into the DOM, applies CSS, executes scripts and paints the page. Learn the difference between a static site, a dynamic application and an API-backed product.','Draw the journey from typing a URL to seeing a page. Label DNS, browser, server, HTTP request and response.','Create a simple animated explainer: a browser requests a page, DNS finds the server, and HTML/CSS/JS return to the browser.'],
    ['Tools and Your First Project','Install a code editor, a modern browser and a local development environment. Learn how folders, files and extensions work. Create an index.html file and open it in a browser. Use developer tools to inspect elements, view console messages and diagnose missing files. Keep project names descriptive and save work in version control so changes can be reviewed and recovered.','Create a project folder with index.html, styles.css and script.js. Open it locally and inspect it with browser developer tools.','Produce a screen-recorded walkthrough showing project setup, folder structure and the first page loading locally.'],
    ['HTML Document Structure','HTML gives content meaning and structure. Learn doctype, html, head, body, metadata, headings, paragraphs, links, images and lists. Use semantic elements such as header, nav, main, section, article and footer so assistive technology and search engines can understand the page. Keep heading levels logical and provide descriptive alternative text for meaningful images.','Build a semantic one-page profile with a header, navigation, main content, two sections and a footer.','Create a visual lesson explaining how semantic HTML elements form the outline of a page.'],
    ['Links, Images and Accessible Content','Use anchors for navigation and buttons for actions. Add images with useful alt text, specify dimensions where possible and choose formats that balance quality and file size. Learn relative and absolute paths, internal page anchors and safe external links. Accessible content also needs readable contrast, clear labels and keyboard-friendly controls.','Create a gallery with descriptive alt text and a navigation menu that links to page sections.','Show examples of accessible versus inaccessible links, image descriptions and form labels.'],
    ['CSS Foundations and the Cascade','CSS controls presentation. Learn selectors, declarations, inheritance, specificity and the cascade. Use classes for reusable styling and avoid excessive ID selectors. Understand the box model: content, padding, border and margin. Use consistent spacing, a small design-token palette and readable typography rather than styling each element independently.','Style your profile page with a color palette, type scale, spacing system and reusable card class.','Create a motion graphic showing how selector specificity and the cascade determine the final style.'],
    ['Layout with Flexbox and Grid','Flexbox is suited to one-dimensional alignment and distribution; Grid handles two-dimensional rows and columns. Learn gap, alignment, wrapping, grid templates, minmax and responsive auto-fit patterns. Avoid fixed widths that break on small screens. Build layouts that can grow as content changes and test them at multiple viewport sizes.','Build a responsive services section: cards should flow from one column on mobile to multiple columns on wider screens.','Produce a comparison animation showing the same layout solved with Flexbox and CSS Grid.'],
    ['Responsive Design','Responsive design adapts content to the device and user context. Start with a mobile-friendly layout, use fluid widths and relative units, and add media queries only when the content needs a change. Test navigation, touch targets, text wrapping, images and forms at narrow widths. Consider reduced-motion preferences and avoid hover-only interactions.','Make the page usable at 360px, 768px and desktop widths. Record the layout decisions you made.','Create a before-and-after walkthrough of a desktop-only layout becoming responsive.'],
    ['JavaScript Fundamentals','JavaScript adds behaviour. Learn variables, constants, strings, numbers, booleans, arrays, objects, operators, conditions and loops. Use functions to name reusable operations. Prefer const by default and let when reassignment is needed. Understand scope and avoid global variables that can accidentally conflict with other scripts.','Write a small price calculator that reads two numbers, validates them and displays a total.','Create a narrated code walkthrough explaining variables, conditions, loops and functions with a tiny calculator example.'],
    ['DOM, Events and Forms','The Document Object Model represents the page as objects that JavaScript can read and change. Select elements, update text, create nodes and listen for events. Forms need labels, clear validation messages and server-side validation when data is submitted. Never assume client-side checks are a security boundary. Prevent duplicate submissions and give users visible feedback.','Build a contact form with required fields, email format checks and accessible error messages.','Show a form submission from input event to validation feedback, including a rejected invalid email.'],
    ['Working with APIs and JSON','An API lets software exchange data. Learn JSON objects and arrays, HTTP methods, status codes, headers and fetch. Handle loading, success, empty and error states. Do not expose private keys in browser JavaScript. Public endpoints are not a substitute for authorization; sensitive operations belong on a trusted server.','Fetch a public sample JSON endpoint and render a list with loading and error states.','Create an explainer of a frontend request, JSON response and the states a user sees.'],
    ['Git and GitHub Workflow','Version control records changes over time. Learn repositories, commits, branches, remotes and pull requests. Make small commits with clear messages. Work on a feature branch, review the diff and test before merging. Never commit passwords, API secrets, private keys or customer data. Use environment variables and secret storage for credentials.','Create a branch, make a small change, commit it and open a pull request for review.','Produce a workflow animation: branch, edit, commit, pull request, review and merge.'],
    ['Performance and Search Basics','Performance improves when pages ship less code, optimize images, avoid unnecessary scripts and load noncritical resources thoughtfully. Use meaningful titles and descriptions, semantic headings, descriptive links and clean URLs. Check keyboard access, contrast, image alternatives and page behaviour with browser tools. Measure before optimizing instead of guessing.','Audit your page for oversized images, unused scripts, missing metadata and keyboard-navigation issues.','Create a performance checklist video with a page-load waterfall and examples of simple improvements.'],
    ['Security and Privacy Essentials','Treat all user input as untrusted. Escape output, validate data on the server, use HTTPS and keep dependencies updated. Authentication identifies a user; authorization decides what that user may do. Store passwords only with established password-hashing systems on a backend. Keep secrets out of source code. Collect only necessary personal data and explain how it is used.','Write a security checklist for a contact form and mark which checks must happen on the server.','Create a threat-awareness explainer covering exposed API keys, unsafe input and missing authorization.'],
    ['Deployment and Domains','Deployment makes a project available to visitors. Learn hosting, build output, DNS records, HTTPS certificates and environment configuration. A static host can serve HTML, CSS and JavaScript but cannot securely run private payment logic or database operations by itself. Verify the production URL, test navigation and forms, and keep a rollback path.','Deploy a static sample site, connect a test domain and verify HTTPS and mobile navigation.','Produce a deployment walkthrough from a local folder to a live static hosting URL.'],
    ['Capstone: Build and Launch a Website','Bring the skills together. Plan the audience and goal, write a sitemap, sketch key screens, build semantic markup, create a responsive design, add JavaScript interactions, test accessibility and performance, then deploy. Document what is complete, what depends on external services and what should be improved next. A professional launch is a tested release, not just a page that looks finished.','Create and publish a responsive business website with Home, About, Services and Contact sections. Submit a short README describing decisions and limitations.','Create a final project showcase with a narrated tour of the site, its responsive behaviour, code structure and launch checklist.']
  ];
  const coursePrice = [
    ['Beginner Python','₹99','$1.99'],['Web Development','₹299','$4.99'],['JavaScript','₹399','$6.99'],
    ['AI Development','₹499','$8.99'],['App Development','₹599','$9.99'],['Advanced Programming','₹799','$12.99'],
    ['Complete Web Development Bundle','₹999','$16.99'],['Complete AI Learning Bundle','₹1,499','$24.99']
  ];

  function leadershipPage(){
    return '<div class="wrap"><div class="eco-kicker">People behind the mission</div><h1>Founder &amp; Leadership</h1><p class="eco-intro">Roastify is built around a simple ambition: turn useful ideas into thoughtful digital products, tools and learning experiences.</p><div class="eco-two-col"><article class="eco-card"><div class="eco-founder-role">Founder</div><h2>ANSH YADAV</h2><p>Founder of Roastify. Sets the founding vision, long-term direction and the principles behind the company’s products and services.</p><span class="eco-pill">Vision</span><span class="eco-pill">Company direction</span></article><article class="eco-card"><div class="eco-founder-role">Chief Executive Officer</div><h2>SAKSHAM MISHRA</h2><p>CEO of Roastify. Leads execution, operations and the coordination needed to turn the company’s plans into reliable customer experiences.</p><span class="eco-pill">Execution</span><span class="eco-pill">Operations</span></article></div><div class="eco-notice">Leadership descriptions are intentionally limited to the roles supplied by Roastify; no unverified biographies or credentials are claimed.</div></div>';
  }

  function marketPage(){
    const cart = readStore('roastify-market-cart',[]);
    const categories = ['All'].concat(Array.from(new Set(products.map(p=>p.category))));
    return '<div class="wrap"><div class="eco-kicker">Digital goods</div><h1>Roastify Market</h1><p class="eco-intro">Discover templates, design resources and practical digital downloads. Prices are the requested launch prices; checkout and protected delivery will be enabled after the secure commerce backend is deployed.</p><div class="eco-cart"><strong>Your enquiry cart</strong><p id="eco-cart-summary">'+(cart.length ? cart.length+' item(s) selected.' : 'Your cart is empty.')+'</p><button class="btn" id="eco-cart-clear" type="button">Clear cart</button><button class="btn f" id="eco-cart-enquire" type="button">Send purchase enquiry</button></div><div class="eco-field eco-search"><label for="eco-market-search">Search products</label><input id="eco-market-search" type="search" placeholder="Search templates, guides, UI kits..."></div><div class="chips" id="eco-market-cats">'+categories.map(c=>'<button type="button" class="chip '+(c==='All'?'on':'')+'" data-market-cat="'+safe(c)+'">'+safe(c)+'</button>').join('')+'</div><div class="grid" id="eco-market-grid">'+products.map((p,i)=>'<article class="eco-card" data-market-product="'+i+'" data-market-category="'+safe(p.category)+'"><span class="eco-pill">'+safe(p.category)+'</span><h3>'+safe(p.name)+'</h3><p>'+safe(p.desc)+'</p><div class="eco-product-price">'+safe('₹'+p.price)+' <small class="eco-muted">/ '+safe(p.usd)+'</small></div><button class="btn f" type="button" data-market-add="'+i+'">Add to enquiry cart</button></article>').join('')+'</div><div class="eco-notice"><strong>Secure purchase status:</strong> This catalogue and enquiry cart work in the browser. To purchase, send an enquiry. Roastify will confirm the amount and email you its UPI QR code. Pay only after receiving the QR from roastify01@gmail.com, then reply with your UTR/reference number. Orders are confirmed manually after payment verification.</div></div>';
  }

  function qrPage(){
    return '<div class="wrap"><div class="eco-kicker">Create a code</div><h1>Roastify QR Studio</h1><p class="eco-intro">Generate downloadable static QR codes in your browser. Static QR destinations cannot be edited after printing and do not provide scan analytics.</p><div class="eco-two-col"><section class="eco-card"><h3>QR content</h3><div class="eco-field"><label for="eco-qr-type">QR type</label><select id="eco-qr-type"><option value="url">Website URL</option><option value="text">Plain text</option><option value="email">Email</option><option value="phone">Phone number</option><option value="wifi">Wi-Fi network</option></select></div><div class="eco-field"><label for="eco-qr-value">Content</label><input id="eco-qr-value" type="text" placeholder="https://example.com"></div><div id="eco-wifi-fields" hidden><div class="eco-field"><label for="eco-wifi-name">Wi-Fi network name</label><input id="eco-wifi-name" type="text"></div><div class="eco-field"><label for="eco-wifi-pass">Wi-Fi password</label><input id="eco-wifi-pass" type="text"></div><div class="eco-field"><label for="eco-wifi-security">Security</label><select id="eco-wifi-security"><option>WPA</option><option>WEP</option><option>nopass</option></select></div></div><div class="eco-field"><label for="eco-qr-dark">Foreground colour</label><input id="eco-qr-dark" type="color" value="#111111"></div><div class="eco-field"><label for="eco-qr-light">Background colour</label><input id="eco-qr-light" type="color" value="#ffffff"></div><button class="btn f" type="button" id="eco-qr-generate">Generate QR code</button><div id="eco-qr-error" class="err" role="status"></div></section><section class="eco-card"><h3>Live output</h3><div class="eco-qr-output" id="eco-qr-output"><p style="color:#333">Your QR code will appear here.</p></div><div class="eco-actions"><button class="btn" type="button" id="eco-qr-download" disabled>Download PNG</button></div></section></div><div class="eco-notice">Static QR generation is available without an account. Dynamic redirects, editable destinations, scan analytics, subscriptions and team management require the backend described in the project requirements and are not represented as active features here.</div></div>';
  }

  function academyPage(){
    const done = readStore('roastify-academy-web-basics-progress',[]);
    const pct = Math.round(done.length / chapters.length * 100);
    return '<div class="wrap"><div class="eco-kicker">Learn by building</div><h1>Roastify Academy</h1><p class="eco-intro">A structured, beginner-friendly Web Development Masterclass. Work through 15 chapters, practise each concept and track your reading progress on this device.</p><div class="eco-two-col"><article class="eco-card"><h3>Web Development Masterclass</h3><p>From how the web works to building and launching a responsive business website.</p><span class="eco-pill">Beginner to intermediate</span><span class="eco-pill">15 chapters</span><span class="eco-pill">Text lessons + video plans</span><p><strong>Course price:</strong> ₹299 / $4.99</p><a class="btn f" href="mailto:roastify01@gmail.com?subject=Roastify%20Academy%20enrolment%20request&body=Hello%20Roastify%2C%20I%20want%20to%20enrol%20in%20the%20Web%20Development%20Masterclass.%20Please%20confirm%20the%20fee%20and%20email%20me%20your%20UPI%20QR%20code.">Request UPI QR by email</a><p class="eco-muted">To enrol, email roastify01@gmail.com with the course name. Roastify will reply with the confirmed fee and UPI QR code. After paying, email your UTR/reference number; enrolment is confirmed manually after verification.</p></article><article class="eco-card"><h3>Your progress</h3><div class="eco-stat">'+done.length+' / '+chapters.length+'</div><p>Chapters completed</p><div class="eco-progress"><span style="width:'+pct+'%"></span></div><p>'+pct+'% complete on this browser</p><button class="btn" id="eco-progress-reset" type="button">Reset progress</button></article></div><section><h2>Course chapters</h2><p>Each chapter includes a detailed lesson, a practical task and an AI-video-ready script/visual brief. Use “Save as PDF” to print a chapter or the complete course to PDF from your browser.</p><div class="eco-actions"><button class="btn f" id="eco-course-pdf" type="button">Save complete course as PDF</button></div><div id="eco-chapters">'+chapters.map((c,i)=>'<details class="eco-chapter" '+(i===0?'open':'')+'><summary>Chapter '+(i+1)+': '+safe(c[0])+' '+(done.includes(i)?'✓':'')+'</summary><div><h3>What you will learn</h3><p>'+safe(c[1])+'</p><div class="eco-task"><strong>Practical assignment</strong><p>'+safe(c[2])+'</p></div><div class="eco-video-script"><strong>AI video lesson brief</strong><p>'+safe(c[3])+'</p><p class="eco-muted">Production script and visual direction only. No rendered video is hosted yet; add an authorized video URL when video hosting is configured.</p></div><div class="eco-actions"><button class="btn" type="button" data-eco-complete="'+i+'">'+(done.includes(i)?'Mark incomplete':'Mark completed')+'</button><button class="btn" type="button" data-eco-pdf="'+i+'">Save chapter as PDF</button></div></div></details>').join('')+'</div></section><section><h2>Other launch courses</h2><div class="grid">'+coursePrice.map(c=>'<article class="eco-card"><h3>'+safe(c[0])+'</h3><div class="eco-product-price">'+safe(c[1])+' <small class="eco-muted">/ '+safe(c[2])+'</small></div><p class="eco-muted">Course catalogue entry. Full lesson content and enrolment will be published after instructor/admin tools are ready.</p></article>').join('')+'</div></section><div class="eco-notice"><strong>Learning platform status:</strong> The 15-chapter text course, local progress tracking and print-to-PDF materials are available in this static release. Student accounts, paid enrolments, protected PDFs, quizzes, verified certificates, external instructors and hosted AI videos still need backend services and authorized media assets.</div></div>';
  }

  function printCourse(index){
    const chosen = index === null ? chapters : [chapters[index]];
    const title = index === null ? 'Roastify Academy — Web Development Masterclass' : 'Chapter '+(index+1)+': '+chapters[index][0];
    const body = chosen.map((c,i)=>'<section><h2>'+safe(index===null?'Chapter '+(i+1)+': '+c[0]:c[0])+'</h2><h3>Lesson</h3><p>'+safe(c[1])+'</p><h3>Practical assignment</h3><p>'+safe(c[2])+'</p><h3>AI video script and visual brief</h3><p>'+safe(c[3])+'</p></section>').join('');
    const win = window.open('','_blank');
    if(!win){alert('Please allow pop-ups to print this course as a PDF.');return;}
    win.document.write('<!doctype html><html><head><meta charset="utf-8"><title>'+safe(title)+'</title><style>body{font:15px/1.65 Arial,sans-serif;max-width:850px;margin:40px auto;padding:0 24px;color:#171717}h1,h2{color:#8a6814}section{page-break-inside:avoid;border-bottom:1px solid #ddd;padding:20px 0}h2{font-size:22px}h3{font-size:16px;margin-bottom:4px}@media print{body{margin:15mm auto}}</style></head><body><h1>'+safe(title)+'</h1><p>ROASTIFY ACADEMY · Ideas into digital reality.</p>'+body+'<script>window.onload=function(){window.print()}<\/script></body></html>');
    win.document.close();
  }

  function loadQrLibrary(callback){
    if(window.QRCode){callback();return;}
    if(document.getElementById('eco-qrcode-lib')){document.getElementById('eco-qrcode-lib').addEventListener('load',callback,{once:true});return;}
    const s=document.createElement('script');s.id='eco-qrcode-lib';s.src='https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';s.onload=callback;s.onerror=()=>{const e=document.getElementById('eco-qr-error');if(e)e.textContent='QR library could not load. Check your connection and try again.';};document.head.appendChild(s);
  }

  function bindEco(){
    const marketGrid=document.getElementById('eco-market-grid');
    if(marketGrid && !marketGrid.dataset.bound){
      marketGrid.dataset.bound='1';
      const apply=()=>{
        const q=(document.getElementById('eco-market-search').value||'').toLowerCase();
        const active=document.querySelector('[data-market-cat].on');
        const cat=active?active.dataset.marketCat:'All';
        marketGrid.querySelectorAll('[data-market-product]').forEach(card=>{
          const p=products[Number(card.dataset.marketProduct)];
          card.hidden=!(p.name.toLowerCase().includes(q)||p.desc.toLowerCase().includes(q)||p.category.toLowerCase().includes(q)) || (cat!=='All'&&p.category!==cat);
        });
      };
      document.getElementById('eco-market-search').addEventListener('input',apply);
      document.getElementById('eco-market-cats').addEventListener('click',e=>{
        const b=e.target.closest('[data-market-cat]');if(!b)return;
        document.querySelectorAll('[data-market-cat]').forEach(x=>x.classList.toggle('on',x===b));apply();
      });
      marketGrid.addEventListener('click',e=>{
        const b=e.target.closest('[data-market-add]');if(!b)return;
        const cart=readStore('roastify-market-cart',[]);cart.push(Number(b.dataset.marketAdd));writeStore('roastify-market-cart',cart);
        document.getElementById('eco-cart-summary').textContent=cart.length+' item(s) selected.';
        b.textContent='Added';setTimeout(()=>{if(b.isConnected)b.textContent='Add to enquiry cart';},900);
      });
      document.getElementById('eco-cart-clear').onclick=()=>{writeStore('roastify-market-cart',[]);document.getElementById('eco-cart-summary').textContent='Your cart is empty.';};
      document.getElementById('eco-cart-enquire').onclick=()=>{
        const cart=readStore('roastify-market-cart',[]);if(!cart.length){alert('Add at least one product first.');return;}
        const lines=cart.map(i=>products[i]).filter(Boolean).map(p=>p.name+' — ₹'+p.price+' / '+p.usd);
        const subject=encodeURIComponent('Roastify Market purchase enquiry');
        const body=encodeURIComponent('Hello Roastify,\nI am interested in:\n'+lines.join('\n')+'\n\nPlease confirm availability and the final amount, then email me your UPI payment QR code. I will pay using my UPI app and reply with the UTR/reference number for manual verification.');
        location.href='mailto:roastify01@gmail.com?subject='+subject+'&body='+body;
      };
    }

    const qrButton=document.getElementById('eco-qr-generate');
    if(qrButton && !qrButton.dataset.bound){
      qrButton.dataset.bound='1';
      const type=document.getElementById('eco-qr-type'),wifi=document.getElementById('eco-wifi-fields');
      type.onchange=()=>{wifi.hidden=type.value!=='wifi';document.getElementById('eco-qr-value').placeholder=type.value==='url'?'https://example.com':'Enter content';};
      qrButton.onclick=()=>loadQrLibrary(()=>{
        const kind=type.value,raw=document.getElementById('eco-qr-value').value.trim();
        let value=raw;
        if(kind==='wifi'){
          const ssid=document.getElementById('eco-wifi-name').value.trim(),pass=document.getElementById('eco-wifi-pass').value,security=document.getElementById('eco-wifi-security').value;
          if(!ssid){document.getElementById('eco-qr-error').textContent='Enter a Wi-Fi network name.';return;}
          value='WIFI:T:'+security+';S:'+ssid+';P:'+pass+';;';
        } else if(kind==='email') value='mailto:'+raw;
        else if(kind==='phone') value='tel:'+raw;
        if(!value){document.getElementById('eco-qr-error').textContent='Enter content for your QR code.';return;}
        if(kind==='url'&&!/^https?:\/\//i.test(value)){document.getElementById('eco-qr-error').textContent='Enter a full URL beginning with http:// or https://.';return;}
        const out=document.getElementById('eco-qr-output');out.innerHTML='';
        new QRCode(out,{text:value,width:220,height:220,colorDark:document.getElementById('eco-qr-dark').value,colorLight:document.getElementById('eco-qr-light').value,correctLevel:QRCode.CorrectLevel.H});
        document.getElementById('eco-qr-error').textContent='';
        document.getElementById('eco-qr-download').disabled=false;
      });
      document.getElementById('eco-qr-download').onclick=()=>{
        const out=document.getElementById('eco-qr-output'),canvas=out.querySelector('canvas'),img=out.querySelector('img');
        let url;if(canvas)url=canvas.toDataURL('image/png');else if(img){const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;const ctx=c.getContext('2d');ctx.drawImage(img,0,0);url=c.toDataURL('image/png');}
        if(!url){document.getElementById('eco-qr-error').textContent='Generate a QR code first.';return;}
        const a=document.createElement('a');a.href=url;a.download='roastify-qr.png';a.click();
      };
    }

    const chaptersNode=document.getElementById('eco-chapters');
    if(chaptersNode && !chaptersNode.dataset.bound){
      chaptersNode.dataset.bound='1';
      chaptersNode.addEventListener('click',e=>{
        const done=readStore('roastify-academy-web-basics-progress',[]);
        const mark=e.target.closest('[data-eco-complete]');
        if(mark){
          const i=Number(mark.dataset.ecoComplete),has=done.includes(i),next=has?done.filter(x=>x!==i):done.concat(i);
          writeStore('roastify-academy-web-basics-progress',next);route();bindEco();return;
        }
        const pdf=e.target.closest('[data-eco-pdf]');if(pdf)printCourse(Number(pdf.dataset.ecoPdf));
      });
      document.getElementById('eco-course-pdf').onclick=()=>printCourse(null);
      document.getElementById('eco-progress-reset').onclick=()=>{if(confirm('Reset all chapter progress on this browser?')){writeStore('roastify-academy-web-basics-progress',[]);route();bindEco();}};
    }
  }

  // Extend the existing router and navigation; original pages and services remain intact.
  PAGES.push('founders','market','qr-studio','academy');
  V.founders=leadershipPage;
  V.market=marketPage;
  V['qr-studio']=qrPage;
  V.academy=academyPage;
  const labels={home:'Home',about:'About',services:'Services',work:'Our work',pricing:'Pricing',contact:'Contact',faq:'FAQ',founders:'Founder & CEO',market:'Market', 'qr-studio':'QR Studio',academy:'Academy'};
  document.getElementById('links').innerHTML=PAGES.map(p=>'<a href="#'+p+'" data-p="'+p+'">'+labels[p]+'</a>').join('');
  const footer=document.querySelector('footer');
  if(footer){
    const col=document.createElement('div');
    col.innerHTML='<strong style="color:var(--gold)">Roastify divisions</strong><a href="#founders">Founder &amp; CEO</a><a href="#market">Roastify Market</a><a href="#qr-studio">Roastify QR Studio</a><a href="#academy">Roastify Academy</a>';
    footer.appendChild(col);
  }
  addEventListener('hashchange',()=>setTimeout(bindEco,0));
  route();
  bindEco();
})();