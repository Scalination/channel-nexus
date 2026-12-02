
'use strict';
const apVendorBlocked=['Marketplace','Catalog','Product','Basket'];
function apRoute(p){if(p==='Portfolio overview'||p==='Overview')return biName;if(role==='vendor'&&apVendorBlocked.includes(p))return p==='Marketplace'?biName:'My business';if(role==='reseller'&&p==='Publish opportunity')return 'Opportunities';return p}
for(const k of Object.keys(nxNavs))for(const [g,items] of nxNavs[k])for(let i=items.length-1;i>=0;i--){const p=items[i][0];if(p==='Portfolio overview'||k==='vendor'&&apVendorBlocked.includes(p)||k==='reseller'&&p==='Publish opportunity')items.splice(i,1)}
const apGo=go;go=function(p){return apGo(apRoute(p))};
const apRender=render;render=function(){const routed=apRoute(page);if(routed!==page){page=routed;roomId=null}apRender();document.querySelector('#globalsearch').hidden=role==='vendor';document.querySelector('#basketcount').hidden=role==='vendor';document.querySelector('#rolehint').textContent=roles[role].hint+' · Portfolio preview v0.16'};
const apCss=document.createElement('style');apCss.textContent=`
body .nav .pn-direct{background:transparent;color:#f1f5f8;border:1px solid #ffffff25;border-radius:8px;padding:10px 12px;font-size:13px;font-weight:750;white-space:nowrap;text-align:left}
body .nav .pn-direct:hover,body .nav .pn-direct.active{background:#ffffff25;color:white;box-shadow:inset 3px 0 0 #7fe0d3}
body[data-nx-role="reseller"] .nav .pn-direct{flex:0 0 auto}
body[data-nx-role="vendor"] #globalsearch[hidden],body[data-nx-role="vendor"] #basketcount[hidden]{display:none!important}
body[data-nx-role="vendor"] .shell .top{grid-template-columns:minmax(130px,1fr) auto auto}
body[data-nx-role="vendor"] .pn-role-switch{grid-column:2;grid-row:1}
body[data-nx-role="vendor"] .oc-header-tools{grid-column:3;grid-row:1}
@media(max-width:480px){body[data-nx-role="vendor"] .shell .top{grid-template-columns:minmax(0,1fr) auto}body[data-nx-role="vendor"] .pn-role-switch{grid-column:1/-1;grid-row:2}body[data-nx-role="vendor"] .oc-header-tools{grid-column:2;grid-row:1}}
`;document.head.appendChild(apCss);
render();
