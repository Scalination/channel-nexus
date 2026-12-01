
'use strict';
// Channel Nexus v0.8 — navigation and header refinement.
const pnGroups={
reseller:[
['Explore',['Portfolio overview','Sales cockpit']],
['Commerce',['Marketplace','Catalog','Promotions','Solution builder']],
['Operations',['Orders','Quotes','Renewals','Action center','CRM']],
['Growth',['Opportunities','Publish opportunity','Marketing','Partner directory','Joint business planning','Enablement']],
['Intelligent business',['Business hub','Revenue discovery','Business assistant','Communications','Financials & incentives','Automation']]],
vendor:[
['Explore',['Portfolio overview','Growth dashboard']],
['Commerce',['My business','Catalog','Marketplace','Promotions','Solution builder']],
['Operations',['Orders','Quotes','Renewals','Action center']],
['Growth',['Opportunities','Publish opportunity','Marketing','Partner directory','Joint business planning','Enablement']],
['Intelligent business',['Business hub','Revenue discovery','Business assistant','Communications','Financials & incentives','Automation']]],
internal:[
['Explore',['Portfolio overview','Command center']],
['Commerce',['Catalog','Marketplace','Promotions','Solution builder']],
['Operations',['Orders','Quotes','Renewals','Action center']],
['Growth',['Opportunities','Publish opportunity','Marketing','Partner directory','Joint business planning','Enablement']],
['Intelligent business',['Business hub','Revenue discovery','Business assistant','Communications','Financials & incentives','Automation']]]};
const pnAliases={'Product':'Catalog','Basket':'Quotes','Tracking':'Orders','Quote detail':'Quotes','Renewal detail':'Renewals','Opportunity room':'Opportunities','Overview':'Portfolio overview'};
const pnNav=document.querySelector('#nav'),pnToggle=document.querySelector('#pnMenuToggle');
let pnMobileOpen=false;
function pnSetMenu(open){pnMobileOpen=open;pnNav.classList.toggle('pn-open',open);pnToggle.setAttribute('aria-expanded',String(open));pnToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')}
function pnDrawNav(){const active=pnAliases[page]||page;pnNav.innerHTML=pnGroups[role].map(([name,items])=>{const selected=items.includes(active);return '<details class="pn-group'+(selected?' pn-active':'')+'"><summary><span>'+esc(name)+'</span><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg></summary><div class="pn-dropdown">'+items.map(p=>'<button type="button" data-go="'+esc(p)+'"'+(p===active?' class="active" aria-current="page"':'')+'>'+esc(p)+'</button>').join('')+'</div></details>'}).join('');pnSetMenu(false)}
const pnStyle=document.createElement('style');pnStyle.textContent=`
/* Header controls are in the main header, not squeezed into the navigation. */
body .shell .top{display:grid;grid-template-columns:minmax(140px,auto) minmax(180px,1fr) auto 48px;gap:12px;align-items:center;padding:14px 24px}
body .shell .top>div:first-child{min-width:0}
body .shell .top .pn-search{display:flex;align-items:center;width:100%;min-width:0;max-width:580px;justify-self:center;background:white;border:1px solid #ccd7df;border-radius:9px;overflow:hidden}
body .shell .top .pn-search input{width:100%;min-width:0;flex:1;padding:11px 12px;border:0;background:transparent;font-size:14px;text-overflow:ellipsis}
body .shell .top .pn-search button{flex:0 0 43px;width:43px;height:43px;display:grid;place-items:center;padding:0;border-radius:0;color:var(--teal);background:#edf3f6}
.pn-role-switch{min-width:0}.pn-role-switch .roles{flex-wrap:nowrap}
body .pn-cart{position:relative;display:grid;place-items:center;width:46px;height:46px;justify-self:end;padding:0;border:1px solid var(--line);border-radius:10px;background:white;color:var(--ink)}
.pn-cart-badge{position:absolute;top:-5px;right:-5px;min-width:19px;height:19px;padding:0 4px;border-radius:12px;background:var(--teal);color:white;font-size:10px;font-weight:800;display:grid;place-items:center;border:2px solid white}
.pn-menu-toggle{display:none}.pn-reset{background:transparent;color:#a9bdc8;font-size:11px;padding:7px 8px;white-space:nowrap}.pn-reset:hover{color:white}
body[data-nx-role="reseller"] .shell aside{display:flex;flex-direction:row;flex-wrap:wrap;gap:18px;align-items:center;justify-content:flex-start;overflow:visible;z-index:8;padding:15px clamp(16px,3vw,44px)}
body[data-nx-role="reseller"] .shell aside .brand{font-size:21px}
body[data-nx-role="reseller"] .shell aside .sub{font-size:9px}
body[data-nx-role="reseller"] .nav{display:flex;flex:1;justify-content:flex-start;align-items:center;gap:5px;overflow:visible}
body[data-nx-role="reseller"] .pn-reset{margin-left:auto}
.pn-group{position:relative;min-width:0}.pn-group summary{display:flex;align-items:center;justify-content:space-between;gap:7px;cursor:pointer;list-style:none;color:#e2eaf0;font-size:13px;font-weight:650;padding:10px 12px;border-radius:8px;white-space:nowrap;outline-offset:3px}.pn-group summary::-webkit-details-marker{display:none}.pn-group summary:hover,.pn-group[open]>summary,.pn-group.pn-active>summary{background:#ffffff17;color:white}.pn-group summary svg{flex-shrink:0;transition:transform .15s}.pn-group[open]>summary svg{transform:rotate(180deg)}
.pn-dropdown{padding:5px;display:grid;gap:2px}.pn-group:not([open]) .pn-dropdown{display:none}
body .nav .pn-dropdown button{margin:0;display:block;width:100%;text-align:left;white-space:normal;font-size:13px;padding:10px 12px;border-radius:6px}
body[data-nx-role="reseller"] .pn-dropdown{position:absolute;top:calc(100% + 5px);left:0;min-width:215px;background:white;border:1px solid var(--line);border-radius:10px;box-shadow:0 8px 28px #102b4030;z-index:20}
body[data-nx-role="reseller"] .nav .pn-dropdown button{color:var(--ink);background:transparent}body[data-nx-role="reseller"] .nav .pn-dropdown button:hover,body[data-nx-role="reseller"] .nav .pn-dropdown button.active{background:var(--light);color:var(--teal)}
body[data-nx-role="vendor"] .nav,body[data-nx-role="internal"] .nav{display:flex;flex-direction:column;align-items:stretch;gap:5px}
body[data-nx-role="vendor"] .pn-dropdown,body[data-nx-role="internal"] .pn-dropdown{padding:4px 0 6px 9px}
body[data-nx-role="vendor"] .pn-reset,body[data-nx-role="internal"] .pn-reset{margin-top:auto;text-align:left}
@media(max-width:1250px){body .shell .top{grid-template-columns:minmax(130px,1fr) auto 46px;gap:10px}body .shell .top .pn-search{grid-column:1/-1;grid-row:2;max-width:none;justify-self:stretch}.pn-role-switch{grid-column:2;grid-row:1}.pn-cart{grid-column:3;grid-row:1}}
@media(max-width:900px){body[data-nx-role="reseller"] .shell aside{gap:10px;flex-wrap:wrap}body[data-nx-role="reseller"] .pn-menu-toggle{display:flex}body[data-nx-role="reseller"] .nav{display:none;order:4;flex:1 0 100%;align-items:stretch;flex-direction:column;gap:3px}body[data-nx-role="reseller"] .nav.pn-open{display:flex}body[data-nx-role="reseller"] .pn-dropdown{position:static;box-shadow:none;min-width:0;background:#ffffff0a;border:0;padding-left:9px}body[data-nx-role="reseller"] .nav .pn-dropdown button{color:#e1efed}body[data-nx-role="reseller"] .nav .pn-dropdown button:hover,body[data-nx-role="reseller"] .nav .pn-dropdown button.active{background:#ffffff20;color:white}}
.pn-menu-toggle{gap:6px;align-items:center;background:#ffffff12;color:white;padding:9px 11px;border:1px solid #ffffff28;margin-left:auto}
@media(max-width:760px){body[data-nx-role="vendor"] .shell,body[data-nx-role="internal"] .shell{display:block}body[data-nx-role="vendor"] .shell aside,body[data-nx-role="internal"] .shell aside{position:relative;height:auto;display:flex;flex-direction:row;flex-wrap:wrap;align-items:center;gap:8px;padding:14px;overflow:visible}body[data-nx-role="vendor"] .pn-menu-toggle,body[data-nx-role="internal"] .pn-menu-toggle{display:flex}body[data-nx-role="vendor"] .nav,body[data-nx-role="internal"] .nav{display:none;order:4;flex:1 0 100%;flex-direction:column;align-items:stretch}body[data-nx-role="vendor"] .nav.pn-open,body[data-nx-role="internal"] .nav.pn-open{display:flex}body[data-nx-role="vendor"] .pn-reset,body[data-nx-role="internal"] .pn-reset{margin:0}}
@media(max-width:480px){body .shell .top{grid-template-columns:minmax(0,1fr) 46px;padding:12px 14px}.pn-role-switch{grid-column:1/-1;grid-row:2}.pn-role-switch .roles{display:flex;justify-content:space-between}.pn-role-switch .roles button{flex:1}.pn-cart{grid-column:2;grid-row:1}body .shell .top .pn-search{grid-column:1/-1;grid-row:3}body[data-nx-role="reseller"] .shell aside{padding:12px 14px}.pn-menu-toggle span{display:none}.pn-reset{font-size:10px;padding:6px 3px}}
`;document.head.appendChild(pnStyle);
const pnPrior=render;
render=function(){pnPrior();pnDrawNav();document.querySelector('#rolehint').textContent=roles[role].hint+' · Portfolio preview v0.8'};
pnToggle.onclick=()=>pnSetMenu(!pnMobileOpen);
document.addEventListener('click',e=>{const summary=e.target.closest('summary');if(summary&&pnNav.contains(summary)){const current=summary.parentElement;pnNav.querySelectorAll('details[open]').forEach(d=>{if(d!==current)d.open=false});return}if(!pnNav.contains(e.target)&&!pnToggle.contains(e.target)){pnNav.querySelectorAll('details[open]').forEach(d=>d.open=false)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const open=pnNav.querySelector('details[open]');if(open){open.open=false;open.querySelector('summary')?.focus()}else if(pnMobileOpen){pnSetMenu(false);pnToggle.focus()}}});
render();
