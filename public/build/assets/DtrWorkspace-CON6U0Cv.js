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
`,xe={class:`space-y-4`},Se={class:`ios-section pb-4`},Ce={class:`ios-card p-4 flex items-start justify-between gap-4 flex-wrap`},we={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},Te={class:`text-sm text-surface-500 mt-1`},Ee={class:`text-xs text-surface-400 mt-2`},De={class:`flex flex-wrap items-center justify-end gap-2`},Oe={class:`ios-section pb-4`},ke={class:`ios-card p-4`},Ae={key:0,class:`space-y-3`},je={class:`flex-1 min-w-0`},Me={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},Ne={class:`text-xs text-surface-400 mt-1`},Pe={key:0},Fe={class:`flex items-center gap-2 flex-wrap flex-shrink-0`},Ie={class:`flex-1 flex justify-end`},Le={key:1,class:`text-center py-8 text-surface-400`},Re={class:`space-y-4`},ze={class:`rounded-2xl border border-surface-200 dark:border-surface-800 px-4 py-3`},Be={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},Ve={class:`text-xs text-surface-400 mt-1`},He={key:0,class:`rounded-2xl border border-amber-200 bg-amber-50 dark:border-amber-400/20 dark:bg-amber-950/20 p-4`},Ue={key:1,class:`ios-card p-4`},We={class:`ios-form-group mb-3`},Ge={class:`space-y-1 text-sm`},Ke={key:0,class:`text-surface-400`},qe={class:`ios-card p-4 flex items-start justify-between gap-4 flex-wrap`},Je={class:`flex flex-wrap gap-2`},Ye=[`disabled`,`onClick`],Xe={class:`flex flex-wrap gap-4`},Ze={key:2,class:`rounded-2xl border border-amber-200 bg-amber-50 dark:border-amber-400/20 dark:bg-amber-950/20 p-4`},Qe={class:`mt-3 flex flex-wrap gap-2`},$e={key:3,class:`rounded-2xl border border-dashed border-surface-300 dark:border-surface-700 p-5 text-sm text-surface-500`},et={key:4,class:`ios-card p-4`},tt={class:`flex items-start justify-between gap-3 flex-wrap mb-3`},nt={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},rt={class:`flex items-center gap-2 flex-wrap`},it={key:0,class:`overflow-auto`},at={class:`min-w-full border-collapse text-xs striped-table`},ot={class:`bg-surface-50 dark:bg-surface-900/60`},st={class:`border border-surface-200 dark:border-surface-700 px-3 py-2 align-top text-surface-700 dark:text-surface-200`},ct={class:`font-semibold`},lt={class:`mt-1 text-[11px] uppercase tracking-[0.14em] text-surface-400`},ut=[`onUpdate:modelValue`,`min`,`max`,`disabled`],dt=[`onUpdate:modelValue`,`disabled`],ft={class:`border border-surface-200 dark:border-surface-700 px-3 py-2 align-middle text-center`},pt=[`onUpdate:modelValue`,`disabled`],mt={key:1,class:`rounded-2xl border border-dashed border-surface-300 dark:border-surface-700 p-5 text-sm text-surface-500`},ht={class:`flex w-full items-center justify-between gap-3 flex-wrap`},gt={class:`text-xs text-surface-400`},_t={class:`flex items-center gap-2 flex-wrap`},C={__name:`DtrWorkspace`,props:{moduleType:{type:String,required:!0},subject:{type:Object,default:null},reports:{type:Array,default:()=>[]},calendarEvents:{type:Array,default:()=>[]},officeHeads:{type:Array,default:()=>[]},canManage:{type:Boolean,default:!1},isSavingReport:{type:Boolean,default:!1},isDeletingReport:{type:Boolean,default:!1},saveAction:{type:Object,default:()=>({state:`idle`,label:`Save DTR`,loading:!1,disabled:!1,morphClass:``})},updateAction:{type:Object,default:()=>({state:`idle`,label:`Update DTR`,loading:!1,disabled:!1,morphClass:``})}},emits:[`save-report`,`update-report`,`delete-report`],setup(e,{emit:se}){let C=e,w=se,T=ae(),E=oe(),{buildHtmlDoc:vt}=_e(),yt=[{label:`Mon`,value:`monday`},{label:`Tue`,value:`tuesday`},{label:`Wed`,value:`wednesday`},{label:`Thu`,value:`thursday`},{label:`Fri`,value:`friday`},{label:`Sat`,value:`saturday`},{label:`Sun`,value:`sunday`}],bt=[{field:`am_arrival`,label:`AM Arrival`,type:`time`},{field:`am_departure`,label:`AM Departure`,type:`time`},{field:`pm_arrival`,label:`PM Arrival`,type:`time`},{field:`pm_departure`,label:`PM Departure`,type:`time`},{field:`undertime_hours`,label:`Undertime Hrs.`,type:`number`,min:0,max:23},{field:`undertime_minutes`,label:`Undertime Mins.`,type:`number`,min:0,max:59}],D={am_arrival:[`07:00`,`08:00`],am_departure:[`12:00`,`12:29`],pm_arrival:[`12:30`,`13:00`],pm_departure_compressed:[`19:00`,`19:30`],pm_departure_standard:[`17:00`,`17:30`]},O=v(!1),k=v(null),A=v(null),j=v(null),M=v(null),xt=v([]);function St(e){let t=[{label:`Preview`,iconName:`Eye`,disabled:k.value===e.id||A.value===e.id||j.value===e.id,command:()=>Xt(e)}];C.canManage&&t.push({label:`Edit`,iconName:`Pencil`,disabled:C.isSavingReport||C.isDeletingReport||k.value===e.id||j.value===e.id||A.value===e.id,command:()=>Jt(e)},{label:`Delete`,iconName:`Trash2`,class:`text-red-500`,disabled:C.isSavingReport||C.isDeletingReport||A.value===e.id||k.value===e.id||j.value===e.id,command:()=>Yt(e)}),xt.value=t}function Ct(e,t){if(St(t),typeof M.value?.show==`function`){M.value.show(e);return}M.value?.toggle(e)}let N=v([]),P=v(null),wt=v([]),Tt=_(()=>pe(U.value,wt.value,C.subject?.office_of_assignment||C.subject?.office||null,`dtr`)),F=v(null),I=v(!1),L=_(()=>Tt.value?.head?.id??U.value[0]?.id??null),Et=_(()=>{let e=U.value.find(e=>e.id===F.value)??null;if(!e)return null;let t=ue(le(e.titles??e.title),`dtr`),n=de(e.office_scopes??e.officeScopes);return{head:e,titles:t,underline:!0,showDesignation:!0,showOffice:n===null?t.length>0:n.includes(`dtr`),infoOrder:`designation_first`}}),R=_(()=>Et.value??Tt.value??null);async function Dt(){try{wt.value=await me()}catch{wt.value=[]}}let Ot=v(!1),z=r({show:!1,html:``,title:``,size:`a4`}),B=r({work_days:[`monday`,`tuesday`,`wednesday`,`thursday`,`friday`],period_start_date:null,period_end_date:null}),kt=_(()=>!!C.subject&&C.canManage),V=_(()=>P.value!==null),H=_(()=>V.value?C.updateAction:C.saveAction),U=_(()=>C.officeHeads??[]),W=_(()=>R.value?.head??null);c(L,()=>{!O.value||I.value||(F.value=L.value??null)});let G=_(()=>N.value.map(e=>e.work_date)),K=_(()=>!!W.value&&B.work_days.length>0&&B.period_start_date&&B.period_end_date&&!(0,S.default)(B.period_end_date).isBefore((0,S.default)(B.period_start_date),`day`)),At=_(()=>C.canManage&&!C.isSavingReport&&K.value&&G.value.length>0),jt=_(()=>V.value?`Update Generated DTR`:`Generate DTR`),Mt=_(()=>U.value.length?W.value?K.value?V.value?`Update the time log below, then save your changes.`:`Fill in the time log below, then save to generate the DTR.`:`Select the schedule range to build the daily time log.`:`No signatory is available for this report.`:`Add at least one Part A office head signatory before generating DTR.`),Nt=_(()=>B.work_days.length===4?D.pm_departure_compressed:D.pm_departure_standard),Pt=_(()=>{let[e,t]=Nt.value;return`Randomizes each day within official hours — AM Arrival ${Z(D.am_arrival[0])}-${Z(D.am_arrival[1])}, AM Departure ${Z(D.am_departure[0])}-${Z(D.am_departure[1])}, PM Arrival ${Z(D.pm_arrival[0])}-${Z(D.pm_arrival[1])}, PM Departure ${Z(e)}-${Z(t)} (${B.work_days.length}-day week). Undertime set to 0h 0m.`}),q=_(()=>ln(B.period_start_date,B.period_end_date)),J=e=>[`am`,`pm`].includes(e.day_portion),Ft=_(()=>new Set(q.value.filter(e=>!J(e)).map(e=>e.event_date))),It=_(()=>new Map(q.value.filter(J).map(e=>[e.event_date,e.day_portion]))),Lt=_(()=>Q(C.subject?.office)||`SCHOLARSHIP PROGRAM`),Rt=_(()=>Q(C.subject?.display_name)||`______________________________`),zt=_(()=>Q(C.subject?.designation||C.subject?.secondary_label)||`______________________________`),Bt=_(()=>$(W.value?.name||T.props.auth?.user?.name)||`______________________________`),Vt=_(()=>W.value?hn(R.value?.titles??[]):[$(T.props.auth?.user?.designation||T.props.auth?.user?.office_designation)||`Program Manager`]),Ht=_(()=>$(W.value?.office||T.props.auth?.user?.office)),Ut=_(()=>R.value?.underline??!0);_(()=>R.value?.showDesignation??!0),_(()=>R.value?.showOffice??!0),_(()=>R.value?.infoOrder??`designation_first`);let Wt=_(()=>fe(R.value)),Gt=_(()=>C.subject?[C.subject.employee_no,C.subject.office,C.subject.designation||C.subject.secondary_label].filter(Boolean).join(` · `)||`DTR subject ready.`:`Select a subject to generate DTR.`),Kt=_(()=>C.subject?C.canManage?`Generate DTR from the action on the right.`:`Review the generated DTR records here.`:`Select a subject to generate DTR.`);n(Dt),c([()=>B.work_days.slice(),()=>B.period_start_date,()=>B.period_end_date],()=>{Ot.value||!O.value||$t()},{deep:!0});function qt(){kt.value&&(Dt(),sn(),F.value=L.value??null,I.value=!1,N.value=[],O.value=!0,$t())}async function Jt(e){if(!(!C.canManage||C.isSavingReport||C.isDeletingReport)){A.value=e.id;try{let{data:n}=await t.get(yn(e.id)),r=n.data;Ot.value=!0,P.value=e.id,B.work_days=[...r.work_days??[]],B.period_start_date=cn(r.period_start_date),B.period_end_date=cn(r.period_end_date);let i=r.office_head_signatory_id;F.value=U.value.some(e=>e.id===i)?i:L.value??null,I.value=!0,N.value=on(r.daily_values??[]),O.value=!0}catch(e){sn(),N.value=[],E.add({severity:`error`,summary:`Error`,detail:e.response?.data?.message??`Could not load the saved DTR for editing.`,life:4e3})}finally{Ot.value=!1,A.value=null}}}function Yt(e){!C.canManage||C.isSavingReport||C.isDeletingReport||window.confirm(`Delete the DTR record for ${_n(e)}?`)&&(j.value=e.id,w(`delete-report`,{report_id:e.id},{onSuccess:()=>{P.value===e.id&&X(),j.value=null},onError:()=>{j.value=null}}))}async function Xt(e){k.value=e.id;try{let{data:n}=await t.get(yn(e.id)),r=n.data,i=he(C.officeHeads,r.office_head_signatory_id,`dtr`,r.signatory_show_office!==!1),a=ln(r.period_start_date,r.period_end_date),o=ve(ye,{documentRows:un(r.period_start_date,r.period_end_date,r.work_days??[],r.daily_values??[],a),preparedByOffice:Lt.value,preparedByName:Rt.value,preparedByTitle:zt.value,reviewerName:$(i.head?.name)||$(r.signatory_name)||Bt.value,reviewerTitles:r.office_head_signatory_id?hn(i.head?i.titles:r.signatory_titles):Vt.value,reviewerOffice:$(i.head?.office)||$(r.signatory_office)||Ht.value,reviewerNameUnderline:!0,reviewerShowDesignation:r.signatory_show_designation!==!1,reviewerShowOffice:i.showOffice,reviewerInfoOrder:r.signatory_info_order===`office_first`?`office_first`:`designation_first`,documentPeriodLabel:mn(r.period_start_date,r.period_end_date)}),s=`DTR-${String(C.subject?.display_name??`DTR_${e.id}`).replace(/\s+/g,`_`)}-${(0,S.default)(r.period_start_date).format(`YYYYMMDD`)}`,c=`<style>@media screen { body { font-family: Arial, Helvetica, sans-serif; } } @media print { body { padding: 0; font-family: Arial, Helvetica, sans-serif; } } ${be}</style>${`<div class="dtr-print-sheet"><div class="dtr-card">${o}</div><div class="dtr-card">${o}</div></div>`}`;z.title=s,z.size=`a4`,z.html=vt(c,s,`a4`),z.show=!0}catch(e){E.add({severity:`error`,summary:`Error`,detail:e.response?.data?.message??`Could not open the saved DTR preview.`,life:4e3})}finally{k.value=null}}function Zt(){if(!At.value)return;let e={period_start_date:dn(B.period_start_date),period_end_date:dn(B.period_end_date),work_days:[...B.work_days],office_head_signatory_id:F.value,daily_values:N.value.map(e=>({work_date:e.work_date,am_arrival:e.am_arrival||null,am_departure:e.am_departure||null,pm_arrival:e.pm_arrival||null,pm_departure:e.pm_departure||null,undertime_hours:Number(e.undertime_hours)||0,undertime_minutes:Number(e.undertime_minutes)||0,travel_label:$(e.travel_label)||null}))};if(V.value){w(`update-report`,{report_id:P.value,...e},{onSuccess:()=>{X()}});return}w(`save-report`,e,{onSuccess:()=>{X()}})}function Qt(e){if(!(!C.canManage||C.isSavingReport)){if(B.work_days.includes(e)){B.work_days=B.work_days.filter(t=>t!==e);return}B.work_days=yt.map(e=>e.value).filter(t=>t===e||B.work_days.includes(t))}}function $t(){if(!K.value){N.value=[];return}let e=an(),t=new Map(N.value.map(e=>[e.work_date,e]));N.value=e.map(e=>tn(t.get(e)??nn(e)))}function en(e,t){let n=It.value.get(e);return!!n&&String(t).startsWith(`${n}_`)}function tn(e){let t=It.value.get(e.work_date);return t?{...e,[`${t}_arrival`]:``,[`${t}_departure`]:``}:e}function nn(e){return{work_date:e,am_arrival:``,am_departure:``,pm_arrival:``,pm_departure:``,undertime_hours:0,undertime_minutes:0,travel_label:``}}function rn(){if(!C.canManage||C.isSavingReport||!N.value.length)return;let[e,t]=Nt.value;N.value=N.value.map(n=>n.travel_label?n:tn({...n,am_arrival:Y(...D.am_arrival),am_departure:Y(...D.am_departure),pm_arrival:Y(...D.pm_arrival),pm_departure:Y(e,t),undertime_hours:0,undertime_minutes:0})),E.add({severity:`success`,summary:`Auto-filled`,detail:`Randomized ${N.value.length} work day${N.value.length===1?``:`s`} within official hours, with no undertime.`,life:3e3})}function Y(e,t){let n=e=>{let[t,n]=e.split(`:`).map(Number);return t*60+n},r=n(e),i=n(t),a=r+Math.floor(Math.random()*(i-r+1)),o=Math.floor(a/60),s=a%60;return`${String(o).padStart(2,`0`)}:${String(s).padStart(2,`0`)}`}function an(){let e=(0,S.default)(B.period_start_date),t=(0,S.default)(B.period_end_date),n=new Set(B.work_days),r=[],i=e.startOf(`day`);for(;!i.isAfter(t,`day`);){let e=i.format(`YYYY-MM-DD`);n.has(i.format(`dddd`).toLowerCase())&&!Ft.value.has(e)&&r.push(e),i=i.add(1,`day`)}return r}function on(e){return(e??[]).map(e=>({work_date:e.work_date,am_arrival:e.am_arrival??``,am_departure:e.am_departure??``,pm_arrival:e.pm_arrival??``,pm_departure:e.pm_departure??``,undertime_hours:e.undertime_hours??0,undertime_minutes:e.undertime_minutes??0,travel_label:e.travel_label??``}))}function sn(){P.value=null}function X(){O.value=!1,sn(),N.value=[]}function cn(e){if(!e)return null;let t=(0,S.default)(e);return t.isValid()?t.toDate():null}function ln(e,t){if(!e||!t)return[];let n=(0,S.default)(e).startOf(`day`),r=(0,S.default)(t).endOf(`day`);return(C.calendarEvents??[]).filter(e=>{let t=(0,S.default)(e.event_date);return t.isValid()&&!t.isBefore(n,`day`)&&!t.isAfter(r,`day`)}).sort((e,t)=>e.event_date.localeCompare(t.event_date))}function un(e,t,n,r,i=[]){if(!e||!t)return[];let a=new Set((n??[]).map(e=>String(e).toLowerCase())),o=new Map(i.filter(e=>!J(e)).map(e=>[e.event_date,e])),s=new Map(i.filter(J).map(e=>[e.event_date,e])),c=new Map((r??[]).map(e=>[e.work_date,e])),l=[],u=(0,S.default)(e).startOf(`day`),d=(0,S.default)(t).startOf(`day`);for(;!u.isAfter(d,`day`);){let e=u.format(`YYYY-MM-DD`),t=u.format(`dddd`).toLowerCase(),n=o.get(e);if(n){l.push({key:`special-${e}`,kind:n.event_type===`work_suspension`?`work_suspension`:`special`,day_number:u.date(),label:n.event_type===`work_suspension`?`WORK SUSPENSION`:`HOLIDAY`}),u=u.add(1,`day`);continue}if(!a.has(t)){l.push({key:`special-${e}`,kind:`offday`,day_number:u.date(),label:u.format(`dddd`).toUpperCase()}),u=u.add(1,`day`);continue}let r=$(c.get(e)?.travel_label);if(r){let e=[u],t=u.add(1,`day`);for(;!t.isAfter(d,`day`);){let n=t.format(`YYYY-MM-DD`),i=t.format(`dddd`).toLowerCase();if(o.has(n)||!a.has(i)||$(c.get(n)?.travel_label)!==r)break;e.push(t),t=t.add(1,`day`)}e.forEach((t,n)=>{l.push({key:`travel-${t.format(`YYYY-MM-DD`)}`,kind:`travel`,day_number:t.date(),label:n===0?`OB - ${r}`:null,rowspan:n===0?e.length:null,merged:n!==0})}),u=e[e.length-1].add(1,`day`);continue}let i=s.get(e);l.push({key:`work-${e}`,kind:`work`,day_number:u.date(),values:c.get(e)??nn(e),half_day_portion:i?.day_portion??null,half_day_label:i?i.event_type===`work_suspension`?`WORK SUSPENSION`:`HOLIDAY`:null}),u=u.add(1,`day`)}return l}function dn(e){return e?(0,S.default)(e).format(`YYYY-MM-DD`):``}function fn(e){return(0,S.default)(e).format(`MMM D`)}function pn(e){return(0,S.default)(e).format(`ddd`).toUpperCase()}function Z(e){return(0,S.default)(`2000-01-01T${e}`).format(`h:mm A`)}function mn(e,t){if(!e||!t)return`—`;let n=(0,S.default)(e),r=(0,S.default)(t);return!n.isValid()||!r.isValid()?`—`:n.year()===r.year()?n.month()===r.month()?`${n.format(`MMMM`).toUpperCase()} ${n.date()}-${r.date()}, ${r.format(`YYYY`)}`:`${n.format(`MMMM`).toUpperCase()} ${n.date()}-${r.format(`MMMM`).toUpperCase()} ${r.date()}, ${r.format(`YYYY`)}`:`${n.format(`MMMM`).toUpperCase()} ${n.date()}, ${n.format(`YYYY`)} - ${r.format(`MMMM`).toUpperCase()} ${r.date()}, ${r.format(`YYYY`)}`}function Q(e){let t=String(e??``).trim();return t?t.toUpperCase():``}function $(e){return String(e??``).trim()}function hn(e){return(Array.isArray(e)?e:[]).map(e=>$(e)).filter(Boolean)}function gn(e){return yt.find(t=>t.value===e)?.label??e}function _n(e){return`${(0,S.default)(e.period_start_date).format(`MMM D, YYYY`)} - ${(0,S.default)(e.period_end_date).format(`MMM D, YYYY`)}`}function vn(e){return e?(0,S.default)(e).format(`MMM D, YYYY h:mm A`):`Saved`}function yn(e){return C.moduleType===`personal`?`/api/dtr/personal/reports/${e}`:`/api/dtr/employees/${C.subject?.id}/reports/${e}`}return(t,n)=>{let r=a(`AppIcon`),c=a(`Button`),_=a(`Tag`),v=a(`Select`),ae=a(`DatePicker`),oe=a(`FloatLabel`),se=a(`Dialog`),le=o(`tooltip`);return h(),x(`div`,xe,[b(`div`,Se,[b(`div`,Ce,[b(`div`,null,[b(`p`,we,p(e.subject?.display_name||`No subject selected`),1),b(`p`,Te,p(Gt.value),1),b(`p`,Ee,p(Kt.value),1)]),b(`div`,De,[f(c,{label:`Generate DTR`,severity:`info`,outlined:``,class:`rounded`,size:`small`,disabled:!kt.value,onClick:qt},{icon:i(()=>[f(r,{name:`FilePen`})]),_:1},8,[`disabled`])])])]),b(`div`,Oe,[n[7]||=b(`p`,{class:`ios-section-label`},`Generated DTR Records`,-1),b(`div`,ke,[e.reports.length?(h(),x(`div`,Ae,[(h(!0),x(y,null,m(e.reports,e=>(h(),x(`div`,{key:e.id,class:`rounded-2xl border border-surface-200 dark:border-surface-800 px-4 py-3 flex items-start justify-between gap-3 flex-wrap`},[b(`div`,je,[b(`p`,Me,p(_n(e)),1),b(`p`,Ne,[te(p((e.work_days||[]).map(gn).join(`, `))+` `,1),e.generated_by_name?(h(),x(`span`,Pe,`· Generated by `+p(e.generated_by_name),1)):g(``,!0)])]),b(`div`,Fe,[f(_,{value:`${e.day_count} days`,severity:`secondary`},null,8,[`value`]),f(_,{value:vn(e.created_at),severity:`info`},null,8,[`value`])]),b(`div`,Ie,[f(c,{label:`Actions`,severity:`secondary`,text:``,rounded:``,size:`small`,onClick:t=>Ct(t,e)},{icon:i(()=>[f(r,{name:`Settings2`})]),_:1},8,[`onClick`])])]))),128))])):(h(),x(`div`,Le,[f(r,{name:`CalendarClock`,size:36,class:`block mb-3`}),n[6]||=b(`p`,{class:`text-sm`},`No DTR records generated yet.`,-1)]))])]),f(l(ce),{ref_key:`rowMenuRef`,ref:M,model:xt.value},{item:i(({item:e,label:t,props:n})=>[b(`a`,re(u(n.action)),[e.iconName?(h(),d(r,{key:0,name:e.iconName,size:16,class:`mr-2 shrink-0`},null,8,[`name`])):g(``,!0),b(`span`,re(u(n.label)),p(t),17)],16)]),_:1},8,[`model`]),f(se,{visible:O.value,"onUpdate:visible":n[4]||=e=>O.value=e,modal:``,header:jt.value,draggable:!1,style:{width:`min(auto,96vw)`}},{footer:i(()=>[b(`div`,ht,[b(`p`,gt,p(Mt.value),1),b(`div`,_t,[f(c,{label:`Close`,severity:`secondary`,text:``,onClick:X}),f(c,{label:H.value.label,class:ee([`rounded`,H.value.morphClass]),size:`small`,loading:H.value.loading,disabled:!At.value||H.value.disabled,onClick:Zt},{icon:i(()=>[H.value.state===`success`?(h(),d(r,{key:0,name:`Check`})):(h(),d(r,{key:1,name:V.value?`Save`:`Check`},null,8,[`name`]))]),_:1},8,[`label`,`loading`,`disabled`,`class`])])])]),default:i(()=>[b(`div`,Re,[b(`div`,ze,[b(`p`,Be,p(e.subject?.display_name),1),b(`p`,Ve,p(Gt.value),1)]),U.value.length?(h(),x(`div`,Ue,[b(`div`,We,[n[9]||=b(`label`,{class:`ios-label`},`Office Head Signatory`,-1),f(v,{modelValue:F.value,"onUpdate:modelValue":n[0]||=e=>F.value=e,options:U.value,optionLabel:`name`,optionValue:`id`,placeholder:`Select office head signatory`,class:`w-full`,disabled:!U.value.length,onChange:n[1]||=e=>I.value=!0},null,8,[`modelValue`,`options`,`disabled`])]),b(`div`,Ge,[b(`p`,{class:`font-medium text-surface-800 dark:text-surface-100`,style:ne(Ut.value?`display:inline-block;padding-bottom:2px;border-bottom:1px solid currentColor;`:``)},p(W.value?.name||`No signatory selected`),5),W.value?(h(),x(y,{key:0},[(h(!0),x(y,null,m(Wt.value,e=>(h(),x(`p`,{key:e,class:`text-surface-500`},p(e),1))),128)),Wt.value.length?g(``,!0):(h(),x(`p`,Ke,` Only the signatory name will appear under Verified and Approved. `))],64)):g(``,!0),n[10]||=b(`p`,{class:`text-xs text-surface-400 mt-2`},` Signatory from the Offices module: the office head, else its main office head, else the first office head. You may choose another office head. `,-1)])])):(h(),x(`div`,He,[...n[8]||=[b(`p`,{class:`text-sm font-medium text-amber-900 dark:text-amber-100`},`No signatory configured`,-1),b(`p`,{class:`text-sm text-amber-800/80 dark:text-amber-100/80 mt-1`},` Add at least one Part A office head in Signatories before generating DTR. `,-1)]])),b(`div`,qe,[n[13]||=b(`p`,{class:`text-xs uppercase tracking-[0.2em] text-surface-400 mb-2`},`Work Schedule`,-1),b(`div`,Je,[(h(),x(y,null,m(yt,t=>b(`button`,{key:t.value,type:`button`,class:ee([`rounded-2xl px-3 py-2 text-sm border transition`,B.work_days.includes(t.value)?`border-sky-500 bg-sky-500 text-white`:`border-surface-200 bg-white text-surface-600 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-300`]),disabled:!e.canManage||e.isSavingReport,onClick:e=>Qt(t.value)},p(t.label),11,Ye)),64))]),b(`div`,Xe,[f(oe,{variant:`on`},{default:i(()=>[n[11]||=b(`label`,{class:`ios-label`},`Start Date`,-1),f(ae,{modelValue:B.period_start_date,"onUpdate:modelValue":n[2]||=e=>B.period_start_date=e,class:`w-full`,showIcon:``,fluid:``,dateFormat:`MM d, yy`,disabled:!e.canManage||e.isSavingReport},null,8,[`modelValue`,`disabled`])]),_:1}),f(oe,{variant:`on`},{default:i(()=>[n[12]||=b(`label`,{class:`ios-label`},`End Date`,-1),f(ae,{modelValue:B.period_end_date,"onUpdate:modelValue":n[3]||=e=>B.period_end_date=e,class:`w-full`,showIcon:``,fluid:``,dateFormat:`MM d, yy`,disabled:!e.canManage||e.isSavingReport},null,8,[`modelValue`,`disabled`])]),_:1})])]),q.value.length?(h(),x(`div`,Ze,[n[14]||=b(`p`,{class:`text-sm font-medium text-amber-900 dark:text-amber-100`},`Excluded Calendar Dates`,-1),n[15]||=b(`p`,{class:`text-sm text-amber-800/80 dark:text-amber-100/80 mt-1`},` Full-day holidays or suspensions are skipped from the DTR draft. Half-day ones keep the date but leave the AM or PM time blank. `,-1),b(`div`,Qe,[(h(!0),x(y,null,m(q.value,e=>(h(),d(_,{key:`${e.event_date}-${e.title}`,value:`${fn(e.event_date)} · ${e.title}${J(e)?` (${e.day_portion.toUpperCase()} only)`:``}`,severity:`warn`},null,8,[`value`]))),128))])])):g(``,!0),K.value?(h(),x(`div`,et,[b(`div`,tt,[b(`div`,null,[b(`p`,nt,p(V.value?`Edit Saved Time Log`:`Edit Daily Time Log`),1),n[16]||=b(`p`,{class:`text-xs text-surface-400 mt-1`},` Leave a time blank if it does not apply for that day. Undertime hours/minutes default to 0 when empty. `,-1)]),b(`div`,rt,[e.canManage?s((h(),d(c,{key:0,label:`Auto-fill (No Late/Undertime/Absent)`,severity:`success`,outlined:``,size:`small`,class:`rounded`,disabled:!G.value.length||e.isSavingReport,onClick:rn},{icon:i(()=>[f(r,{name:`Zap`})]),_:1},8,[`disabled`])),[[le,Pt.value,void 0,{bottom:!0}]]):g(``,!0),f(_,{value:`${G.value.length} work day${G.value.length===1?``:`s`}`,severity:`secondary`},null,8,[`value`])])]),G.value.length?(h(),x(`div`,it,[b(`table`,at,[b(`thead`,null,[b(`tr`,ot,[n[17]||=b(`th`,{class:`min-w-[100px] border border-surface-200 dark:border-surface-700 px-3 py-2 text-left font-semibold text-surface-700 dark:text-surface-100`},` Date `,-1),(h(),x(y,null,m(bt,e=>b(`th`,{key:e.field,class:`min-w-[110px] border border-surface-200 dark:border-surface-700 px-3 py-2 text-center font-semibold text-surface-700 dark:text-surface-100`},p(e.label),1)),64)),n[18]||=b(`th`,{class:`min-w-[180px] border border-surface-200 dark:border-surface-700 px-3 py-2 text-center font-semibold text-surface-700 dark:text-surface-100`},` Travel / OB `,-1)])]),b(`tbody`,null,[(h(!0),x(y,null,m(N.value,t=>(h(),x(`tr`,{key:t.work_date},[b(`td`,st,[b(`p`,ct,p(fn(t.work_date)),1),b(`p`,lt,p(pn(t.work_date)),1)]),(h(),x(y,null,m(bt,n=>b(`td`,{key:`${t.work_date}-${n.field}`,class:`border border-surface-200 dark:border-surface-700 px-3 py-2 align-middle text-center`},[n.type===`number`?s((h(),x(`input`,{key:0,"onUpdate:modelValue":e=>t[n.field]=e,type:`number`,min:n.min,max:n.max,class:`w-full rounded border border-surface-300 bg-white px-2 py-1.5 text-center text-sm text-surface-800 outline-none transition focus:border-sky-500 dark:border-surface-700 dark:bg-surface-950 dark:text-surface-100 disabled:opacity-40`,disabled:!e.canManage||e.isSavingReport||!!t.travel_label},null,8,ut)),[[ie,t[n.field],void 0,{number:!0}]]):s((h(),x(`input`,{key:1,"onUpdate:modelValue":e=>t[n.field]=e,type:`time`,class:`w-full rounded border border-surface-300 bg-white px-2 py-1.5 text-center text-sm text-surface-800 outline-none transition focus:border-sky-500 dark:border-surface-700 dark:bg-surface-950 dark:text-surface-100 disabled:opacity-40`,disabled:!e.canManage||e.isSavingReport||!!t.travel_label||en(t.work_date,n.field)},null,8,dt)),[[ie,t[n.field]]])])),64)),b(`td`,ft,[s(b(`input`,{"onUpdate:modelValue":e=>t.travel_label=e,type:`text`,placeholder:`e.g. El Nido, Dumaran`,class:`w-full rounded border border-surface-300 bg-white px-2 py-1.5 text-center text-sm text-surface-800 outline-none transition focus:border-sky-500 dark:border-surface-700 dark:bg-surface-950 dark:text-surface-100`,disabled:!e.canManage||e.isSavingReport},null,8,pt),[[ie,t.travel_label],[le,`Marks this day as Official Business — consecutive days with the same text merge into one OB row on the DTR.`,void 0,{top:!0}]])])]))),128))])])])):(h(),x(`div`,mt,` No work dates were generated for the current schedule. Adjust the date range or selected work days. `))])):(h(),x(`div`,$e,` Select the signatory and schedule range to edit daily time values. `))])]),_:1},8,[`visible`,`header`]),f(ge,{show:z.show,"onUpdate:show":n[5]||=e=>z.show=e,"html-doc":z.html,"paper-size":z.size,title:z.title},null,8,[`show`,`html-doc`,`paper-size`,`title`])])}}};export{C as default};