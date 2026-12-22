import{r as e}from"./chunk-7ZXdHUL4.js";import{t}from"./axios-CXpDOz9f.js";import{E as n,G as r,H as i,N as a,P as o,U as s,V as c,X as l,b as u,c as d,ft as ee,g as f,h as te,ht as p,j as m,k as h,l as g,mt as ne,o as _,pt as re,q as v,r as y,s as b,u as x}from"./runtime-core.esm-bundler-7RipM9Q3.js";import{a as ie}from"./runtime-dom.esm-bundler-CHpC2xaF.js";import{a as S}from"./dist-BO9zXGmV.js";import{n as ae}from"./usetoast-QNkLEtka.js";import{t as C}from"./dayjs.min-BWiVzJcI.js";import{t as oe}from"./contextmenu-D_C6EqU6.js";import{n as se,o as ce,r as le}from"./officeSignatory-CDNsWodX.js";import{n as ue}from"./PdfPreviewModal-hpank8WF.js";import{n as de,t as fe}from"./usePdfPrint-CZJyGr9Y.js";import{t as pe}from"./DtrReportTemplate-CcvonOJK.js";var w=e(C()),me=`/* Physical form size: 8cm × 21cm — a narrow card, not a full page.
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
`,he={class:`space-y-4`},ge={class:`ios-section pb-4`},_e={class:`ios-card p-4 flex items-start justify-between gap-4 flex-wrap`},ve={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},ye={class:`text-sm text-surface-500 mt-1`},be={class:`text-xs text-surface-400 mt-2`},xe={class:`flex flex-wrap items-center justify-end gap-2`},Se={class:`ios-section pb-4`},Ce={class:`ios-card p-4`},we={key:0,class:`space-y-3`},Te={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},Ee={class:`text-xs text-surface-400 mt-1`},De={key:0},Oe={class:`flex items-center gap-2 flex-wrap`},ke={key:1,class:`text-center py-8 text-surface-400`},Ae={class:`space-y-4`},je={class:`rounded-2xl border border-surface-200 dark:border-surface-800 px-4 py-3`},Me={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},Ne={class:`text-xs text-surface-400 mt-1`},Pe={key:0,class:`rounded-2xl border border-amber-200 bg-amber-50 dark:border-amber-400/20 dark:bg-amber-950/20 p-4`},Fe={key:1,class:`ios-card p-4`},Ie={class:`space-y-1 text-sm`},Le={key:0,class:`text-surface-400`},Re={class:`ios-card p-4 flex items-start justify-between gap-4 flex-wrap`},ze={class:`flex flex-wrap gap-2`},Be=[`disabled`,`onClick`],Ve={class:`flex flex-wrap gap-4`},He={key:2,class:`rounded-2xl border border-amber-200 bg-amber-50 dark:border-amber-400/20 dark:bg-amber-950/20 p-4`},Ue={class:`mt-3 flex flex-wrap gap-2`},We={key:3,class:`rounded-2xl border border-dashed border-surface-300 dark:border-surface-700 p-5 text-sm text-surface-500`},Ge={key:4,class:`ios-card p-4`},Ke={class:`flex items-start justify-between gap-3 flex-wrap mb-3`},qe={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},Je={class:`flex items-center gap-2 flex-wrap`},Ye={key:0,class:`overflow-auto`},Xe={class:`min-w-full border-collapse text-xs striped-table`},Ze={class:`bg-surface-50 dark:bg-surface-900/60`},Qe={class:`border border-surface-200 dark:border-surface-700 px-3 py-2 align-top text-surface-700 dark:text-surface-200`},$e={class:`font-semibold`},et={class:`mt-1 text-[11px] uppercase tracking-[0.14em] text-surface-400`},tt=[`onUpdate:modelValue`,`min`,`max`,`disabled`],nt=[`onUpdate:modelValue`,`disabled`],rt={class:`border border-surface-200 dark:border-surface-700 px-3 py-2 align-middle text-center`},it=[`onUpdate:modelValue`,`disabled`],at={key:1,class:`rounded-2xl border border-dashed border-surface-300 dark:border-surface-700 p-5 text-sm text-surface-500`},ot={class:`flex w-full items-center justify-between gap-3 flex-wrap`},st={class:`text-xs text-surface-400`},ct={class:`flex items-center gap-2 flex-wrap`},T={__name:`DtrWorkspace`,props:{moduleType:{type:String,required:!0},subject:{type:Object,default:null},reports:{type:Array,default:()=>[]},calendarEvents:{type:Array,default:()=>[]},officeHeads:{type:Array,default:()=>[]},canManage:{type:Boolean,default:!1},isSavingReport:{type:Boolean,default:!1},isDeletingReport:{type:Boolean,default:!1},saveAction:{type:Object,default:()=>({state:`idle`,label:`Save DTR`,loading:!1,disabled:!1,morphClass:``})},updateAction:{type:Object,default:()=>({state:`idle`,label:`Update DTR`,loading:!1,disabled:!1,morphClass:``})}},emits:[`save-report`,`update-report`,`delete-report`],setup(e,{emit:C}){let T=e,E=C,D=S(),O=ae(),{buildHtmlDoc:lt}=de(),k=[{label:`Mon`,value:`monday`},{label:`Tue`,value:`tuesday`},{label:`Wed`,value:`wednesday`},{label:`Thu`,value:`thursday`},{label:`Fri`,value:`friday`},{label:`Sat`,value:`saturday`},{label:`Sun`,value:`sunday`}],ut=[{field:`am_arrival`,label:`AM Arrival`,type:`time`},{field:`am_departure`,label:`AM Departure`,type:`time`},{field:`pm_arrival`,label:`PM Arrival`,type:`time`},{field:`pm_departure`,label:`PM Departure`,type:`time`},{field:`undertime_hours`,label:`Undertime Hrs.`,type:`number`,min:0,max:23},{field:`undertime_minutes`,label:`Undertime Mins.`,type:`number`,min:0,max:59}],A={am_arrival:[`07:00`,`08:00`],am_departure:[`12:00`,`12:29`],pm_arrival:[`12:30`,`13:00`],pm_departure_compressed:[`19:00`,`19:30`],pm_departure_standard:[`17:00`,`17:30`]},j=v(!1),M=v(null),N=v(null),P=v(null),F=v(null),dt=v([]);function ft(e){let t=[{label:`Preview`,iconName:`Eye`,disabled:M.value===e.id||N.value===e.id||P.value===e.id,command:()=>Lt(e)}];T.canManage&&t.push({label:`Edit`,iconName:`Pencil`,disabled:T.isSavingReport||T.isDeletingReport||M.value===e.id||P.value===e.id||N.value===e.id,command:()=>Ft(e)},{label:`Delete`,iconName:`Trash2`,class:`text-red-500`,disabled:T.isSavingReport||T.isDeletingReport||N.value===e.id||M.value===e.id||P.value===e.id,command:()=>It(e)}),dt.value=t}function pt(e,t){if(ft(t),typeof F.value?.show==`function`){F.value.show(e);return}F.value?.toggle(e)}let I=v([]),L=v(null),R=v([]),z=_(()=>ce(W.value,R.value,T.subject?.office_of_assignment||T.subject?.office||null,`dtr`));async function mt(){try{R.value=await le()}catch{R.value=[]}}let ht=v(!1),B=r({show:!1,html:``,title:``,size:`a4`}),V=r({work_days:[`monday`,`tuesday`,`wednesday`,`thursday`,`friday`],period_start_date:null,period_end_date:null}),gt=_(()=>!!T.subject&&T.canManage),H=_(()=>L.value!==null),U=_(()=>H.value?T.updateAction:T.saveAction),W=_(()=>T.officeHeads??[]),G=_(()=>z.value?.head??null),K=_(()=>I.value.map(e=>e.work_date)),q=_(()=>!!G.value&&V.work_days.length>0&&V.period_start_date&&V.period_end_date&&!(0,w.default)(V.period_end_date).isBefore((0,w.default)(V.period_start_date),`day`)),_t=_(()=>T.canManage&&!T.isSavingReport&&q.value&&K.value.length>0),vt=_(()=>H.value?`Update Generated DTR`:`Generate DTR`),yt=_(()=>W.value.length?G.value?q.value?H.value?`Update the time log below, then save your changes.`:`Fill in the time log below, then save to generate the DTR.`:`Select the schedule range to build the daily time log.`:`No signatory is available for this report.`:`Add at least one Part A office head signatory before generating DTR.`),bt=_(()=>V.work_days.length===4?A.pm_departure_compressed:A.pm_departure_standard),xt=_(()=>{let[e,t]=bt.value;return`Randomizes each day within official hours — AM Arrival ${Q(A.am_arrival[0])}-${Q(A.am_arrival[1])}, AM Departure ${Q(A.am_departure[0])}-${Q(A.am_departure[1])}, PM Arrival ${Q(A.pm_arrival[0])}-${Q(A.pm_arrival[1])}, PM Departure ${Q(e)}-${Q(t)} (${V.work_days.length}-day week). Undertime set to 0h 0m.`}),J=_(()=>Yt(V.period_start_date,V.period_end_date)),Y=e=>[`am`,`pm`].includes(e.day_portion),St=_(()=>new Set(J.value.filter(e=>!Y(e)).map(e=>e.event_date))),Ct=_(()=>new Map(J.value.filter(Y).map(e=>[e.event_date,e.day_portion]))),wt=_(()=>tn(T.subject?.office)||`SCHOLARSHIP PROGRAM`),Tt=_(()=>tn(T.subject?.display_name)||`______________________________`),Et=_(()=>tn(T.subject?.designation||T.subject?.secondary_label)||`______________________________`),Dt=_(()=>$(G.value?.name||D.props.auth?.user?.name)||`______________________________`),Ot=_(()=>G.value?nn(z.value?.titles??[]):[$(D.props.auth?.user?.designation||D.props.auth?.user?.office_designation)||`Program Manager`]),kt=_(()=>$(G.value?.office||D.props.auth?.user?.office)),At=_(()=>z.value?.underline??!0);_(()=>z.value?.showDesignation??!0),_(()=>z.value?.showOffice??!0),_(()=>z.value?.infoOrder??`designation_first`);let jt=_(()=>se(z.value)),Mt=_(()=>T.subject?[T.subject.employee_no,T.subject.office,T.subject.designation||T.subject.secondary_label].filter(Boolean).join(` · `)||`DTR subject ready.`:`Select a subject to generate DTR.`),Nt=_(()=>T.subject?T.canManage?`Generate DTR from the action on the right.`:`Review the generated DTR records here.`:`Select a subject to generate DTR.`);n(mt),c([()=>V.work_days.slice(),()=>V.period_start_date,()=>V.period_end_date],()=>{ht.value||!j.value||Bt()},{deep:!0});function Pt(){gt.value&&(mt(),qt(),I.value=[],j.value=!0,Bt())}async function Ft(e){if(!(!T.canManage||T.isSavingReport||T.isDeletingReport)){N.value=e.id;try{let{data:n}=await t.get(sn(e.id)),r=n.data;ht.value=!0,L.value=e.id,V.work_days=[...r.work_days??[]],V.period_start_date=Jt(r.period_start_date),V.period_end_date=Jt(r.period_end_date),I.value=Kt(r.daily_values??[]),j.value=!0}catch(e){qt(),I.value=[],O.add({severity:`error`,summary:`Error`,detail:e.response?.data?.message??`Could not load the saved DTR for editing.`,life:4e3})}finally{ht.value=!1,N.value=null}}}function It(e){!T.canManage||T.isSavingReport||T.isDeletingReport||window.confirm(`Delete the DTR record for ${an(e)}?`)&&(P.value=e.id,E(`delete-report`,{report_id:e.id},{onSuccess:()=>{L.value===e.id&&Z(),P.value=null},onError:()=>{P.value=null}}))}async function Lt(e){M.value=e.id;try{let{data:n}=await t.get(sn(e.id)),r=n.data,i=Yt(r.period_start_date,r.period_end_date),a=fe(pe,{documentRows:Xt(r.period_start_date,r.period_end_date,r.work_days??[],r.daily_values??[],i),preparedByOffice:wt.value,preparedByName:Tt.value,preparedByTitle:Et.value,reviewerName:$(r.signatory_name)||Dt.value,reviewerTitles:r.office_head_signatory_id?nn(r.signatory_titles):Ot.value,reviewerOffice:$(r.signatory_office)||kt.value,reviewerNameUnderline:r.signatory_name_underline!==!1,reviewerShowDesignation:r.signatory_show_designation!==!1,reviewerShowOffice:r.signatory_show_office!==!1,reviewerInfoOrder:r.signatory_info_order===`office_first`?`office_first`:`designation_first`,documentPeriodLabel:en(r.period_start_date,r.period_end_date)}),o=`DTR-${String(T.subject?.display_name??`DTR_${e.id}`).replace(/\s+/g,`_`)}-${(0,w.default)(r.period_start_date).format(`YYYYMMDD`)}`,s=`<style>@media screen { body { font-family: Arial, Helvetica, sans-serif; } } @media print { body { padding: 0; font-family: Arial, Helvetica, sans-serif; } } ${me}</style>${`<div class="dtr-print-sheet"><div class="dtr-card">${a}</div><div class="dtr-card">${a}</div></div>`}`;B.title=o,B.size=`a4`,B.html=lt(s,o,`a4`),B.show=!0}catch(e){O.add({severity:`error`,summary:`Error`,detail:e.response?.data?.message??`Could not open the saved DTR preview.`,life:4e3})}finally{M.value=null}}function Rt(){if(!_t.value)return;let e={period_start_date:Zt(V.period_start_date),period_end_date:Zt(V.period_end_date),work_days:[...V.work_days],daily_values:I.value.map(e=>({work_date:e.work_date,am_arrival:e.am_arrival||null,am_departure:e.am_departure||null,pm_arrival:e.pm_arrival||null,pm_departure:e.pm_departure||null,undertime_hours:Number(e.undertime_hours)||0,undertime_minutes:Number(e.undertime_minutes)||0,travel_label:$(e.travel_label)||null}))};if(H.value){E(`update-report`,{report_id:L.value,...e},{onSuccess:()=>{Z()}});return}E(`save-report`,e,{onSuccess:()=>{Z()}})}function zt(e){if(!(!T.canManage||T.isSavingReport)){if(V.work_days.includes(e)){V.work_days=V.work_days.filter(t=>t!==e);return}V.work_days=k.map(e=>e.value).filter(t=>t===e||V.work_days.includes(t))}}function Bt(){if(!q.value){I.value=[];return}let e=Gt(),t=new Map(I.value.map(e=>[e.work_date,e]));I.value=e.map(e=>Ht(t.get(e)??Ut(e)))}function Vt(e,t){let n=Ct.value.get(e);return!!n&&String(t).startsWith(`${n}_`)}function Ht(e){let t=Ct.value.get(e.work_date);return t?{...e,[`${t}_arrival`]:``,[`${t}_departure`]:``}:e}function Ut(e){return{work_date:e,am_arrival:``,am_departure:``,pm_arrival:``,pm_departure:``,undertime_hours:0,undertime_minutes:0,travel_label:``}}function Wt(){if(!T.canManage||T.isSavingReport||!I.value.length)return;let[e,t]=bt.value;I.value=I.value.map(n=>n.travel_label?n:Ht({...n,am_arrival:X(...A.am_arrival),am_departure:X(...A.am_departure),pm_arrival:X(...A.pm_arrival),pm_departure:X(e,t),undertime_hours:0,undertime_minutes:0})),O.add({severity:`success`,summary:`Auto-filled`,detail:`Randomized ${I.value.length} work day${I.value.length===1?``:`s`} within official hours, with no undertime.`,life:3e3})}function X(e,t){let n=e=>{let[t,n]=e.split(`:`).map(Number);return t*60+n},r=n(e),i=n(t),a=r+Math.floor(Math.random()*(i-r+1)),o=Math.floor(a/60),s=a%60;return`${String(o).padStart(2,`0`)}:${String(s).padStart(2,`0`)}`}function Gt(){let e=(0,w.default)(V.period_start_date),t=(0,w.default)(V.period_end_date),n=new Set(V.work_days),r=[],i=e.startOf(`day`);for(;!i.isAfter(t,`day`);){let e=i.format(`YYYY-MM-DD`);n.has(i.format(`dddd`).toLowerCase())&&!St.value.has(e)&&r.push(e),i=i.add(1,`day`)}return r}function Kt(e){return(e??[]).map(e=>({work_date:e.work_date,am_arrival:e.am_arrival??``,am_departure:e.am_departure??``,pm_arrival:e.pm_arrival??``,pm_departure:e.pm_departure??``,undertime_hours:e.undertime_hours??0,undertime_minutes:e.undertime_minutes??0,travel_label:e.travel_label??``}))}function qt(){L.value=null}function Z(){j.value=!1,qt(),I.value=[]}function Jt(e){if(!e)return null;let t=(0,w.default)(e);return t.isValid()?t.toDate():null}function Yt(e,t){if(!e||!t)return[];let n=(0,w.default)(e).startOf(`day`),r=(0,w.default)(t).endOf(`day`);return(T.calendarEvents??[]).filter(e=>{let t=(0,w.default)(e.event_date);return t.isValid()&&!t.isBefore(n,`day`)&&!t.isAfter(r,`day`)}).sort((e,t)=>e.event_date.localeCompare(t.event_date))}function Xt(e,t,n,r,i=[]){if(!e||!t)return[];let a=new Set((n??[]).map(e=>String(e).toLowerCase())),o=new Map(i.filter(e=>!Y(e)).map(e=>[e.event_date,e])),s=new Map(i.filter(Y).map(e=>[e.event_date,e])),c=new Map((r??[]).map(e=>[e.work_date,e])),l=[],u=(0,w.default)(e).startOf(`day`),d=(0,w.default)(t).startOf(`day`);for(;!u.isAfter(d,`day`);){let e=u.format(`YYYY-MM-DD`),t=u.format(`dddd`).toLowerCase(),n=o.get(e);if(n){l.push({key:`special-${e}`,kind:n.event_type===`work_suspension`?`work_suspension`:`special`,day_number:u.date(),label:n.event_type===`work_suspension`?`WORK SUSPENSION`:`HOLIDAY`}),u=u.add(1,`day`);continue}if(!a.has(t)){l.push({key:`special-${e}`,kind:`offday`,day_number:u.date(),label:u.format(`dddd`).toUpperCase()}),u=u.add(1,`day`);continue}let r=$(c.get(e)?.travel_label);if(r){let e=[u],t=u.add(1,`day`);for(;!t.isAfter(d,`day`);){let n=t.format(`YYYY-MM-DD`),i=t.format(`dddd`).toLowerCase();if(o.has(n)||!a.has(i)||$(c.get(n)?.travel_label)!==r)break;e.push(t),t=t.add(1,`day`)}e.forEach((t,n)=>{l.push({key:`travel-${t.format(`YYYY-MM-DD`)}`,kind:`travel`,day_number:t.date(),label:n===0?`OB - ${r}`:null,rowspan:n===0?e.length:null,merged:n!==0})}),u=e[e.length-1].add(1,`day`);continue}let i=s.get(e);l.push({key:`work-${e}`,kind:`work`,day_number:u.date(),values:c.get(e)??Ut(e),half_day_portion:i?.day_portion??null,half_day_label:i?i.event_type===`work_suspension`?`WORK SUSPENSION`:`HOLIDAY`:null}),u=u.add(1,`day`)}return l}function Zt(e){return e?(0,w.default)(e).format(`YYYY-MM-DD`):``}function Qt(e){return(0,w.default)(e).format(`MMM D`)}function $t(e){return(0,w.default)(e).format(`ddd`).toUpperCase()}function Q(e){return(0,w.default)(`2000-01-01T${e}`).format(`h:mm A`)}function en(e,t){if(!e||!t)return`—`;let n=(0,w.default)(e),r=(0,w.default)(t);return!n.isValid()||!r.isValid()?`—`:n.year()===r.year()?n.month()===r.month()?`${n.format(`MMMM`).toUpperCase()} ${n.date()}-${r.date()}, ${r.format(`YYYY`)}`:`${n.format(`MMMM`).toUpperCase()} ${n.date()}-${r.format(`MMMM`).toUpperCase()} ${r.date()}, ${r.format(`YYYY`)}`:`${n.format(`MMMM`).toUpperCase()} ${n.date()}, ${n.format(`YYYY`)} - ${r.format(`MMMM`).toUpperCase()} ${r.date()}, ${r.format(`YYYY`)}`}function tn(e){let t=String(e??``).trim();return t?t.toUpperCase():``}function $(e){return String(e??``).trim()}function nn(e){return(Array.isArray(e)?e:[]).map(e=>$(e)).filter(Boolean)}function rn(e){return k.find(t=>t.value===e)?.label??e}function an(e){return`${(0,w.default)(e.period_start_date).format(`MMM D, YYYY`)} - ${(0,w.default)(e.period_end_date).format(`MMM D, YYYY`)}`}function on(e){return e?(0,w.default)(e).format(`MMM D, YYYY h:mm A`):`Saved`}function sn(e){return T.moduleType===`personal`?`/api/dtr/personal/reports/${e}`:`/api/dtr/employees/${T.subject?.id}/reports/${e}`}return(t,n)=>{let r=a(`AppIcon`),c=a(`Button`),_=a(`Tag`),v=a(`DatePicker`),S=a(`FloatLabel`),ae=a(`Dialog`),C=o(`tooltip`);return h(),x(`div`,he,[b(`div`,ge,[b(`div`,_e,[b(`div`,null,[b(`p`,ve,p(e.subject?.display_name||`No subject selected`),1),b(`p`,ye,p(Mt.value),1),b(`p`,be,p(Nt.value),1)]),b(`div`,xe,[f(c,{label:`Generate DTR`,severity:`info`,outlined:``,class:`rounded`,size:`small`,disabled:!gt.value,onClick:Pt},{icon:i(()=>[f(r,{name:`FilePen`})]),_:1},8,[`disabled`])])])]),b(`div`,Se,[n[5]||=b(`p`,{class:`ios-section-label`},`Generated DTR Records`,-1),b(`div`,Ce,[e.reports.length?(h(),x(`div`,we,[(h(!0),x(y,null,m(e.reports,e=>(h(),x(`div`,{key:e.id,class:`rounded-2xl border border-surface-200 dark:border-surface-800 px-4 py-3 flex items-start justify-between gap-3 flex-wrap`},[b(`div`,null,[b(`p`,Te,p(an(e)),1),b(`p`,Ee,[te(p((e.work_days||[]).map(rn).join(`, `))+` `,1),e.generated_by_name?(h(),x(`span`,De,`· Generated by `+p(e.generated_by_name),1)):g(``,!0)])]),b(`div`,Oe,[f(c,{severity:`secondary`,text:``,rounded:``,size:`small`,onClick:t=>pt(t,e)},{icon:i(()=>[f(r,{name:`EllipsisVertical`})]),_:1},8,[`onClick`]),f(_,{value:`${e.day_count} days`,severity:`secondary`},null,8,[`value`]),f(_,{value:on(e.created_at),severity:`info`},null,8,[`value`])])]))),128))])):(h(),x(`div`,ke,[f(r,{name:`CalendarClock`,size:36,class:`block mb-3`}),n[4]||=b(`p`,{class:`text-sm`},`No DTR records generated yet.`,-1)]))])]),f(l(oe),{ref_key:`rowMenuRef`,ref:F,model:dt.value},{item:i(({item:e,label:t,props:n})=>[b(`a`,re(u(n.action)),[e.iconName?(h(),d(r,{key:0,name:e.iconName,size:16,class:`mr-2 shrink-0`},null,8,[`name`])):g(``,!0),b(`span`,re(u(n.label)),p(t),17)],16)]),_:1},8,[`model`]),f(ae,{visible:j.value,"onUpdate:visible":n[2]||=e=>j.value=e,modal:``,header:vt.value,draggable:!1,style:{width:`min(auto,96vw)`}},{footer:i(()=>[b(`div`,ot,[b(`p`,st,p(yt.value),1),b(`div`,ct,[f(c,{label:`Close`,severity:`secondary`,text:``,onClick:Z}),f(c,{label:U.value.label,class:ee([`rounded`,U.value.morphClass]),size:`small`,loading:U.value.loading,disabled:!_t.value||U.value.disabled,onClick:Rt},{icon:i(()=>[U.value.state===`success`?(h(),d(r,{key:0,name:`Check`})):(h(),d(r,{key:1,name:H.value?`Save`:`Check`},null,8,[`name`]))]),_:1},8,[`label`,`loading`,`disabled`,`class`])])])]),default:i(()=>[b(`div`,Ae,[b(`div`,je,[b(`p`,Me,p(e.subject?.display_name),1),b(`p`,Ne,p(Mt.value),1)]),W.value.length?(h(),x(`div`,Fe,[b(`div`,Ie,[b(`p`,{class:`font-medium text-surface-800 dark:text-surface-100`,style:ne(At.value?`display:inline-block;padding-bottom:2px;border-bottom:1px solid currentColor;`:``)},p(G.value?.name||`No signatory selected`),5),G.value?(h(),x(y,{key:0},[(h(!0),x(y,null,m(jt.value,e=>(h(),x(`p`,{key:e,class:`text-surface-500`},p(e),1))),128)),jt.value.length?g(``,!0):(h(),x(`p`,Le,` Only the signatory name will appear under Verified and Approved. `))],64)):g(``,!0),n[7]||=b(`p`,{class:`text-xs text-surface-400 mt-2`},` Signatory from the Offices module: the office head, else its main office head, else the first office head. `,-1)])])):(h(),x(`div`,Pe,[...n[6]||=[b(`p`,{class:`text-sm font-medium text-amber-900 dark:text-amber-100`},`No signatory configured`,-1),b(`p`,{class:`text-sm text-amber-800/80 dark:text-amber-100/80 mt-1`},` Add at least one Part A office head in Signatories before generating DTR. `,-1)]])),b(`div`,Re,[n[10]||=b(`p`,{class:`text-xs uppercase tracking-[0.2em] text-surface-400 mb-2`},`Work Schedule`,-1),b(`div`,ze,[(h(),x(y,null,m(k,t=>b(`button`,{key:t.value,type:`button`,class:ee([`rounded-2xl px-3 py-2 text-sm border transition`,V.work_days.includes(t.value)?`border-sky-500 bg-sky-500 text-white`:`border-surface-200 bg-white text-surface-600 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-300`]),disabled:!e.canManage||e.isSavingReport,onClick:e=>zt(t.value)},p(t.label),11,Be)),64))]),b(`div`,Ve,[f(S,{variant:`on`},{default:i(()=>[n[8]||=b(`label`,{class:`ios-label`},`Start Date`,-1),f(v,{modelValue:V.period_start_date,"onUpdate:modelValue":n[0]||=e=>V.period_start_date=e,class:`w-full`,showIcon:``,fluid:``,dateFormat:`MM d, yy`,disabled:!e.canManage||e.isSavingReport},null,8,[`modelValue`,`disabled`])]),_:1}),f(S,{variant:`on`},{default:i(()=>[n[9]||=b(`label`,{class:`ios-label`},`End Date`,-1),f(v,{modelValue:V.period_end_date,"onUpdate:modelValue":n[1]||=e=>V.period_end_date=e,class:`w-full`,showIcon:``,fluid:``,dateFormat:`MM d, yy`,disabled:!e.canManage||e.isSavingReport},null,8,[`modelValue`,`disabled`])]),_:1})])]),J.value.length?(h(),x(`div`,He,[n[11]||=b(`p`,{class:`text-sm font-medium text-amber-900 dark:text-amber-100`},`Excluded Calendar Dates`,-1),n[12]||=b(`p`,{class:`text-sm text-amber-800/80 dark:text-amber-100/80 mt-1`},` Full-day holidays or suspensions are skipped from the DTR draft. Half-day ones keep the date but leave the AM or PM time blank. `,-1),b(`div`,Ue,[(h(!0),x(y,null,m(J.value,e=>(h(),d(_,{key:`${e.event_date}-${e.title}`,value:`${Qt(e.event_date)} · ${e.title}${Y(e)?` (${e.day_portion.toUpperCase()} only)`:``}`,severity:`warn`},null,8,[`value`]))),128))])])):g(``,!0),q.value?(h(),x(`div`,Ge,[b(`div`,Ke,[b(`div`,null,[b(`p`,qe,p(H.value?`Edit Saved Time Log`:`Edit Daily Time Log`),1),n[13]||=b(`p`,{class:`text-xs text-surface-400 mt-1`},` Leave a time blank if it does not apply for that day. Undertime hours/minutes default to 0 when empty. `,-1)]),b(`div`,Je,[e.canManage?s((h(),d(c,{key:0,label:`Auto-fill (No Late/Undertime/Absent)`,severity:`success`,outlined:``,size:`small`,class:`rounded`,disabled:!K.value.length||e.isSavingReport,onClick:Wt},{icon:i(()=>[f(r,{name:`Zap`})]),_:1},8,[`disabled`])),[[C,xt.value,void 0,{bottom:!0}]]):g(``,!0),f(_,{value:`${K.value.length} work day${K.value.length===1?``:`s`}`,severity:`secondary`},null,8,[`value`])])]),K.value.length?(h(),x(`div`,Ye,[b(`table`,Xe,[b(`thead`,null,[b(`tr`,Ze,[n[14]||=b(`th`,{class:`min-w-[100px] border border-surface-200 dark:border-surface-700 px-3 py-2 text-left font-semibold text-surface-700 dark:text-surface-100`},` Date `,-1),(h(),x(y,null,m(ut,e=>b(`th`,{key:e.field,class:`min-w-[110px] border border-surface-200 dark:border-surface-700 px-3 py-2 text-center font-semibold text-surface-700 dark:text-surface-100`},p(e.label),1)),64)),n[15]||=b(`th`,{class:`min-w-[180px] border border-surface-200 dark:border-surface-700 px-3 py-2 text-center font-semibold text-surface-700 dark:text-surface-100`},` Travel / OB `,-1)])]),b(`tbody`,null,[(h(!0),x(y,null,m(I.value,t=>(h(),x(`tr`,{key:t.work_date},[b(`td`,Qe,[b(`p`,$e,p(Qt(t.work_date)),1),b(`p`,et,p($t(t.work_date)),1)]),(h(),x(y,null,m(ut,n=>b(`td`,{key:`${t.work_date}-${n.field}`,class:`border border-surface-200 dark:border-surface-700 px-3 py-2 align-middle text-center`},[n.type===`number`?s((h(),x(`input`,{key:0,"onUpdate:modelValue":e=>t[n.field]=e,type:`number`,min:n.min,max:n.max,class:`w-full rounded border border-surface-300 bg-white px-2 py-1.5 text-center text-sm text-surface-800 outline-none transition focus:border-sky-500 dark:border-surface-700 dark:bg-surface-950 dark:text-surface-100 disabled:opacity-40`,disabled:!e.canManage||e.isSavingReport||!!t.travel_label},null,8,tt)),[[ie,t[n.field],void 0,{number:!0}]]):s((h(),x(`input`,{key:1,"onUpdate:modelValue":e=>t[n.field]=e,type:`time`,class:`w-full rounded border border-surface-300 bg-white px-2 py-1.5 text-center text-sm text-surface-800 outline-none transition focus:border-sky-500 dark:border-surface-700 dark:bg-surface-950 dark:text-surface-100 disabled:opacity-40`,disabled:!e.canManage||e.isSavingReport||!!t.travel_label||Vt(t.work_date,n.field)},null,8,nt)),[[ie,t[n.field]]])])),64)),b(`td`,rt,[s(b(`input`,{"onUpdate:modelValue":e=>t.travel_label=e,type:`text`,placeholder:`e.g. El Nido, Dumaran`,class:`w-full rounded border border-surface-300 bg-white px-2 py-1.5 text-center text-sm text-surface-800 outline-none transition focus:border-sky-500 dark:border-surface-700 dark:bg-surface-950 dark:text-surface-100`,disabled:!e.canManage||e.isSavingReport},null,8,it),[[ie,t.travel_label],[C,`Marks this day as Official Business — consecutive days with the same text merge into one OB row on the DTR.`,void 0,{top:!0}]])])]))),128))])])])):(h(),x(`div`,at,` No work dates were generated for the current schedule. Adjust the date range or selected work days. `))])):(h(),x(`div`,We,` Select the signatory and schedule range to edit daily time values. `))])]),_:1},8,[`visible`,`header`]),f(ue,{show:B.show,"onUpdate:show":n[3]||=e=>B.show=e,"html-doc":B.html,"paper-size":B.size,title:B.title},null,8,[`show`,`html-doc`,`paper-size`,`title`])])}}};export{T as t};