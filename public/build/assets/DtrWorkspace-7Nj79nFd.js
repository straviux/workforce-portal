import{r as e}from"./chunk-7ZXdHUL4.js";import{t}from"./axios-CXpDOz9f.js";import{E as n,G as r,H as i,N as a,P as o,U as s,V as c,X as l,b as u,c as d,ft as ee,g as f,h as te,ht as p,j as m,k as h,l as g,mt as ne,o as _,pt as re,q as v,r as y,s as b,u as x}from"./runtime-core.esm-bundler-7RipM9Q3.js";import{a as S}from"./runtime-dom.esm-bundler-CHpC2xaF.js";import{a as C}from"./dist-BO9zXGmV.js";import{n as ie}from"./usetoast-QNkLEtka.js";import{t as w}from"./dayjs.min-BWiVzJcI.js";import{t as ae}from"./contextmenu-D_C6EqU6.js";import{n as oe,o as se,r as ce,s as le}from"./officeSignatory-DaN31KFN.js";import{n as ue}from"./PdfPreviewModal-CwsKROHx.js";import{n as de,t as fe}from"./usePdfPrint-xTwnea7w.js";import{t as pe}from"./DtrReportTemplate-BaXCTWYS.js";var T=e(w()),me=`/* Physical form size: 8cm × 21cm — a narrow card, not a full page.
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
`,he={class:`space-y-4`},ge={class:`ios-section pb-4`},_e={class:`ios-card p-4 flex items-start justify-between gap-4 flex-wrap`},ve={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},ye={class:`text-sm text-surface-500 mt-1`},be={class:`text-xs text-surface-400 mt-2`},xe={class:`flex flex-wrap items-center justify-end gap-2`},Se={class:`ios-section pb-4`},Ce={class:`ios-card p-4`},we={key:0,class:`space-y-3`},Te={class:`flex-1 min-w-0`},Ee={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},De={class:`text-xs text-surface-400 mt-1`},Oe={key:0},ke={class:`flex items-center gap-2 flex-wrap flex-shrink-0`},Ae={class:`flex-1 flex justify-end`},je={key:1,class:`text-center py-8 text-surface-400`},Me={class:`space-y-4`},Ne={class:`rounded-2xl border border-surface-200 dark:border-surface-800 px-4 py-3`},Pe={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},Fe={class:`text-xs text-surface-400 mt-1`},Ie={key:0,class:`rounded-2xl border border-amber-200 bg-amber-50 dark:border-amber-400/20 dark:bg-amber-950/20 p-4`},Le={key:1,class:`ios-card p-4`},Re={class:`space-y-1 text-sm`},ze={key:0,class:`text-surface-400`},Be={class:`ios-card p-4 flex items-start justify-between gap-4 flex-wrap`},Ve={class:`flex flex-wrap gap-2`},He=[`disabled`,`onClick`],Ue={class:`flex flex-wrap gap-4`},We={key:2,class:`rounded-2xl border border-amber-200 bg-amber-50 dark:border-amber-400/20 dark:bg-amber-950/20 p-4`},Ge={class:`mt-3 flex flex-wrap gap-2`},Ke={key:3,class:`rounded-2xl border border-dashed border-surface-300 dark:border-surface-700 p-5 text-sm text-surface-500`},qe={key:4,class:`ios-card p-4`},Je={class:`flex items-start justify-between gap-3 flex-wrap mb-3`},Ye={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},Xe={class:`flex items-center gap-2 flex-wrap`},Ze={key:0,class:`overflow-auto`},Qe={class:`min-w-full border-collapse text-xs striped-table`},$e={class:`bg-surface-50 dark:bg-surface-900/60`},et={class:`border border-surface-200 dark:border-surface-700 px-3 py-2 align-top text-surface-700 dark:text-surface-200`},tt={class:`font-semibold`},nt={class:`mt-1 text-[11px] uppercase tracking-[0.14em] text-surface-400`},rt=[`onUpdate:modelValue`,`min`,`max`,`disabled`],it=[`onUpdate:modelValue`,`disabled`],at={class:`border border-surface-200 dark:border-surface-700 px-3 py-2 align-middle text-center`},ot=[`onUpdate:modelValue`,`disabled`],st={key:1,class:`rounded-2xl border border-dashed border-surface-300 dark:border-surface-700 p-5 text-sm text-surface-500`},ct={class:`flex w-full items-center justify-between gap-3 flex-wrap`},lt={class:`text-xs text-surface-400`},ut={class:`flex items-center gap-2 flex-wrap`},E={__name:`DtrWorkspace`,props:{moduleType:{type:String,required:!0},subject:{type:Object,default:null},reports:{type:Array,default:()=>[]},calendarEvents:{type:Array,default:()=>[]},officeHeads:{type:Array,default:()=>[]},canManage:{type:Boolean,default:!1},isSavingReport:{type:Boolean,default:!1},isDeletingReport:{type:Boolean,default:!1},saveAction:{type:Object,default:()=>({state:`idle`,label:`Save DTR`,loading:!1,disabled:!1,morphClass:``})},updateAction:{type:Object,default:()=>({state:`idle`,label:`Update DTR`,loading:!1,disabled:!1,morphClass:``})}},emits:[`save-report`,`update-report`,`delete-report`],setup(e,{emit:w}){let E=e,D=w,O=C(),k=ie(),{buildHtmlDoc:dt}=de(),A=[{label:`Mon`,value:`monday`},{label:`Tue`,value:`tuesday`},{label:`Wed`,value:`wednesday`},{label:`Thu`,value:`thursday`},{label:`Fri`,value:`friday`},{label:`Sat`,value:`saturday`},{label:`Sun`,value:`sunday`}],ft=[{field:`am_arrival`,label:`AM Arrival`,type:`time`},{field:`am_departure`,label:`AM Departure`,type:`time`},{field:`pm_arrival`,label:`PM Arrival`,type:`time`},{field:`pm_departure`,label:`PM Departure`,type:`time`},{field:`undertime_hours`,label:`Undertime Hrs.`,type:`number`,min:0,max:23},{field:`undertime_minutes`,label:`Undertime Mins.`,type:`number`,min:0,max:59}],j={am_arrival:[`07:00`,`08:00`],am_departure:[`12:00`,`12:29`],pm_arrival:[`12:30`,`13:00`],pm_departure_compressed:[`19:00`,`19:30`],pm_departure_standard:[`17:00`,`17:30`]},M=v(!1),N=v(null),P=v(null),F=v(null),I=v(null),pt=v([]);function mt(e){let t=[{label:`Preview`,iconName:`Eye`,disabled:N.value===e.id||P.value===e.id||F.value===e.id,command:()=>Bt(e)}];E.canManage&&t.push({label:`Edit`,iconName:`Pencil`,disabled:E.isSavingReport||E.isDeletingReport||N.value===e.id||F.value===e.id||P.value===e.id,command:()=>Rt(e)},{label:`Delete`,iconName:`Trash2`,class:`text-red-500`,disabled:E.isSavingReport||E.isDeletingReport||P.value===e.id||N.value===e.id||F.value===e.id,command:()=>zt(e)}),pt.value=t}function ht(e,t){if(mt(t),typeof I.value?.show==`function`){I.value.show(e);return}I.value?.toggle(e)}let L=v([]),R=v(null),z=v([]),B=_(()=>se(yt.value,z.value,E.subject?.office_of_assignment||E.subject?.office||null,`dtr`));async function gt(){try{z.value=await ce()}catch{z.value=[]}}let _t=v(!1),V=r({show:!1,html:``,title:``,size:`a4`}),H=r({work_days:[`monday`,`tuesday`,`wednesday`,`thursday`,`friday`],period_start_date:null,period_end_date:null}),vt=_(()=>!!E.subject&&E.canManage),U=_(()=>R.value!==null),W=_(()=>U.value?E.updateAction:E.saveAction),yt=_(()=>E.officeHeads??[]),G=_(()=>B.value?.head??null),K=_(()=>L.value.map(e=>e.work_date)),q=_(()=>!!G.value&&H.work_days.length>0&&H.period_start_date&&H.period_end_date&&!(0,T.default)(H.period_end_date).isBefore((0,T.default)(H.period_start_date),`day`)),bt=_(()=>E.canManage&&!E.isSavingReport&&q.value&&K.value.length>0),xt=_(()=>U.value?`Update Generated DTR`:`Generate DTR`),St=_(()=>yt.value.length?G.value?q.value?U.value?`Update the time log below, then save your changes.`:`Fill in the time log below, then save to generate the DTR.`:`Select the schedule range to build the daily time log.`:`No signatory is available for this report.`:`Add at least one Part A office head signatory before generating DTR.`),Ct=_(()=>H.work_days.length===4?j.pm_departure_compressed:j.pm_departure_standard),wt=_(()=>{let[e,t]=Ct.value;return`Randomizes each day within official hours — AM Arrival ${Q(j.am_arrival[0])}-${Q(j.am_arrival[1])}, AM Departure ${Q(j.am_departure[0])}-${Q(j.am_departure[1])}, PM Arrival ${Q(j.pm_arrival[0])}-${Q(j.pm_arrival[1])}, PM Departure ${Q(e)}-${Q(t)} (${H.work_days.length}-day week). Undertime set to 0h 0m.`}),J=_(()=>Qt(H.period_start_date,H.period_end_date)),Y=e=>[`am`,`pm`].includes(e.day_portion),Tt=_(()=>new Set(J.value.filter(e=>!Y(e)).map(e=>e.event_date))),Et=_(()=>new Map(J.value.filter(Y).map(e=>[e.event_date,e.day_portion]))),Dt=_(()=>an(E.subject?.office)||`SCHOLARSHIP PROGRAM`),Ot=_(()=>an(E.subject?.display_name)||`______________________________`),kt=_(()=>an(E.subject?.designation||E.subject?.secondary_label)||`______________________________`),At=_(()=>$(G.value?.name||O.props.auth?.user?.name)||`______________________________`),jt=_(()=>G.value?on(B.value?.titles??[]):[$(O.props.auth?.user?.designation||O.props.auth?.user?.office_designation)||`Program Manager`]),Mt=_(()=>$(G.value?.office||O.props.auth?.user?.office)),Nt=_(()=>B.value?.underline??!0);_(()=>B.value?.showDesignation??!0),_(()=>B.value?.showOffice??!0),_(()=>B.value?.infoOrder??`designation_first`);let Pt=_(()=>oe(B.value)),Ft=_(()=>E.subject?[E.subject.employee_no,E.subject.office,E.subject.designation||E.subject.secondary_label].filter(Boolean).join(` · `)||`DTR subject ready.`:`Select a subject to generate DTR.`),It=_(()=>E.subject?E.canManage?`Generate DTR from the action on the right.`:`Review the generated DTR records here.`:`Select a subject to generate DTR.`);n(gt),c([()=>H.work_days.slice(),()=>H.period_start_date,()=>H.period_end_date],()=>{_t.value||!M.value||Ut()},{deep:!0});function Lt(){vt.value&&(gt(),Xt(),L.value=[],M.value=!0,Ut())}async function Rt(e){if(!(!E.canManage||E.isSavingReport||E.isDeletingReport)){P.value=e.id;try{let{data:n}=await t.get(un(e.id)),r=n.data;_t.value=!0,R.value=e.id,H.work_days=[...r.work_days??[]],H.period_start_date=Zt(r.period_start_date),H.period_end_date=Zt(r.period_end_date),L.value=Yt(r.daily_values??[]),M.value=!0}catch(e){Xt(),L.value=[],k.add({severity:`error`,summary:`Error`,detail:e.response?.data?.message??`Could not load the saved DTR for editing.`,life:4e3})}finally{_t.value=!1,P.value=null}}}function zt(e){!E.canManage||E.isSavingReport||E.isDeletingReport||window.confirm(`Delete the DTR record for ${cn(e)}?`)&&(F.value=e.id,D(`delete-report`,{report_id:e.id},{onSuccess:()=>{R.value===e.id&&Z(),F.value=null},onError:()=>{F.value=null}}))}async function Bt(e){N.value=e.id;try{let{data:n}=await t.get(un(e.id)),r=n.data,i=le(E.officeHeads,r.office_head_signatory_id,`dtr`,r.signatory_show_office!==!1),a=Qt(r.period_start_date,r.period_end_date),o=fe(pe,{documentRows:$t(r.period_start_date,r.period_end_date,r.work_days??[],r.daily_values??[],a),preparedByOffice:Dt.value,preparedByName:Ot.value,preparedByTitle:kt.value,reviewerName:$(i.head?.name)||$(r.signatory_name)||At.value,reviewerTitles:r.office_head_signatory_id?on(i.head?i.titles:r.signatory_titles):jt.value,reviewerOffice:$(i.head?.office)||$(r.signatory_office)||Mt.value,reviewerNameUnderline:!0,reviewerShowDesignation:r.signatory_show_designation!==!1,reviewerShowOffice:i.showOffice,reviewerInfoOrder:r.signatory_info_order===`office_first`?`office_first`:`designation_first`,documentPeriodLabel:rn(r.period_start_date,r.period_end_date)}),s=`DTR-${String(E.subject?.display_name??`DTR_${e.id}`).replace(/\s+/g,`_`)}-${(0,T.default)(r.period_start_date).format(`YYYYMMDD`)}`,c=`<style>@media screen { body { font-family: Arial, Helvetica, sans-serif; } } @media print { body { padding: 0; font-family: Arial, Helvetica, sans-serif; } } ${me}</style>${`<div class="dtr-print-sheet"><div class="dtr-card">${o}</div><div class="dtr-card">${o}</div></div>`}`;V.title=s,V.size=`a4`,V.html=dt(c,s,`a4`),V.show=!0}catch(e){k.add({severity:`error`,summary:`Error`,detail:e.response?.data?.message??`Could not open the saved DTR preview.`,life:4e3})}finally{N.value=null}}function Vt(){if(!bt.value)return;let e={period_start_date:en(H.period_start_date),period_end_date:en(H.period_end_date),work_days:[...H.work_days],daily_values:L.value.map(e=>({work_date:e.work_date,am_arrival:e.am_arrival||null,am_departure:e.am_departure||null,pm_arrival:e.pm_arrival||null,pm_departure:e.pm_departure||null,undertime_hours:Number(e.undertime_hours)||0,undertime_minutes:Number(e.undertime_minutes)||0,travel_label:$(e.travel_label)||null}))};if(U.value){D(`update-report`,{report_id:R.value,...e},{onSuccess:()=>{Z()}});return}D(`save-report`,e,{onSuccess:()=>{Z()}})}function Ht(e){if(!(!E.canManage||E.isSavingReport)){if(H.work_days.includes(e)){H.work_days=H.work_days.filter(t=>t!==e);return}H.work_days=A.map(e=>e.value).filter(t=>t===e||H.work_days.includes(t))}}function Ut(){if(!q.value){L.value=[];return}let e=Jt(),t=new Map(L.value.map(e=>[e.work_date,e]));L.value=e.map(e=>Gt(t.get(e)??Kt(e)))}function Wt(e,t){let n=Et.value.get(e);return!!n&&String(t).startsWith(`${n}_`)}function Gt(e){let t=Et.value.get(e.work_date);return t?{...e,[`${t}_arrival`]:``,[`${t}_departure`]:``}:e}function Kt(e){return{work_date:e,am_arrival:``,am_departure:``,pm_arrival:``,pm_departure:``,undertime_hours:0,undertime_minutes:0,travel_label:``}}function qt(){if(!E.canManage||E.isSavingReport||!L.value.length)return;let[e,t]=Ct.value;L.value=L.value.map(n=>n.travel_label?n:Gt({...n,am_arrival:X(...j.am_arrival),am_departure:X(...j.am_departure),pm_arrival:X(...j.pm_arrival),pm_departure:X(e,t),undertime_hours:0,undertime_minutes:0})),k.add({severity:`success`,summary:`Auto-filled`,detail:`Randomized ${L.value.length} work day${L.value.length===1?``:`s`} within official hours, with no undertime.`,life:3e3})}function X(e,t){let n=e=>{let[t,n]=e.split(`:`).map(Number);return t*60+n},r=n(e),i=n(t),a=r+Math.floor(Math.random()*(i-r+1)),o=Math.floor(a/60),s=a%60;return`${String(o).padStart(2,`0`)}:${String(s).padStart(2,`0`)}`}function Jt(){let e=(0,T.default)(H.period_start_date),t=(0,T.default)(H.period_end_date),n=new Set(H.work_days),r=[],i=e.startOf(`day`);for(;!i.isAfter(t,`day`);){let e=i.format(`YYYY-MM-DD`);n.has(i.format(`dddd`).toLowerCase())&&!Tt.value.has(e)&&r.push(e),i=i.add(1,`day`)}return r}function Yt(e){return(e??[]).map(e=>({work_date:e.work_date,am_arrival:e.am_arrival??``,am_departure:e.am_departure??``,pm_arrival:e.pm_arrival??``,pm_departure:e.pm_departure??``,undertime_hours:e.undertime_hours??0,undertime_minutes:e.undertime_minutes??0,travel_label:e.travel_label??``}))}function Xt(){R.value=null}function Z(){M.value=!1,Xt(),L.value=[]}function Zt(e){if(!e)return null;let t=(0,T.default)(e);return t.isValid()?t.toDate():null}function Qt(e,t){if(!e||!t)return[];let n=(0,T.default)(e).startOf(`day`),r=(0,T.default)(t).endOf(`day`);return(E.calendarEvents??[]).filter(e=>{let t=(0,T.default)(e.event_date);return t.isValid()&&!t.isBefore(n,`day`)&&!t.isAfter(r,`day`)}).sort((e,t)=>e.event_date.localeCompare(t.event_date))}function $t(e,t,n,r,i=[]){if(!e||!t)return[];let a=new Set((n??[]).map(e=>String(e).toLowerCase())),o=new Map(i.filter(e=>!Y(e)).map(e=>[e.event_date,e])),s=new Map(i.filter(Y).map(e=>[e.event_date,e])),c=new Map((r??[]).map(e=>[e.work_date,e])),l=[],u=(0,T.default)(e).startOf(`day`),d=(0,T.default)(t).startOf(`day`);for(;!u.isAfter(d,`day`);){let e=u.format(`YYYY-MM-DD`),t=u.format(`dddd`).toLowerCase(),n=o.get(e);if(n){l.push({key:`special-${e}`,kind:n.event_type===`work_suspension`?`work_suspension`:`special`,day_number:u.date(),label:n.event_type===`work_suspension`?`WORK SUSPENSION`:`HOLIDAY`}),u=u.add(1,`day`);continue}if(!a.has(t)){l.push({key:`special-${e}`,kind:`offday`,day_number:u.date(),label:u.format(`dddd`).toUpperCase()}),u=u.add(1,`day`);continue}let r=$(c.get(e)?.travel_label);if(r){let e=[u],t=u.add(1,`day`);for(;!t.isAfter(d,`day`);){let n=t.format(`YYYY-MM-DD`),i=t.format(`dddd`).toLowerCase();if(o.has(n)||!a.has(i)||$(c.get(n)?.travel_label)!==r)break;e.push(t),t=t.add(1,`day`)}e.forEach((t,n)=>{l.push({key:`travel-${t.format(`YYYY-MM-DD`)}`,kind:`travel`,day_number:t.date(),label:n===0?`OB - ${r}`:null,rowspan:n===0?e.length:null,merged:n!==0})}),u=e[e.length-1].add(1,`day`);continue}let i=s.get(e);l.push({key:`work-${e}`,kind:`work`,day_number:u.date(),values:c.get(e)??Kt(e),half_day_portion:i?.day_portion??null,half_day_label:i?i.event_type===`work_suspension`?`WORK SUSPENSION`:`HOLIDAY`:null}),u=u.add(1,`day`)}return l}function en(e){return e?(0,T.default)(e).format(`YYYY-MM-DD`):``}function tn(e){return(0,T.default)(e).format(`MMM D`)}function nn(e){return(0,T.default)(e).format(`ddd`).toUpperCase()}function Q(e){return(0,T.default)(`2000-01-01T${e}`).format(`h:mm A`)}function rn(e,t){if(!e||!t)return`—`;let n=(0,T.default)(e),r=(0,T.default)(t);return!n.isValid()||!r.isValid()?`—`:n.year()===r.year()?n.month()===r.month()?`${n.format(`MMMM`).toUpperCase()} ${n.date()}-${r.date()}, ${r.format(`YYYY`)}`:`${n.format(`MMMM`).toUpperCase()} ${n.date()}-${r.format(`MMMM`).toUpperCase()} ${r.date()}, ${r.format(`YYYY`)}`:`${n.format(`MMMM`).toUpperCase()} ${n.date()}, ${n.format(`YYYY`)} - ${r.format(`MMMM`).toUpperCase()} ${r.date()}, ${r.format(`YYYY`)}`}function an(e){let t=String(e??``).trim();return t?t.toUpperCase():``}function $(e){return String(e??``).trim()}function on(e){return(Array.isArray(e)?e:[]).map(e=>$(e)).filter(Boolean)}function sn(e){return A.find(t=>t.value===e)?.label??e}function cn(e){return`${(0,T.default)(e.period_start_date).format(`MMM D, YYYY`)} - ${(0,T.default)(e.period_end_date).format(`MMM D, YYYY`)}`}function ln(e){return e?(0,T.default)(e).format(`MMM D, YYYY h:mm A`):`Saved`}function un(e){return E.moduleType===`personal`?`/api/dtr/personal/reports/${e}`:`/api/dtr/employees/${E.subject?.id}/reports/${e}`}return(t,n)=>{let r=a(`AppIcon`),c=a(`Button`),_=a(`Tag`),v=a(`DatePicker`),C=a(`FloatLabel`),ie=a(`Dialog`),w=o(`tooltip`);return h(),x(`div`,he,[b(`div`,ge,[b(`div`,_e,[b(`div`,null,[b(`p`,ve,p(e.subject?.display_name||`No subject selected`),1),b(`p`,ye,p(Ft.value),1),b(`p`,be,p(It.value),1)]),b(`div`,xe,[f(c,{label:`Generate DTR`,severity:`info`,outlined:``,class:`rounded`,size:`small`,disabled:!vt.value,onClick:Lt},{icon:i(()=>[f(r,{name:`FilePen`})]),_:1},8,[`disabled`])])])]),b(`div`,Se,[n[5]||=b(`p`,{class:`ios-section-label`},`Generated DTR Records`,-1),b(`div`,Ce,[e.reports.length?(h(),x(`div`,we,[(h(!0),x(y,null,m(e.reports,e=>(h(),x(`div`,{key:e.id,class:`rounded-2xl border border-surface-200 dark:border-surface-800 px-4 py-3 flex items-start justify-between gap-3 flex-wrap`},[b(`div`,Te,[b(`p`,Ee,p(cn(e)),1),b(`p`,De,[te(p((e.work_days||[]).map(sn).join(`, `))+` `,1),e.generated_by_name?(h(),x(`span`,Oe,`· Generated by `+p(e.generated_by_name),1)):g(``,!0)])]),b(`div`,ke,[f(_,{value:`${e.day_count} days`,severity:`secondary`},null,8,[`value`]),f(_,{value:ln(e.created_at),severity:`info`},null,8,[`value`])]),b(`div`,Ae,[f(c,{label:`Actions`,severity:`secondary`,text:``,rounded:``,size:`small`,onClick:t=>ht(t,e)},{icon:i(()=>[f(r,{name:`Settings2`})]),_:1},8,[`onClick`])])]))),128))])):(h(),x(`div`,je,[f(r,{name:`CalendarClock`,size:36,class:`block mb-3`}),n[4]||=b(`p`,{class:`text-sm`},`No DTR records generated yet.`,-1)]))])]),f(l(ae),{ref_key:`rowMenuRef`,ref:I,model:pt.value},{item:i(({item:e,label:t,props:n})=>[b(`a`,re(u(n.action)),[e.iconName?(h(),d(r,{key:0,name:e.iconName,size:16,class:`mr-2 shrink-0`},null,8,[`name`])):g(``,!0),b(`span`,re(u(n.label)),p(t),17)],16)]),_:1},8,[`model`]),f(ie,{visible:M.value,"onUpdate:visible":n[2]||=e=>M.value=e,modal:``,header:xt.value,draggable:!1,style:{width:`min(auto,96vw)`}},{footer:i(()=>[b(`div`,ct,[b(`p`,lt,p(St.value),1),b(`div`,ut,[f(c,{label:`Close`,severity:`secondary`,text:``,onClick:Z}),f(c,{label:W.value.label,class:ee([`rounded`,W.value.morphClass]),size:`small`,loading:W.value.loading,disabled:!bt.value||W.value.disabled,onClick:Vt},{icon:i(()=>[W.value.state===`success`?(h(),d(r,{key:0,name:`Check`})):(h(),d(r,{key:1,name:U.value?`Save`:`Check`},null,8,[`name`]))]),_:1},8,[`label`,`loading`,`disabled`,`class`])])])]),default:i(()=>[b(`div`,Me,[b(`div`,Ne,[b(`p`,Pe,p(e.subject?.display_name),1),b(`p`,Fe,p(Ft.value),1)]),yt.value.length?(h(),x(`div`,Le,[b(`div`,Re,[b(`p`,{class:`font-medium text-surface-800 dark:text-surface-100`,style:ne(Nt.value?`display:inline-block;padding-bottom:2px;border-bottom:1px solid currentColor;`:``)},p(G.value?.name||`No signatory selected`),5),G.value?(h(),x(y,{key:0},[(h(!0),x(y,null,m(Pt.value,e=>(h(),x(`p`,{key:e,class:`text-surface-500`},p(e),1))),128)),Pt.value.length?g(``,!0):(h(),x(`p`,ze,` Only the signatory name will appear under Verified and Approved. `))],64)):g(``,!0),n[7]||=b(`p`,{class:`text-xs text-surface-400 mt-2`},` Signatory from the Offices module: the office head, else its main office head, else the first office head. `,-1)])])):(h(),x(`div`,Ie,[...n[6]||=[b(`p`,{class:`text-sm font-medium text-amber-900 dark:text-amber-100`},`No signatory configured`,-1),b(`p`,{class:`text-sm text-amber-800/80 dark:text-amber-100/80 mt-1`},` Add at least one Part A office head in Signatories before generating DTR. `,-1)]])),b(`div`,Be,[n[10]||=b(`p`,{class:`text-xs uppercase tracking-[0.2em] text-surface-400 mb-2`},`Work Schedule`,-1),b(`div`,Ve,[(h(),x(y,null,m(A,t=>b(`button`,{key:t.value,type:`button`,class:ee([`rounded-2xl px-3 py-2 text-sm border transition`,H.work_days.includes(t.value)?`border-sky-500 bg-sky-500 text-white`:`border-surface-200 bg-white text-surface-600 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-300`]),disabled:!e.canManage||e.isSavingReport,onClick:e=>Ht(t.value)},p(t.label),11,He)),64))]),b(`div`,Ue,[f(C,{variant:`on`},{default:i(()=>[n[8]||=b(`label`,{class:`ios-label`},`Start Date`,-1),f(v,{modelValue:H.period_start_date,"onUpdate:modelValue":n[0]||=e=>H.period_start_date=e,class:`w-full`,showIcon:``,fluid:``,dateFormat:`MM d, yy`,disabled:!e.canManage||e.isSavingReport},null,8,[`modelValue`,`disabled`])]),_:1}),f(C,{variant:`on`},{default:i(()=>[n[9]||=b(`label`,{class:`ios-label`},`End Date`,-1),f(v,{modelValue:H.period_end_date,"onUpdate:modelValue":n[1]||=e=>H.period_end_date=e,class:`w-full`,showIcon:``,fluid:``,dateFormat:`MM d, yy`,disabled:!e.canManage||e.isSavingReport},null,8,[`modelValue`,`disabled`])]),_:1})])]),J.value.length?(h(),x(`div`,We,[n[11]||=b(`p`,{class:`text-sm font-medium text-amber-900 dark:text-amber-100`},`Excluded Calendar Dates`,-1),n[12]||=b(`p`,{class:`text-sm text-amber-800/80 dark:text-amber-100/80 mt-1`},` Full-day holidays or suspensions are skipped from the DTR draft. Half-day ones keep the date but leave the AM or PM time blank. `,-1),b(`div`,Ge,[(h(!0),x(y,null,m(J.value,e=>(h(),d(_,{key:`${e.event_date}-${e.title}`,value:`${tn(e.event_date)} · ${e.title}${Y(e)?` (${e.day_portion.toUpperCase()} only)`:``}`,severity:`warn`},null,8,[`value`]))),128))])])):g(``,!0),q.value?(h(),x(`div`,qe,[b(`div`,Je,[b(`div`,null,[b(`p`,Ye,p(U.value?`Edit Saved Time Log`:`Edit Daily Time Log`),1),n[13]||=b(`p`,{class:`text-xs text-surface-400 mt-1`},` Leave a time blank if it does not apply for that day. Undertime hours/minutes default to 0 when empty. `,-1)]),b(`div`,Xe,[e.canManage?s((h(),d(c,{key:0,label:`Auto-fill (No Late/Undertime/Absent)`,severity:`success`,outlined:``,size:`small`,class:`rounded`,disabled:!K.value.length||e.isSavingReport,onClick:qt},{icon:i(()=>[f(r,{name:`Zap`})]),_:1},8,[`disabled`])),[[w,wt.value,void 0,{bottom:!0}]]):g(``,!0),f(_,{value:`${K.value.length} work day${K.value.length===1?``:`s`}`,severity:`secondary`},null,8,[`value`])])]),K.value.length?(h(),x(`div`,Ze,[b(`table`,Qe,[b(`thead`,null,[b(`tr`,$e,[n[14]||=b(`th`,{class:`min-w-[100px] border border-surface-200 dark:border-surface-700 px-3 py-2 text-left font-semibold text-surface-700 dark:text-surface-100`},` Date `,-1),(h(),x(y,null,m(ft,e=>b(`th`,{key:e.field,class:`min-w-[110px] border border-surface-200 dark:border-surface-700 px-3 py-2 text-center font-semibold text-surface-700 dark:text-surface-100`},p(e.label),1)),64)),n[15]||=b(`th`,{class:`min-w-[180px] border border-surface-200 dark:border-surface-700 px-3 py-2 text-center font-semibold text-surface-700 dark:text-surface-100`},` Travel / OB `,-1)])]),b(`tbody`,null,[(h(!0),x(y,null,m(L.value,t=>(h(),x(`tr`,{key:t.work_date},[b(`td`,et,[b(`p`,tt,p(tn(t.work_date)),1),b(`p`,nt,p(nn(t.work_date)),1)]),(h(),x(y,null,m(ft,n=>b(`td`,{key:`${t.work_date}-${n.field}`,class:`border border-surface-200 dark:border-surface-700 px-3 py-2 align-middle text-center`},[n.type===`number`?s((h(),x(`input`,{key:0,"onUpdate:modelValue":e=>t[n.field]=e,type:`number`,min:n.min,max:n.max,class:`w-full rounded border border-surface-300 bg-white px-2 py-1.5 text-center text-sm text-surface-800 outline-none transition focus:border-sky-500 dark:border-surface-700 dark:bg-surface-950 dark:text-surface-100 disabled:opacity-40`,disabled:!e.canManage||e.isSavingReport||!!t.travel_label},null,8,rt)),[[S,t[n.field],void 0,{number:!0}]]):s((h(),x(`input`,{key:1,"onUpdate:modelValue":e=>t[n.field]=e,type:`time`,class:`w-full rounded border border-surface-300 bg-white px-2 py-1.5 text-center text-sm text-surface-800 outline-none transition focus:border-sky-500 dark:border-surface-700 dark:bg-surface-950 dark:text-surface-100 disabled:opacity-40`,disabled:!e.canManage||e.isSavingReport||!!t.travel_label||Wt(t.work_date,n.field)},null,8,it)),[[S,t[n.field]]])])),64)),b(`td`,at,[s(b(`input`,{"onUpdate:modelValue":e=>t.travel_label=e,type:`text`,placeholder:`e.g. El Nido, Dumaran`,class:`w-full rounded border border-surface-300 bg-white px-2 py-1.5 text-center text-sm text-surface-800 outline-none transition focus:border-sky-500 dark:border-surface-700 dark:bg-surface-950 dark:text-surface-100`,disabled:!e.canManage||e.isSavingReport},null,8,ot),[[S,t.travel_label],[w,`Marks this day as Official Business — consecutive days with the same text merge into one OB row on the DTR.`,void 0,{top:!0}]])])]))),128))])])])):(h(),x(`div`,st,` No work dates were generated for the current schedule. Adjust the date range or selected work days. `))])):(h(),x(`div`,Ke,` Select the signatory and schedule range to edit daily time values. `))])]),_:1},8,[`visible`,`header`]),f(ue,{show:V.show,"onUpdate:show":n[3]||=e=>V.show=e,"html-doc":V.html,"paper-size":V.size,title:V.title},null,8,[`show`,`html-doc`,`paper-size`,`title`])])}}};export{E as default};