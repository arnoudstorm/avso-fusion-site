import {mkdirSync,writeFileSync,copyFileSync} from 'node:fs'
const origin = 'https://fusion.avsoftwareops.com'
const routes = ['', 'compatibility','docs','development','download','privacy']
const names = ['Home','Compatibility','Docs','Development','Download','Privacy']
const titles = ['AVSO Fusion — Gaming on Apple silicon', 'Compatibility reports', 'Using Fusion', 'Development & community', 'Release status', 'Privacy policy & legal']
const intro = [
 'A local macOS launcher for Windows and Linux games on Apple silicon.',
 'What ran, which runtime it used and where testing stopped.',
 'A guide to local installations, runtime selection and troubleshooting for existing testers.',
 'How Fusion runs games, what comes next and how to contribute.',
 'Fusion is in private testing. There is no public installer yet.',
 'How AV Software & Operations handles information in Fusion and on this site.'
]
const mail = '<a href="mailto:info@avsoftwareops.com">info@avsoftwareops.com</a>'
const arrow='<span aria-hidden="true">↗</span>'
const url=(r:string)=>origin+'/'+(r?r+'/':'')
const link=(i:number,base:string)=>base+(routes[i]?routes[i]+'/':'')
const asset=(file:string)=>'assets/'+file
const output=(file:string,data:string)=>writeFileSync('dist/'+file,data+'\n')
mkdirSync('dist/assets',{recursive:true})
for(const f of ['av.webp','braid.webp','Rally.png','runtimes.png','share.png'])copyFileSync(asset(f),'dist/'+asset(f))
for(const f of ['style.css','filter.js'])copyFileSync(f,'dist/'+f)
const tests=[
 ['Rocket League','Player verified','Build 15 · Wine / DXMT · D3D11','The player reported a 6–5 competitive 1v1 win with a physical Xbox controller. Records show Epic login, Easy Anti-Cheat initialization and server contact. One session cannot predict future updates.'],
 ['Rally','Lab verified','Convergence · D3DMetal / Metal · D3D12','An independent 640 × 360 workload displayed 1,797 unique frames in 29.97 seconds. All 230,400 pixels matched on each of three checked frames. Ten of 21 separate atomic tests failed.'],
 ['Orbit','Lab verified','Voile · Wine / DXMT · D3D11','An independent graphics workload exercised the Metal presentation path. It does not measure a commercial game.'],
 ['Fortnite','No supported route','Proton · EAC Linux v2','Epic’s Linux beta requires a trusted boot chain and Linux kernel security features. Fusion runs on macOS. No installation or gameplay test was attempted.']
]
const list=tests.map(([name,state,engine,detail],i)=>`<article data-test><div><h2>${name}</h2><p class="tech">${engine}</p></div><div><strong>${state}</strong><p>${detail}</p>${i===3?'<a href="https://onlineservices.epicgames.com/news/eac-linux-v2-brings-fortnite-to-linux-in-beta">Epic’s Linux requirements ↗</a>':''}</div></article>`).join('')
const sections=(rows:string[][])=>rows.map(([head,body])=>`<section class="chapter"${head==="Security"?' id="security"':""}><h2>${head}</h2><div>${body}</div></section>`).join('')
const body=[
`<section class="hero"><div><div class="eyebrow"><i></i> Apple silicon &nbsp; / &nbsp; macOS</div>
<h1>AVSO <em>Fusion</em></h1>
<p>Launch Windows and Linux games on your Mac. Choose the runtime, keep your existing files and play without a virtual machine.</p>
<div class="buttons"><a class="primary" href="compatibility/">See compatibility ${arrow}</a><a href="docs/">Read the docs <span aria-hidden="true">→</span></a></div>
<small>Private testing · No public download yet</small></div>
<figure><img src="assets/braid.webp" alt="" width="1500" height="1320"></figure></section>
<section class="record"><div><div class="eyebrow">Field report &nbsp; / &nbsp; 01</div><h2>Rocket League</h2><p>Competitive 1v1 · Player-confirmed result</p></div><div class="score">6 <em>–</em> 5</div><div><b>MacBook Air M5</b><p>Build 15 · Xbox controller · D3D11</p><a href="compatibility/">Read the test record →</a></div></section>
<section class="features" id="features"><div class="eyebrow">Features</div><h2>One library on your Mac.</h2><div class="grid">
<div><h3>Bring your installation</h3><p>Pick a folder and executable in the native SwiftUI launcher. Compatible installations can stay on external storage.</p></div>
<div><h3>Choose how it runs</h3><p>Switch installed runtime versions and graphics backends. Direct3D 11 has gameplay evidence. Direct3D 12 is experimental.</p></div>
<div><h3>Check a session</h3><p>Review launch errors, playtime and frame pacing locally. Epic account linking is under development. Local profiles are available in a separate test build.</p></div></div></section>
<section class="captures"><figure><a href="assets/runtimes.png"><img loading="lazy" src="assets/runtimes.png" alt="Fusion runtime manager with installed versions and graphics support"></a><figcaption>Runtime manager · Earlier development build</figcaption></figure>
<figure><a href="assets/Rally.png"><img loading="lazy" src="assets/Rally.png" alt="Rally test with a gold ball, mint paddle and native Metal band"></a><figcaption>Rally · Phase 9 D3D12 capture</figcaption></figure></section>`,
`<p>Test system · M5 MacBook Air, 16 GB, macOS 27.2.1. Results recorded on 27 December 2026. Other configurations remain unverified.</p>
<form role="search" hidden><label for="q">Find a game, status or graphics API</label><input id="q" type="search" placeholder="Search reports" autocomplete="off"><output aria-live="polite"></output></form>${list}<script defer src="../filter.js"></script>`,
sections([
['Install & update','<p>These steps apply to existing private builds. There is no public setup package or update channel. Check the build identifier and a trusted checksum before opening a test copy. Keep the last working app and runtime until a new build passes your own launch and save tests.</p>'],
['Add a game','<p>Choose Add Folder or Add Game. Select the existing installation and main executable. In manual mode set the working folder, arguments and runtime. Importing saves a reference. A successful import does not establish compatibility.</p>'],
['Runtime management','<p>Use Runtimes to verify an installed version. Select the matching executor and renderer in game settings, then Play. Stop and wait for exit before switching. Keep writable prefixes, caches and backups on internal storage. Use only runtimes you are licensed to use.</p>'],
['Epic & Rocket League','<p>Build 15 used a browser sign-in, a verified Epic installation and the publisher’s anti-cheat launcher. The separate Accounts build manages unlinked local profiles. No public Epic account linking is available. Never put passwords, tokens or sign-in codes into launcher arguments or support requests.</p>'],
['Controller','<p>Connect the wired Xbox controller before pressing Play. If input is missing, exit normally, check the controller connection and relaunch. Check steering, throttle and jump in Free Play before joining a match.</p>'],
['Troubleshooting','<p>Check available space, the mounted volume, working folder and installed runtime first. Record the build, error number and last visible step. Avoid repeated forced exits. Save progress before closing the game.</p><p>Do not send raw logs. Copy only the relevant error, removing names, file paths, tokens, command lines, addresses and account identifiers. The game’s own log can contain credentials.</p>'],
['Remove Fusion','<p>Quit games and Fusion. Back up saves first. Remove local profiles in Accounts where available. Move the app to Trash. Review the matching Fusion directory in Library → Application Support separately. It may contain saves. Removing the app does not necessarily remove Keychain items or revoke provider access.</p>']
]),
sections([
['Architecture','<p>SwiftUI manages the library. Rust selects a runtime and supervises processes. Wine translates Windows APIs, FEX translates x86 instructions and Voile hosts the Linux interface on Darwin. DXMT handles the tested Direct3D 11 path. Native Metal services and D3DMetal evaluation remain separate experiments.</p>'],
['2027 roadmap','<p>First, prove clean exits, save recovery and longer sessions. Then validate account permissions and graphics correctness. A public beta depends on licensing, signing, security review and installation tests.</p>'],
['Contribute','<p>Browse the <a href="https://github.com/arnoudstorm/avso-fusion-site">website source</a> or <a href="https://github.com/arnoudstorm/avso-fusion-site/issues">report a website issue</a>. The launcher remains private. When available, start with a small reproducible change against an independent workload. Include expected and actual output and identify the origin and licence of contributed material.</p>'],
['Community','<p>For a compatibility report, give the app version, chip, memory, macOS version, runtime, renderer and exact step reached. Send support requests, feature ideas and general questions to '+mail+'. Leave private logs and game assets out. Discussions have not opened.</p>'],
['Support development','<p>Testing, documentation and reproducible reports are welcome. No donations or sponsorships are being collected. The aim is to keep basic launching free. Any future funding and use of funds will be described before contributions open.</p>'],
['About AVSO','<p><a href="https://avsoftwareops.com/">AV Software &amp; Operations</a> develops Fusion independently. Our aim is to make local applications work across platforms and share the parts we can responsibly release.</p>']
]),
sections([
['Availability','<p>Build 15 is a private research milestone. Release files, public checksums and a GitHub Releases link will appear here only after a distributable package has been reviewed. Do not disable macOS security to install a copy.</p>'],
['Tested hardware','<p>Apple M5 MacBook Air with 16 GB unified memory and macOS 27.2.1. Minimum memory, supported macOS versions and disk requirements for a public build have not been established. Some experiments require Rosetta and separately licensed components.</p>'],
['Before installing','<p>Check the <a href="../compatibility/">compatibility records</a> and <a href="../docs/">tester guide</a>. Games, store access and subscriptions are separate. No game files are supplied by AVSO.</p>']
]),
sections([
['Operator & scope','<p>Development privacy notice · Updated 27 December 2026. AV Software &amp; Operations (AVSO) develops AVSO Fusion. Contact '+mail+' about your information or this policy. This page covers the development builds and project website.</p>'],
['Local application data','<p>Fusion records selected paths, executable details, game settings, runtime versions, session dates, playtime, errors and performance samples on your Mac. These support launching, recovery and diagnostics. Configured arguments may appear in local files. Avoid including private information in them.</p>'],
['Epic accounts','<p>Build 15 used Epic’s browser sign-in and a local Legendary-based helper. Account identifiers, display names, authorization codes, session credentials, installation manifests and ownership results are processed to verify access and launch the game. Fusion passes a single-use exchange code to the Windows bootstrapper. The game command line and game logs may expose that code.</p><p>The experimental Accounts build saves local profile identifiers and preferences. Linking an Epic account to a profile is limited to AVSO testers.</p><p>When a tester links a profile, sign-in and consent for Basic Profile take place on Epic’s website. An AVSO service on Cloudflare matches the browser response with a secure session cookie lasting up to five minutes. In memory it processes an authorization code, a one-minute encrypted handoff ticket, the tokens issued for the account, the Epic account identifier and display name. It asks for the tokens to be revoked and never sends them to Fusion. It keeps no account database or log of these values. It counts requests per IP address for about a minute to limit abuse.</p><p>Fusion receives the account identifier, display name and granted permissions and stores them in the Keychain on your Mac. Removing the profile deletes that item. If revocation cannot be confirmed, nothing is linked and Fusion tells you to review the connected apps in your Epic account. Linking gives Fusion no access to a store library, purchases or game launches.</p><p>See the <a href="https://legal.epicgames.com/epicgames/privacy-policy">Epic Games privacy policy</a> for Epic’s own practices.</p>'],
['Site & third parties','<p>The site has no AVSO analytics script or login form. Search runs locally. Cloudflare provides hosting and DNS. It processes connection data such as IP addresses, requested URLs and browser information to deliver the site and protect it from abuse. GitHub hosts the website source. Your network and service providers may process connection data outside your country. See <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub privacy</a> and <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare privacy</a>.</p><p>Games, authentication and anti-cheat services communicate under their own terms. Opening external links sends requests to those sites.</p>'],
['Support & retention','<p>If you email AVSO, the email service and project operator receive your address, message and attachments. Send only a redacted description. AVSO uses this information to respond and investigate faults, based on its legitimate interest in support and security where applicable. Retention depends on the issue and applicable legal obligations. A fixed support retention schedule has not been established.</p><p>Library entries, session history, caches and logs can remain on disk until you remove them. Use the <a href="../docs/">removal guide</a>. Deleting a profile removes local selection data and its managed Keychain item. Games, backups and provider records are separate.</p>'],
['Your choices','<p>Where the GDPR applies, you may request access, correction, erasure, restriction or portability, object to processing and withdraw consent where consent applies. Send privacy requests to '+mail+'. You can also complain to your local supervisory authority, including the <a href="https://www.autoriteitpersoonsgegevens.nl/">Dutch Data Protection Authority</a>. Updates will be dated on this page.</p>'],
['Security','<p>Report vulnerabilities privately to '+mail+' with the version and a brief description of the impact. Ask for a secure channel before supplying sensitive details. Do not attach account credentials, raw game logs or private builds.</p>'],
['Usage & licences','<p>Use only software you are entitled to run. Respect publisher, authentication and anti-cheat requirements. Public source licensing remains under review. Wine and DXMT use LGPL terms. Voile and Legendary include GPL components. FEX includes MIT-licensed code. Apple tools and game files have separate terms. No rights to third-party material are granted here.</p><p>Product names and marks belong to their owners. AVSO Fusion is independent and has no claimed endorsement from Apple, Epic Games or game publishers.</p>']
])]
for(const [i,r] of routes.entries()){
 const b=i?'../':'./'
 const path=r?r+'/':''
 mkdirSync('dist/'+path,{recursive:true})
 const title=i?titles[i]+' · AVSO Fusion':titles[i]
 const nav=(j:number)=>`<a href="${link(j,b)}"${i===j?' aria-current="page"':''}>${names[j]}</a>`
 output(path+'index.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title><meta name="description" content="${intro[i]}"><link rel="canonical" href="${url(r)}"><link rel="icon" href="${b}assets/av.webp"><meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${intro[i]}"><meta property="og:url" content="${url(r)}"><meta property="og:image" content="${origin}/assets/share.png"><link rel="stylesheet" href="${b}style.css"></head>
<body><a class="skip" href="#main">Skip to content</a><header><div class="wrap"><a class="brand" href="${b}"><img width="39" height="34" src="${b}assets/av.webp" alt="">AVSO Fusion</a><nav aria-label="Main">${[1,2,3,4].map(nav).join('')}</nav></div></header>
<main id="main" class="wrap ${i?'inside':''}">${i?`<div class="eyebrow">AVSO Fusion &nbsp; / &nbsp; 0${i}</div><h1>${titles[i]}</h1><p class="lead">${intro[i]}</p>`:''}${body[i]}</main>
<footer><div class="wrap"><span>© 2026 AV Software &amp; Operations</span><nav aria-label="Footer">${nav(0)}${nav(3)}${nav(5)}<a href="${b}privacy/#security">Security</a></nav></div></footer></body></html>`)
}
output('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+routes.map(r=>'<url><loc>'+url(r)+'</loc></url>').join('')+'</urlset>')
output('robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml')
output('404.html','<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Page missing · AVSO Fusion</title><link rel="stylesheet" href="/style.css"><main class="wrap inside"><h1>Page missing</h1><a href="/">Return to Fusion</a></main></html>')
output('_headers',`/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: no-referrer
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Strict-Transport-Security: max-age=86400
  Content-Security-Policy: default-src 'self'; base-uri 'none'; frame-ancestors 'none'; object-src 'none'; form-action 'none'`)
output('_redirects','/security /privacy/#security 302\n/support /development/ 302\n/privacy-policy /privacy/ 301')
const revision = process.env.WORKERS_CI_COMMIT_SHA || process.env.GITHUB_SHA || 'local'
if(revision !== 'local' && !/^[0-9a-f]{40}$/.test(revision)) throw Error('Invalid site revision')
output('revision.txt',revision)
