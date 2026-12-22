import{r as e}from"./chunk-7ZXdHUL4.js";import{t}from"./axios-CXpDOz9f.js";import{E as n,G as r,H as i,N as a,P as o,U as s,V as c,X as l,b as u,c as d,ft as ee,g as f,h as te,ht as p,j as m,k as h,l as g,mt as ne,o as _,pt as re,q as v,r as y,s as b,u as x}from"./runtime-core.esm-bundler-7RipM9Q3.js";import{a as ie}from"./runtime-dom.esm-bundler-CHpC2xaF.js";import{a as ae}from"./dist-BO9zXGmV.js";import{n as oe}from"./usetoast-QNkLEtka.js";import{t as se}from"./dayjs.min-BWiVzJcI.js";import{t as ce}from"./contextmenu-D_C6EqU6.js";import{a as le,c as ue,i as de,n as fe,o as pe,r as me,s as he}from"./officeSignatory-DaN31KFN.js";import{n as ge}from"./PdfPreviewModal-CwsKROHx.js";import{n as _e,t as ve}from"./usePdfPrint-xTwnea7w.js";import{t as ye}from"./DtrReportTemplate-BaXCTWYS.js";var S=e(se()),be=`/* Physical form size: 8cm × 21cm — a narrow card, not a full page.
   Printed two-up on an A4 portrait sheet (see .dtr-print-sheet/.dtr-card
   below); each card keeps the original 6mm top/bottom, 5mm left/right inset
   so the ~70mm usable width used throughout this file stays unchanged. */

.dtr-print-sheet {
	display: flex;
	justify-content: center;
	align-items: flex-start;
	font-family: 'Open Sans', 'Helvetica Neue', sans-serif, Helvetica, sans-serif;
	width: 100%;
}

.dtr-card {
	width: 85mm;
	height: 21cm;
	box-sizing: border-box;
	border: 0.5pt solid #111827;
	padding: 2mm 3mm;
	overflow: hidden;
}

.dtr-sheet {
	width: 100%;
	max-width: 100%;
	margin: 0 auto;
	background: #ffffff;
	color: #111827;
	font-family: Arial, Helvetica, sans-serif;
	padding: 0;
}

.dtr-sheet__header {
	text-align: center;
	margin-bottom: 4px;
}

.dtr-sheet__header-logos {
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 3px;
}

.dtr-sheet__header-logos--stacked {
	flex-direction: column;
}

.dtr-sheet__header-text {
	width: 100%;
}

.dtr-sheet__logo {
	width: 20px;
	height: 20px;
	object-fit: contain;
	flex-shrink: 0;
}

.dtr-sheet__line {
	font-size: 5.5pt;
	line-height: 1.2;
}

.dtr-sheet__line--title,
.dtr-sheet__line--name {
	font-weight: 700;
	font-size: 6.5pt;
}

.dtr-sheet__line--designation,
.dtr-sheet__line--period {
	font-size: 5pt;
}

.dtr-layout-table {
	width: 100%;
	border-collapse: collapse;
	table-layout: fixed;
	font-size: 6pt;
	margin: 5px auto 0;
}

.dtr-layout-table th,
.dtr-layout-table td {
	border: 0.5pt solid #111827;
	padding-top: 1px;
	vertical-align: middle;
}

.dtr-day-col {
	width: 15pt;
	font-weight: normal !important;
}

.dtr-group-header {
	text-align: center;
	font-size: 7pt;
	letter-spacing: 0;
	font-weight: normal !important;
}

.dtr-sub-header {
	text-align: center;
	font-size: 6.5pt;
	font-weight: normal !important;
}

.dtr-date-cell {
	text-align: center;
	font-weight: 700;
	font-size: 7pt;
}

.dtr-value-cell {
	text-align: center;
	height: 14px;
	font-weight: 700;
	font-size: 7pt;
}

.dtr-special-row {
	text-align: center;
	font-weight: 700;
	letter-spacing: 0;
	font-size: 7pt;
	height: 14px;
}

.dtr-certification {
	width: 100%;
	margin: 5px auto 0 !important;
	text-indent: 8px;
	padding: 0;
	font-size: 4.5pt;
	line-height: 1.25;
	text-align: justify;
}

.dtr-signatures {
	width: 100%;
	margin: 0 auto;
	display: grid;
	grid-template-columns: 1fr 1fr;
	gap: 6px;
	margin-top: 8px;
}

.dtr-signature-label {
	font-size: 5pt;
	margin-bottom: 12px !important;
}

.dtr-signature-line {
	min-height: 8px;
	border-bottom: 0.5pt solid #111827;
	padding-bottom: 1px;
	text-align: center;
	font-size: 5pt;
	font-weight: 700;
}

.dtr-signature-line--plain {
	border-bottom: none;
	padding-bottom: 0;
}

.dtr-signature-title {
	margin-top: 1px;
	text-align: center;
	font-size: 4.5pt;
}

.dtr-signature-title + .dtr-signature-title {
	margin-top: 1px;
}
`,xe={class:`space-y-4`},Se={class:`ios-section pb-4`},Ce={class:`ios-card p-4 flex items-start justify-between gap-4 flex-wrap`},we={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},Te={class:`text-sm text-surface-500 mt-1`},Ee={class:`text-xs text-surface-400 mt-2`},De={class:`flex flex-wrap items-center justify-end gap-2`},Oe={class:`ios-section pb-4`},ke={class:`ios-card p-4`},Ae={key:0,class:`space-y-3`},je={class:`flex-1 min-w-0`},Me={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},Ne={class:`text-xs text-surface-400 mt-1`},Pe={key:0},Fe={class:`flex items-center gap-2 flex-wrap flex-shrink-0`},Ie={class:`flex-1 flex justify-end`},Le={key:1,class:`text-center py-8 text-surface-400`},Re={class:`space-y-4`},ze={class:`rounded-2xl border border-surface-200 dark:border-surface-800 px-4 py-3`},Be={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},Ve={class:`text-xs text-surface-400 mt-1`},He={key:0,class:`rounded-2xl border border-amber-200 bg-amber-50 dark:border-amber-400/20 dark:bg-amber-950/20 p-4`},Ue={key:1,class:`ios-card p-4`},We={class:`ios-form-group mb-3`},Ge={class:`space-y-1 text-sm`},Ke={key:0,class:`text-surface-400`},qe={class:`ios-card p-4 flex items-start justify-between gap-4 flex-wrap`},Je={class:`flex flex-wrap gap-2`},Ye=[`disabled`,`onClick`],Xe={class:`flex flex-wrap gap-4`},Ze={key:2,class:`rounded-2xl border border-amber-200 bg-amber-50 dark:border-amber-400/20 dark:bg-amber-950/20 p-4`},Qe={class:`mt-3 flex flex-wrap gap-2`},$e={class:`mt-4 flex items-center gap-3`},et={key:3,class:`rounded-2xl border border-dashed border-surface-300 dark:border-surface-700 p-5 text-sm text-surface-500`},tt={key:4,class:`ios-card p-4`},nt={class:`flex items-start justify-between gap-3 flex-wrap mb-3`},rt={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},it={class:`flex items-center gap-2 flex-wrap`},at={key:0,class:`overflow-auto`},ot={class:`min-w-full border-collapse text-xs striped-table`},st={class:`bg-surface-50 dark:bg-surface-900/60`},ct={class:`border border-surface-200 dark:border-surface-700 px-3 py-2 align-top text-surface-700 dark:text-surface-200`},lt={class:`font-semibold`},ut={class:`mt-1 text-[11px] uppercase tracking-[0.14em] text-surface-400`},dt=[`onUpdate:modelValue`,`min`,`max`,`disabled`],ft=[`onUpdate:modelValue`,`disabled`],pt={class:`border border-surface-200 dark:border-surface-700 px-3 py-2 align-middle text-center`},mt=[`onUpdate:modelValue`,`disabled`],ht={key:1,class:`rounded-2xl border border-dashed border-surface-300 dark:border-surface-700 p-5 text-sm text-surface-500`},gt={class:`flex w-full items-center justify-between gap-3 flex-wrap`},_t={class:`text-xs text-surface-400`},vt={class:`flex items-center gap-2 flex-wrap`},yt=`dtr:use-event-titles`,C={__name:`DtrWorkspace`,props:{moduleType:{type:String,required:!0},subject:{type:Object,default:null},reports:{type:Array,default:()=>[]},calendarEvents:{type:Array,default:()=>[]},officeHeads:{type:Array,default:()=>[]},canManage:{type:Boolean,default:!1},isSavingReport:{type:Boolean,default:!1},isDeletingReport:{type:Boolean,default:!1},saveAction:{type:Object,default:()=>({state:`idle`,label:`Save DTR`,loading:!1,disabled:!1,morphClass:``})},updateAction:{type:Object,default:()=>({state:`idle`,label:`Update DTR`,loading:!1,disabled:!1,morphClass:``})}},emits:[`save-report`,`update-report`,`delete-report`],setup(e,{emit:se}){let C=e,bt=se,w=ae(),T=oe(),{buildHtmlDoc:xt}=_e(),St=[{label:`Mon`,value:`monday`},{label:`Tue`,value:`tuesday`},{label:`Wed`,value:`wednesday`},{label:`Thu`,value:`thursday`},{label:`Fri`,value:`friday`},{label:`Sat`,value:`saturday`},{label:`Sun`,value:`sunday`}],Ct=[{field:`am_arrival`,label:`AM Arrival`,type:`time`},{field:`am_departure`,label:`AM Departure`,type:`time`},{field:`pm_arrival`,label:`PM Arrival`,type:`time`},{field:`pm_departure`,label:`PM Departure`,type:`time`},{field:`undertime_hours`,label:`Undertime Hrs.`,type:`number`,min:0,max:23},{field:`undertime_minutes`,label:`Undertime Mins.`,type:`number`,min:0,max:59}],E={am_arrival:[`07:00`,`08:00`],am_departure:[`12:00`,`12:29`],pm_arrival:[`12:30`,`13:00`],pm_departure_compressed:[`19:00`,`19:30`],pm_departure_standard:[`17:00`,`17:30`]},D=v(!1),O=v(null),k=v(null),A=v(null),j=v(null),wt=v([]);function Tt(e){let t=[{label:`Preview`,iconName:`Eye`,disabled:O.value===e.id||k.value===e.id||A.value===e.id,command:()=>tn(e)}];C.canManage&&t.push({label:`Edit`,iconName:`Pencil`,disabled:C.isSavingReport||C.isDeletingReport||O.value===e.id||A.value===e.id||k.value===e.id,command:()=>$t(e)},{label:`Delete`,iconName:`Trash2`,class:`text-red-500`,disabled:C.isSavingReport||C.isDeletingReport||k.value===e.id||O.value===e.id||A.value===e.id,command:()=>en(e)}),wt.value=t}function Et(e,t){if(Tt(t),typeof j.value?.show==`function`){j.value.show(e);return}j.value?.toggle(e)}let M=v([]),N=v(null),Dt=v([]),Ot=_(()=>pe(H.value,Dt.value,C.subject?.office_of_assignment||C.subject?.office||null,`dtr`)),P=v(null),F=v(!1),I=_(()=>Ot.value?.head?.id??H.value[0]?.id??null),kt=_(()=>{let e=H.value.find(e=>e.id===P.value)??null;if(!e)return null;let t=ue(le(e.titles??e.title),`dtr`),n=de(e.office_scopes??e.officeScopes);return{head:e,titles:t,underline:!0,showDesignation:!0,showOffice:n===null?t.length>0:n.includes(`dtr`),infoOrder:`designation_first`}}),L=_(()=>kt.value??Ot.value??null);async function At(){try{Dt.value=await me()}catch{Dt.value=[]}}let jt=v(!1),R=r({show:!1,html:``,title:``,size:`a4`}),z=r({work_days:[`monday`,`tuesday`,`wednesday`,`thursday`,`friday`],period_start_date:null,period_end_date:null}),Mt=_(()=>!!C.subject&&C.canManage),B=_(()=>N.value!==null),V=_(()=>B.value?C.updateAction:C.saveAction),H=_(()=>C.officeHeads??[]),U=_(()=>L.value?.head??null);c(I,()=>{!D.value||F.value||(P.value=I.value??null)});let W=_(()=>M.value.map(e=>e.work_date)),G=_(()=>!!U.value&&z.work_days.length>0&&z.period_start_date&&z.period_end_date&&!(0,S.default)(z.period_end_date).isBefore((0,S.default)(z.period_start_date),`day`)),Nt=_(()=>C.canManage&&!C.isSavingReport&&G.value&&W.value.length>0),Pt=_(()=>B.value?`Update Generated DTR`:`Generate DTR`),Ft=_(()=>H.value.length?U.value?G.value?B.value?`Update the time log below, then save your changes.`:`Fill in the time log below, then save to generate the DTR.`:`Select the schedule range to build the daily time log.`:`No signatory is available for this report.`:`Add at least one Part A office head signatory before generating DTR.`),It=_(()=>z.work_days.length===4?E.pm_departure_compressed:E.pm_departure_standard),Lt=_(()=>{let[e,t]=It.value;return`Randomizes each day within official hours — AM Arrival ${Z(E.am_arrival[0])}-${Z(E.am_arrival[1])}, AM Departure ${Z(E.am_departure[0])}-${Z(E.am_departure[1])}, PM Arrival ${Z(E.pm_arrival[0])}-${Z(E.pm_arrival[1])}, PM Departure ${Z(e)}-${Z(t)} (${z.work_days.length}-day week). Undertime set to 0h 0m.`}),K=_(()=>mn(z.period_start_date,z.period_end_date)),q=e=>[`am`,`pm`].includes(e.day_portion),Rt=_(()=>new Set(K.value.filter(e=>!q(e)).map(e=>e.event_date))),zt=_(()=>new Map(K.value.filter(q).map(e=>[e.event_date,e.day_portion]))),J=v(Bt());function Bt(){return typeof window>`u`?!1:window.localStorage.getItem(yt)===`1`}c(J,e=>{typeof window<`u`&&window.localStorage.setItem(yt,e?`1`:`0`)});function Vt(e){return e?J.value&&$(e.title)?.toUpperCase()||(e.event_type===`work_suspension`?`WORK SUSPENSION`:`HOLIDAY`):null}let Ht=_(()=>Q(C.subject?.office)||`SCHOLARSHIP PROGRAM`),Ut=_(()=>Q(C.subject?.display_name)||`______________________________`),Wt=_(()=>Q(C.subject?.designation||C.subject?.secondary_label)||`______________________________`),Gt=_(()=>$(U.value?.name||w.props.auth?.user?.name)||`______________________________`),Kt=_(()=>U.value?bn(L.value?.titles??[]):[$(w.props.auth?.user?.designation||w.props.auth?.user?.office_designation)||`Program Manager`]),qt=_(()=>$(U.value?.office||w.props.auth?.user?.office)),Jt=_(()=>L.value?.underline??!0);_(()=>L.value?.showDesignation??!0),_(()=>L.value?.showOffice??!0),_(()=>L.value?.infoOrder??`designation_first`);let Yt=_(()=>fe(L.value)),Xt=_(()=>C.subject?[C.subject.employee_no,C.subject.office,C.subject.designation||C.subject.secondary_label].filter(Boolean).join(` · `)||`DTR subject ready.`:`Select a subject to generate DTR.`),Zt=_(()=>C.subject?C.canManage?`Generate DTR from the action on the right.`:`Review the generated DTR records here.`:`Select a subject to generate DTR.`);n(At),c([()=>z.work_days.slice(),()=>z.period_start_date,()=>z.period_end_date],()=>{jt.value||!D.value||an()},{deep:!0});function Qt(){Mt.value&&(At(),fn(),P.value=I.value??null,F.value=!1,M.value=[],D.value=!0,an())}async function $t(e){if(!(!C.canManage||C.isSavingReport||C.isDeletingReport)){k.value=e.id;try{let{data:n}=await t.get(wn(e.id)),r=n.data;jt.value=!0,N.value=e.id,z.work_days=[...r.work_days??[]],z.period_start_date=pn(r.period_start_date),z.period_end_date=pn(r.period_end_date);let i=r.office_head_signatory_id;P.value=H.value.some(e=>e.id===i)?i:I.value??null,F.value=!0,M.value=dn(r.daily_values??[]).map(sn),D.value=!0}catch(e){fn(),M.value=[],T.add({severity:`error`,summary:`Error`,detail:e.response?.data?.message??`Could not load the saved DTR for editing.`,life:4e3})}finally{jt.value=!1,k.value=null}}}function en(e){!C.canManage||C.isSavingReport||C.isDeletingReport||window.confirm(`Delete the DTR record for ${Sn(e)}?`)&&(A.value=e.id,bt(`delete-report`,{report_id:e.id},{onSuccess:()=>{N.value===e.id&&X(),A.value=null},onError:()=>{A.value=null}}))}async function tn(e){O.value=e.id;try{let{data:n}=await t.get(wn(e.id)),r=n.data,i=he(C.officeHeads,r.office_head_signatory_id,`dtr`,r.signatory_show_office!==!1),a=mn(r.period_start_date,r.period_end_date),o=ve(ye,{documentRows:hn(r.period_start_date,r.period_end_date,r.work_days??[],r.daily_values??[],a),preparedByOffice:Ht.value,preparedByName:Ut.value,preparedByTitle:Wt.value,reviewerName:$(i.head?.name)||$(r.signatory_name)||Gt.value,reviewerTitles:r.office_head_signatory_id?bn(i.head?i.titles:r.signatory_titles):Kt.value,reviewerOffice:$(i.head?.office)||$(r.signatory_office)||qt.value,reviewerNameUnderline:!0,reviewerShowDesignation:r.signatory_show_designation!==!1,reviewerShowOffice:i.showOffice,reviewerInfoOrder:r.signatory_info_order===`office_first`?`office_first`:`designation_first`,documentPeriodLabel:yn(r.period_start_date,r.period_end_date)}),s=`DTR-${String(C.subject?.display_name??`DTR_${e.id}`).replace(/\s+/g,`_`)}-${(0,S.default)(r.period_start_date).format(`YYYYMMDD`)}`,c=`<style>@media screen { body { font-family: Arial, Helvetica, sans-serif; } } @media print { body { padding: 0; font-family: Arial, Helvetica, sans-serif; } } ${be}</style>${`<div class="dtr-print-sheet"><div class="dtr-card">${o}</div><div class="dtr-card">${o}</div></div>`}`;R.title=s,R.size=`a4`,R.html=xt(c,s,`a4`),R.show=!0}catch(e){T.add({severity:`error`,summary:`Error`,detail:e.response?.data?.message??`Could not open the saved DTR preview.`,life:4e3})}finally{O.value=null}}function nn(){if(!Nt.value)return;let e={period_start_date:gn(z.period_start_date),period_end_date:gn(z.period_end_date),work_days:[...z.work_days],office_head_signatory_id:P.value,daily_values:M.value.map(e=>({work_date:e.work_date,am_arrival:e.am_arrival||null,am_departure:e.am_departure||null,pm_arrival:e.pm_arrival||null,pm_departure:e.pm_departure||null,undertime_hours:Number(e.undertime_hours)||0,undertime_minutes:Number(e.undertime_minutes)||0,travel_label:$(e.travel_label)||null}))};if(B.value){bt(`update-report`,{report_id:N.value,...e},{onSuccess:()=>{X()}});return}bt(`save-report`,e,{onSuccess:()=>{X()}})}function rn(e){if(!(!C.canManage||C.isSavingReport)){if(z.work_days.includes(e)){z.work_days=z.work_days.filter(t=>t!==e);return}z.work_days=St.map(e=>e.value).filter(t=>t===e||z.work_days.includes(t))}}function an(){if(!G.value){M.value=[];return}let e=un(),t=new Map(M.value.map(e=>[e.work_date,e]));M.value=e.map(e=>sn(t.get(e)??cn(e)))}function on(e,t){let n=zt.value.get(e);return!!n&&String(t).startsWith(`${n}_`)}function sn(e){let t=zt.value.get(e.work_date);return t?{...e,[`${t}_arrival`]:``,[`${t}_departure`]:``}:e}function cn(e){return{work_date:e,am_arrival:``,am_departure:``,pm_arrival:``,pm_departure:``,undertime_hours:0,undertime_minutes:0,travel_label:``}}function ln(){if(!C.canManage||C.isSavingReport||!M.value.length)return;let[e,t]=It.value;M.value=M.value.map(n=>n.travel_label?n:sn({...n,am_arrival:Y(...E.am_arrival),am_departure:Y(...E.am_departure),pm_arrival:Y(...E.pm_arrival),pm_departure:Y(e,t),undertime_hours:0,undertime_minutes:0})),T.add({severity:`success`,summary:`Auto-filled`,detail:`Randomized ${M.value.length} work day${M.value.length===1?``:`s`} within official hours, with no undertime.`,life:3e3})}function Y(e,t){let n=e=>{let[t,n]=e.split(`:`).map(Number);return t*60+n},r=n(e),i=n(t),a=r+Math.floor(Math.random()*(i-r+1)),o=Math.floor(a/60),s=a%60;return`${String(o).padStart(2,`0`)}:${String(s).padStart(2,`0`)}`}function un(){let e=(0,S.default)(z.period_start_date),t=(0,S.default)(z.period_end_date),n=new Set(z.work_days),r=[],i=e.startOf(`day`);for(;!i.isAfter(t,`day`);){let e=i.format(`YYYY-MM-DD`);n.has(i.format(`dddd`).toLowerCase())&&!Rt.value.has(e)&&r.push(e),i=i.add(1,`day`)}return r}function dn(e){return(e??[]).map(e=>({work_date:e.work_date,am_arrival:e.am_arrival??``,am_departure:e.am_departure??``,pm_arrival:e.pm_arrival??``,pm_departure:e.pm_departure??``,undertime_hours:e.undertime_hours??0,undertime_minutes:e.undertime_minutes??0,travel_label:e.travel_label??``}))}function fn(){N.value=null}function X(){D.value=!1,fn(),M.value=[]}function pn(e){if(!e)return null;let t=(0,S.default)(e);return t.isValid()?t.toDate():null}function mn(e,t){if(!e||!t)return[];let n=(0,S.default)(e).startOf(`day`),r=(0,S.default)(t).endOf(`day`);return(C.calendarEvents??[]).filter(e=>{let t=(0,S.default)(e.event_date);return t.isValid()&&!t.isBefore(n,`day`)&&!t.isAfter(r,`day`)}).sort((e,t)=>e.event_date.localeCompare(t.event_date))}function hn(e,t,n,r,i=[]){if(!e||!t)return[];let a=new Set((n??[]).map(e=>String(e).toLowerCase())),o=new Map(i.filter(e=>!q(e)).map(e=>[e.event_date,e])),s=new Map(i.filter(q).map(e=>[e.event_date,e])),c=new Map((r??[]).map(e=>[e.work_date,e])),l=[],u=(0,S.default)(e).startOf(`day`),d=(0,S.default)(t).startOf(`day`);for(;!u.isAfter(d,`day`);){let e=u.format(`YYYY-MM-DD`),t=u.format(`dddd`).toLowerCase(),n=o.get(e);if(n){l.push({key:`special-${e}`,kind:n.event_type===`work_suspension`?`work_suspension`:`special`,day_number:u.date(),label:Vt(n)}),u=u.add(1,`day`);continue}if(!a.has(t)){l.push({key:`special-${e}`,kind:`offday`,day_number:u.date(),label:u.format(`dddd`).toUpperCase()}),u=u.add(1,`day`);continue}let r=$(c.get(e)?.travel_label);if(r){let e=[u],t=u.add(1,`day`);for(;!t.isAfter(d,`day`);){let n=t.format(`YYYY-MM-DD`),i=t.format(`dddd`).toLowerCase();if(o.has(n)||!a.has(i)||$(c.get(n)?.travel_label)!==r)break;e.push(t),t=t.add(1,`day`)}e.forEach((t,n)=>{l.push({key:`travel-${t.format(`YYYY-MM-DD`)}`,kind:`travel`,day_number:t.date(),label:n===0?`OB - ${r}`:null,rowspan:n===0?e.length:null,merged:n!==0})}),u=e[e.length-1].add(1,`day`);continue}let i=s.get(e);l.push({key:`work-${e}`,kind:`work`,day_number:u.date(),values:c.get(e)??cn(e),half_day_portion:i?.day_portion??null,half_day_label:Vt(i)}),u=u.add(1,`day`)}return l}function gn(e){return e?(0,S.default)(e).format(`YYYY-MM-DD`):``}function _n(e){return(0,S.default)(e).format(`MMM D`)}function vn(e){return(0,S.default)(e).format(`ddd`).toUpperCase()}function Z(e){return(0,S.default)(`2000-01-01T${e}`).format(`h:mm A`)}function yn(e,t){if(!e||!t)return`—`;let n=(0,S.default)(e),r=(0,S.default)(t);return!n.isValid()||!r.isValid()?`—`:n.year()===r.year()?n.month()===r.month()?`${n.format(`MMMM`).toUpperCase()} ${n.date()}-${r.date()}, ${r.format(`YYYY`)}`:`${n.format(`MMMM`).toUpperCase()} ${n.date()}-${r.format(`MMMM`).toUpperCase()} ${r.date()}, ${r.format(`YYYY`)}`:`${n.format(`MMMM`).toUpperCase()} ${n.date()}, ${n.format(`YYYY`)} - ${r.format(`MMMM`).toUpperCase()} ${r.date()}, ${r.format(`YYYY`)}`}function Q(e){let t=String(e??``).trim();return t?t.toUpperCase():``}function $(e){return String(e??``).trim()}function bn(e){return(Array.isArray(e)?e:[]).map(e=>$(e)).filter(Boolean)}function xn(e){return St.find(t=>t.value===e)?.label??e}function Sn(e){return`${(0,S.default)(e.period_start_date).format(`MMM D, YYYY`)} - ${(0,S.default)(e.period_end_date).format(`MMM D, YYYY`)}`}function Cn(e){return e?(0,S.default)(e).format(`MMM D, YYYY h:mm A`):`Saved`}function wn(e){return C.moduleType===`personal`?`/api/dtr/personal/reports/${e}`:`/api/dtr/employees/${C.subject?.id}/reports/${e}`}return(t,n)=>{let r=a(`AppIcon`),c=a(`Button`),_=a(`Tag`),v=a(`Select`),ae=a(`DatePicker`),oe=a(`FloatLabel`),se=a(`ToggleSwitch`),le=a(`Dialog`),ue=o(`tooltip`);return h(),x(`div`,xe,[b(`div`,Se,[b(`div`,Ce,[b(`div`,null,[b(`p`,we,p(e.subject?.display_name||`No subject selected`),1),b(`p`,Te,p(Xt.value),1),b(`p`,Ee,p(Zt.value),1)]),b(`div`,De,[f(c,{label:`Generate DTR`,severity:`info`,outlined:``,class:`rounded`,size:`small`,disabled:!Mt.value,onClick:Qt},{icon:i(()=>[f(r,{name:`FilePen`})]),_:1},8,[`disabled`])])])]),b(`div`,Oe,[n[8]||=b(`p`,{class:`ios-section-label`},`Generated DTR Records`,-1),b(`div`,ke,[e.reports.length?(h(),x(`div`,Ae,[(h(!0),x(y,null,m(e.reports,e=>(h(),x(`div`,{key:e.id,class:`rounded-2xl border border-surface-200 dark:border-surface-800 px-4 py-3 flex items-start justify-between gap-3 flex-wrap`},[b(`div`,je,[b(`p`,Me,p(Sn(e)),1),b(`p`,Ne,[te(p((e.work_days||[]).map(xn).join(`, `))+` `,1),e.generated_by_name?(h(),x(`span`,Pe,`· Generated by `+p(e.generated_by_name),1)):g(``,!0)])]),b(`div`,Fe,[f(_,{value:`${e.day_count} days`,severity:`secondary`},null,8,[`value`]),f(_,{value:Cn(e.created_at),severity:`info`},null,8,[`value`])]),b(`div`,Ie,[f(c,{label:`Actions`,severity:`secondary`,text:``,rounded:``,size:`small`,onClick:t=>Et(t,e)},{icon:i(()=>[f(r,{name:`Settings2`})]),_:1},8,[`onClick`])])]))),128))])):(h(),x(`div`,Le,[f(r,{name:`CalendarClock`,size:36,class:`block mb-3`}),n[7]||=b(`p`,{class:`text-sm`},`No DTR records generated yet.`,-1)]))])]),f(l(ce),{ref_key:`rowMenuRef`,ref:j,model:wt.value},{item:i(({item:e,label:t,props:n})=>[b(`a`,re(u(n.action)),[e.iconName?(h(),d(r,{key:0,name:e.iconName,size:16,class:`mr-2 shrink-0`},null,8,[`name`])):g(``,!0),b(`span`,re(u(n.label)),p(t),17)],16)]),_:1},8,[`model`]),f(le,{visible:D.value,"onUpdate:visible":n[5]||=e=>D.value=e,modal:``,header:Pt.value,draggable:!1,style:{width:`min(auto,96vw)`}},{footer:i(()=>[b(`div`,gt,[b(`p`,_t,p(Ft.value),1),b(`div`,vt,[f(c,{label:`Close`,severity:`secondary`,text:``,onClick:X}),f(c,{label:V.value.label,class:ee([`rounded`,V.value.morphClass]),size:`small`,loading:V.value.loading,disabled:!Nt.value||V.value.disabled,onClick:nn},{icon:i(()=>[V.value.state===`success`?(h(),d(r,{key:0,name:`Check`})):(h(),d(r,{key:1,name:B.value?`Save`:`Check`},null,8,[`name`]))]),_:1},8,[`label`,`loading`,`disabled`,`class`])])])]),default:i(()=>[b(`div`,Re,[b(`div`,ze,[b(`p`,Be,p(e.subject?.display_name),1),b(`p`,Ve,p(Xt.value),1)]),H.value.length?(h(),x(`div`,Ue,[b(`div`,We,[n[10]||=b(`label`,{class:`ios-label`},`Office Head Signatory`,-1),f(v,{modelValue:P.value,"onUpdate:modelValue":n[0]||=e=>P.value=e,options:H.value,optionLabel:`name`,optionValue:`id`,placeholder:`Select office head signatory`,class:`w-full`,disabled:!H.value.length,onChange:n[1]||=e=>F.value=!0},null,8,[`modelValue`,`options`,`disabled`])]),b(`div`,Ge,[b(`p`,{class:`font-medium text-surface-800 dark:text-surface-100`,style:ne(Jt.value?`display:inline-block;padding-bottom:2px;border-bottom:1px solid currentColor;`:``)},p(U.value?.name||`No signatory selected`),5),U.value?(h(),x(y,{key:0},[(h(!0),x(y,null,m(Yt.value,e=>(h(),x(`p`,{key:e,class:`text-surface-500`},p(e),1))),128)),Yt.value.length?g(``,!0):(h(),x(`p`,Ke,` Only the signatory name will appear under Verified and Approved. `))],64)):g(``,!0),n[11]||=b(`p`,{class:`text-xs text-surface-400 mt-2`},` Signatory from the Offices module: the office head, else its main office head, else the first office head. You may choose another office head. `,-1)])])):(h(),x(`div`,He,[...n[9]||=[b(`p`,{class:`text-sm font-medium text-amber-900 dark:text-amber-100`},`No signatory configured`,-1),b(`p`,{class:`text-sm text-amber-800/80 dark:text-amber-100/80 mt-1`},` Add at least one Part A office head in Signatories before generating DTR. `,-1)]])),b(`div`,qe,[n[14]||=b(`p`,{class:`text-xs uppercase tracking-[0.2em] text-surface-400 mb-2`},`Work Schedule`,-1),b(`div`,Je,[(h(),x(y,null,m(St,t=>b(`button`,{key:t.value,type:`button`,class:ee([`rounded-2xl px-3 py-2 text-sm border transition`,z.work_days.includes(t.value)?`border-sky-500 bg-sky-500 text-white`:`border-surface-200 bg-white text-surface-600 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-300`]),disabled:!e.canManage||e.isSavingReport,onClick:e=>rn(t.value)},p(t.label),11,Ye)),64))]),b(`div`,Xe,[f(oe,{variant:`on`},{default:i(()=>[n[12]||=b(`label`,{class:`ios-label`},`Start Date`,-1),f(ae,{modelValue:z.period_start_date,"onUpdate:modelValue":n[2]||=e=>z.period_start_date=e,class:`w-full`,showIcon:``,fluid:``,dateFormat:`MM d, yy`,disabled:!e.canManage||e.isSavingReport},null,8,[`modelValue`,`disabled`])]),_:1}),f(oe,{variant:`on`},{default:i(()=>[n[13]||=b(`label`,{class:`ios-label`},`End Date`,-1),f(ae,{modelValue:z.period_end_date,"onUpdate:modelValue":n[3]||=e=>z.period_end_date=e,class:`w-full`,showIcon:``,fluid:``,dateFormat:`MM d, yy`,disabled:!e.canManage||e.isSavingReport},null,8,[`modelValue`,`disabled`])]),_:1})])]),K.value.length?(h(),x(`div`,Ze,[n[16]||=b(`p`,{class:`text-sm font-medium text-amber-900 dark:text-amber-100`},`Excluded Calendar Dates`,-1),n[17]||=b(`p`,{class:`text-sm text-amber-800/80 dark:text-amber-100/80 mt-1`},` Full-day holidays or suspensions are skipped from the DTR draft. Half-day ones keep the date but leave the AM or PM time blank. `,-1),b(`div`,Qe,[(h(!0),x(y,null,m(K.value,e=>(h(),d(_,{key:`${e.event_date}-${e.title}`,value:`${_n(e.event_date)} · ${e.title}${q(e)?` (${e.day_portion.toUpperCase()} only)`:``}`,severity:`warn`},null,8,[`value`]))),128))]),b(`div`,$e,[f(se,{modelValue:J.value,"onUpdate:modelValue":n[4]||=e=>J.value=e,inputId:`dtr-use-event-titles`},null,8,[`modelValue`]),n[15]||=b(`label`,{for:`dtr-use-event-titles`,class:`text-sm text-amber-800/80 dark:text-amber-100/80`},` Use event titles on the DTR instead of HOLIDAY / WORK SUSPENSION `,-1)])])):g(``,!0),G.value?(h(),x(`div`,tt,[b(`div`,nt,[b(`div`,null,[b(`p`,rt,p(B.value?`Edit Saved Time Log`:`Edit Daily Time Log`),1),n[18]||=b(`p`,{class:`text-xs text-surface-400 mt-1`},` Leave a time blank if it does not apply for that day. Undertime hours/minutes default to 0 when empty. `,-1)]),b(`div`,it,[e.canManage?s((h(),d(c,{key:0,label:`Auto-fill (No Late/Undertime/Absent)`,severity:`success`,outlined:``,size:`small`,class:`rounded`,disabled:!W.value.length||e.isSavingReport,onClick:ln},{icon:i(()=>[f(r,{name:`Zap`})]),_:1},8,[`disabled`])),[[ue,Lt.value,void 0,{bottom:!0}]]):g(``,!0),f(_,{value:`${W.value.length} work day${W.value.length===1?``:`s`}`,severity:`secondary`},null,8,[`value`])])]),W.value.length?(h(),x(`div`,at,[b(`table`,ot,[b(`thead`,null,[b(`tr`,st,[n[19]||=b(`th`,{class:`min-w-[100px] border border-surface-200 dark:border-surface-700 px-3 py-2 text-left font-semibold text-surface-700 dark:text-surface-100`},` Date `,-1),(h(),x(y,null,m(Ct,e=>b(`th`,{key:e.field,class:`min-w-[110px] border border-surface-200 dark:border-surface-700 px-3 py-2 text-center font-semibold text-surface-700 dark:text-surface-100`},p(e.label),1)),64)),n[20]||=b(`th`,{class:`min-w-[180px] border border-surface-200 dark:border-surface-700 px-3 py-2 text-center font-semibold text-surface-700 dark:text-surface-100`},` Travel / OB `,-1)])]),b(`tbody`,null,[(h(!0),x(y,null,m(M.value,t=>(h(),x(`tr`,{key:t.work_date},[b(`td`,ct,[b(`p`,lt,p(_n(t.work_date)),1),b(`p`,ut,p(vn(t.work_date)),1)]),(h(),x(y,null,m(Ct,n=>b(`td`,{key:`${t.work_date}-${n.field}`,class:`border border-surface-200 dark:border-surface-700 px-3 py-2 align-middle text-center`},[n.type===`number`?s((h(),x(`input`,{key:0,"onUpdate:modelValue":e=>t[n.field]=e,type:`number`,min:n.min,max:n.max,class:`w-full rounded border border-surface-300 bg-white px-2 py-1.5 text-center text-sm text-surface-800 outline-none transition focus:border-sky-500 dark:border-surface-700 dark:bg-surface-950 dark:text-surface-100 disabled:opacity-40`,disabled:!e.canManage||e.isSavingReport||!!t.travel_label},null,8,dt)),[[ie,t[n.field],void 0,{number:!0}]]):s((h(),x(`input`,{key:1,"onUpdate:modelValue":e=>t[n.field]=e,type:`time`,class:`w-full rounded border border-surface-300 bg-white px-2 py-1.5 text-center text-sm text-surface-800 outline-none transition focus:border-sky-500 dark:border-surface-700 dark:bg-surface-950 dark:text-surface-100 disabled:opacity-40`,disabled:!e.canManage||e.isSavingReport||!!t.travel_label||on(t.work_date,n.field)},null,8,ft)),[[ie,t[n.field]]])])),64)),b(`td`,pt,[s(b(`input`,{"onUpdate:modelValue":e=>t.travel_label=e,type:`text`,placeholder:`e.g. El Nido, Dumaran`,class:`w-full rounded border border-surface-300 bg-white px-2 py-1.5 text-center text-sm text-surface-800 outline-none transition focus:border-sky-500 dark:border-surface-700 dark:bg-surface-950 dark:text-surface-100`,disabled:!e.canManage||e.isSavingReport},null,8,mt),[[ie,t.travel_label],[ue,`Marks this day as Official Business — consecutive days with the same text merge into one OB row on the DTR.`,void 0,{top:!0}]])])]))),128))])])])):(h(),x(`div`,ht,` No work dates were generated for the current schedule. Adjust the date range or selected work days. `))])):(h(),x(`div`,et,` Select the signatory and schedule range to edit daily time values. `))])]),_:1},8,[`visible`,`header`]),f(ge,{show:R.show,"onUpdate:show":n[6]||=e=>R.show=e,"html-doc":R.html,"paper-size":R.size,title:R.title},null,8,[`show`,`html-doc`,`paper-size`,`title`])])}}};export{C as default};