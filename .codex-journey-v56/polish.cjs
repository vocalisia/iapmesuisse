const fs=require('node:fs'),assert=require('node:assert/strict');const file='public/portfolio-design-v3.js';let s=fs.readFileSync(file,'utf8');const old="if(/^(?:www\\.)?iapmesuisse\\.ch$/.test(location.hostname)||document.currentScript?.dataset.portfolioSite==='iapmesuisse.ch')return;";assert(s.includes(old));
const css=`
@media(min-width:1024px) and (max-width:1439px){
header>div:first-child{flex-wrap:wrap!important;gap:8px 16px!important}
header>div:first-child>nav{order:3;flex:0 0 100%;justify-content:flex-start;gap:4px;padding-top:2px}
}
@media(max-width:399px){
header>div:first-child{gap:8px!important;padding-left:12px!important;padding-right:12px!important}
header a[aria-label="Prendre rendez-vous"]{font-size:0!important;gap:0!important;min-width:44px;min-height:44px;justify-content:center;padding:10px!important}
header a[aria-label="Prendre rendez-vous"] svg{width:20px;height:20px}
}
body:has(#votre-projet)>a.fixed[href*="wa.me"]{position:static!important;align-self:flex-start;width:auto!important;height:auto!important;min-height:48px;gap:10px;margin:20px;padding:12px 20px;border-radius:14px;transform:none!important}
body:has(#votre-projet)>a.fixed[href*="wa.me"]:after{content:"Écrire sur WhatsApp";font-size:15px;font-weight:600;color:#073e20}
`;
const replacement=old.replace('return;','{const style=document.createElement(\'style\');style.dataset.iapmeClientJourney=\'true\';style.textContent='+JSON.stringify(css)+';document.head.append(style);return;}');s=s.replace(old,replacement);fs.writeFileSync(file,s);console.log('Scoped header wrapping and non-overlapping contact WhatsApp preserved');
