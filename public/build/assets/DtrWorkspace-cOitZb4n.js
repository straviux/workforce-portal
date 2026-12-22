import{r as e}from"./chunk-7ZXdHUL4.js";import{t}from"./axios-CXpDOz9f.js";import{E as n,G as r,H as i,N as a,P as o,U as s,V as c,X as l,b as u,c as d,ft as ee,g as f,h as te,ht as p,j as m,k as h,l as g,mt as ne,o as _,pt as re,q as v,r as y,s as b,u as x}from"./runtime-core.esm-bundler-7RipM9Q3.js";import{a as S}from"./runtime-dom.esm-bundler-CHpC2xaF.js";import{a as C}from"./dist-BO9zXGmV.js";import{n as ie}from"./usetoast-a-YjY1nw.js";import{t as w}from"./dayjs.min-BNO3SmBZ.js";import{t as ae}from"./contextmenu-BIWPoNst.js";import{n as oe,o as se,r as ce,s as le}from"./officeSignatory-CQ3MKXGF.js";import{n as ue}from"./PdfPreviewModal-hpank8WF.js";import{n as de,t as fe}from"./usePdfPrint-2fmhAvVl.js";import{t as pe}from"./DtrReportTemplate-BPOjYcil.js";var T=e(w()),me=`/* Physical form size: 8cm × 21cm — a narrow card, not a full page.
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
`,he={class:`space-y-4`},ge={class:`ios-section pb-4`},_e={class:`ios-card p-4 flex items-start justify-between gap-4 flex-wrap`},ve={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},ye={class:`text-sm text-surface-500 mt-1`},be={class:`text-xs text-surface-400 mt-2`},xe={class:`flex flex-wrap items-center justify-end gap-2`},Se={class:`ios-section pb-4`},Ce={class:`ios-card p-4`},we={key:0,class:`space-y-3`},Te={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},Ee={class:`text-xs text-surface-400 mt-1`},De={key:0},Oe={class:`flex items-center gap-2 flex-wrap`},ke={key:1,class:`text-center py-8 text-surface-400`},Ae={class:`space-y-4`},je={class:`rounded-2xl border border-surface-200 dark:border-surface-800 px-4 py-3`},Me={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},Ne={class:`text-xs text-surface-400 mt-1`},Pe={key:0,class:`rounded-2xl border border-amber-200 bg-amber-50 dark:border-amber-400/20 dark:bg-amber-950/20 p-4`},Fe={key:1,class:`ios-card p-4`},Ie={class:`space-y-1 text-sm`},Le={key:0,class:`text-surface-400`},Re={class:`ios-card p-4 flex items-start justify-between gap-4 flex-wrap`},ze={class:`flex flex-wrap gap-2`},Be=[`disabled`,`onClick`],Ve={class:`flex flex-wrap gap-4`},He={key:2,class:`rounded-2xl border border-amber-200 bg-amber-50 dark:border-amber-400/20 dark:bg-amber-950/20 p-4`},Ue={class:`mt-3 flex flex-wrap gap-2`},We={key:3,class:`rounded-2xl border border-dashed border-surface-300 dark:border-surface-700 p-5 text-sm text-surface-500`},Ge={key:4,class:`ios-card p-4`},Ke={class:`flex items-start justify-between gap-3 flex-wrap mb-3`},qe={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},Je={class:`flex items-center gap-2 flex-wrap`},Ye={key:0,class:`overflow-auto`},Xe={class:`min-w-full border-collapse text-xs striped-table`},Ze={class:`bg-surface-50 dark:bg-surface-900/60`},Qe={class:`border border-surface-200 dark:border-surface-700 px-3 py-2 align-top text-surface-700 dark:text-surface-200`},$e={class:`font-semibold`},et={class:`mt-1 text-[11px] uppercase tracking-[0.14em] text-surface-400`},tt=[`onUpdate:modelValue`,`min`,`max`,`disabled`],nt=[`onUpdate:modelValue`,`disabled`],rt={class:`border border-surface-200 dark:border-surface-700 px-3 py-2 align-middle text-center`},it=[`onUpdate:modelValue`,`disabled`],at={key:1,class:`rounded-2xl border border-dashed border-surface-300 dark:border-surface-700 p-5 text-sm text-surface-500`},ot={class:`flex w-full items-center justify-between gap-3 flex-wrap`},st={class:`text-xs text-surface-400`},ct={class:`flex items-center gap-2 flex-wrap`},E={__name:`DtrWorkspace`,props:{moduleType:{type:String,required:!0},subject:{type:Object,default:null},reports:{type:Array,default:()=>[]},calendarEvents:{type:Array,default:()=>[]},officeHeads:{type:Array,default:()=>[]},canManage:{type:Boolean,default:!1},isSavingReport:{type:Boolean,default:!1},isDeletingReport:{type:Boolean,default:!1},saveAction:{type:Object,default:()=>({state:`idle`,label:`Save DTR`,loading:!1,disabled:!1,morphClass:``})},updateAction:{type:Object,default:()=>({state:`idle`,label:`Update DTR`,loading:!1,disabled:!1,morphClass:``})}},emits:[`save-report`,`update-report`,`delete-report`],setup(e,{emit:w}){let E=e,D=w,O=C(),k=ie(),{buildHtmlDoc:lt}=de(),A=[{label:`Mon`,value:`monday`},{label:`Tue`,value:`tuesday`},{label:`Wed`,value:`wednesday`},{label:`Thu`,value:`thursday`},{label:`Fri`,value:`friday`},{label:`Sat`,value:`saturday`},{label:`Sun`,value:`sunday`}],ut=[{field:`am_arrival`,label:`AM Arrival`,type:`time`},{field:`am_departure`,label:`AM Departure`,type:`time`},{field:`pm_arrival`,label:`PM Arrival`,type:`time`},{field:`pm_departure`,label:`PM Departure`,type:`time`},{field:`undertime_hours`,label:`Undertime Hrs.`,type:`number`,min:0,max:23},{field:`undertime_minutes`,label:`Undertime Mins.`,type:`number`,min:0,max:59}],j={am_arrival:[`07:00`,`08:00`],am_departure:[`12:00`,`12:29`],pm_arrival:[`12:30`,`13:00`],pm_departure_compressed:[`19:00`,`19:30`],pm_departure_standard:[`17:00`,`17:30`]},M=v(!1),N=v(null),P=v(null),F=v(null),I=v(null),dt=v([]);function ft(e){let t=[{label:`Preview`,iconName:`Eye`,disabled:N.value===e.id||P.value===e.id||F.value===e.id,command:()=>Rt(e)}];E.canManage&&t.push({label:`Edit`,iconName:`Pencil`,disabled:E.isSavingReport||E.isDeletingReport||N.value===e.id||F.value===e.id||P.value===e.id,command:()=>It(e)},{label:`Delete`,iconName:`Trash2`,class:`text-red-500`,disabled:E.isSavingReport||E.isDeletingReport||P.value===e.id||N.value===e.id||F.value===e.id,command:()=>Lt(e)}),dt.value=t}function pt(e,t){if(ft(t),typeof I.value?.show==`function`){I.value.show(e);return}I.value?.toggle(e)}let L=v([]),R=v(null),z=v([]),B=_(()=>se(_t.value,z.value,E.subject?.office_of_assignment||E.subject?.office||null,`dtr`));async function mt(){try{z.value=await ce()}catch{z.value=[]}}let ht=v(!1),V=r({show:!1,html:``,title:``,size:`a4`}),H=r({work_days:[`monday`,`tuesday`,`wednesday`,`thursday`,`friday`],period_start_date:null,period_end_date:null}),gt=_(()=>!!E.subject&&E.canManage),U=_(()=>R.value!==null),W=_(()=>U.value?E.updateAction:E.saveAction),_t=_(()=>E.officeHeads??[]),G=_(()=>B.value?.head??null),K=_(()=>L.value.map(e=>e.work_date)),q=_(()=>!!G.value&&H.work_days.length>0&&H.period_start_date&&H.period_end_date&&!(0,T.default)(H.period_end_date).isBefore((0,T.default)(H.period_start_date),`day`)),vt=_(()=>E.canManage&&!E.isSavingReport&&q.value&&K.value.length>0),yt=_(()=>U.value?`Update Generated DTR`:`Generate DTR`),bt=_(()=>_t.value.length?G.value?q.value?U.value?`Update the time log below, then save your changes.`:`Fill in the time log below, then save to generate the DTR.`:`Select the schedule range to build the daily time log.`:`No signatory is available for this report.`:`Add at least one Part A office head signatory before generating DTR.`),xt=_(()=>H.work_days.length===4?j.pm_departure_compressed:j.pm_departure_standard),St=_(()=>{let[e,t]=xt.value;return`Randomizes each day within official hours — AM Arrival ${Q(j.am_arrival[0])}-${Q(j.am_arrival[1])}, AM Departure ${Q(j.am_departure[0])}-${Q(j.am_departure[1])}, PM Arrival ${Q(j.pm_arrival[0])}-${Q(j.pm_arrival[1])}, PM Departure ${Q(e)}-${Q(t)} (${H.work_days.length}-day week). Undertime set to 0h 0m.`}),J=_(()=>Xt(H.period_start_date,H.period_end_date)),Y=e=>[`am`,`pm`].includes(e.day_portion),Ct=_(()=>new Set(J.value.filter(e=>!Y(e)).map(e=>e.event_date))),wt=_(()=>new Map(J.value.filter(Y).map(e=>[e.event_date,e.day_portion]))),Tt=_(()=>nn(E.subject?.office)||`SCHOLARSHIP PROGRAM`),Et=_(()=>nn(E.subject?.display_name)||`______________________________`),Dt=_(()=>nn(E.subject?.designation||E.subject?.secondary_label)||`______________________________`),Ot=_(()=>$(G.value?.name||O.props.auth?.user?.name)||`______________________________`),kt=_(()=>G.value?rn(B.value?.titles??[]):[$(O.props.auth?.user?.designation||O.props.auth?.user?.office_designation)||`Program Manager`]),At=_(()=>$(G.value?.office||O.props.auth?.user?.office)),jt=_(()=>B.value?.underline??!0);_(()=>B.value?.showDesignation??!0),_(()=>B.value?.showOffice??!0),_(()=>B.value?.infoOrder??`designation_first`);let Mt=_(()=>oe(B.value)),Nt=_(()=>E.subject?[E.subject.employee_no,E.subject.office,E.subject.designation||E.subject.secondary_label].filter(Boolean).join(` · `)||`DTR subject ready.`:`Select a subject to generate DTR.`),Pt=_(()=>E.subject?E.canManage?`Generate DTR from the action on the right.`:`Review the generated DTR records here.`:`Select a subject to generate DTR.`);n(mt),c([()=>H.work_days.slice(),()=>H.period_start_date,()=>H.period_end_date],()=>{ht.value||!M.value||Vt()},{deep:!0});function Ft(){gt.value&&(mt(),Jt(),L.value=[],M.value=!0,Vt())}async function It(e){if(!(!E.canManage||E.isSavingReport||E.isDeletingReport)){P.value=e.id;try{let{data:n}=await t.get(cn(e.id)),r=n.data;ht.value=!0,R.value=e.id,H.work_days=[...r.work_days??[]],H.period_start_date=Yt(r.period_start_date),H.period_end_date=Yt(r.period_end_date),L.value=qt(r.daily_values??[]),M.value=!0}catch(e){Jt(),L.value=[],k.add({severity:`error`,summary:`Error`,detail:e.response?.data?.message??`Could not load the saved DTR for editing.`,life:4e3})}finally{ht.value=!1,P.value=null}}}function Lt(e){!E.canManage||E.isSavingReport||E.isDeletingReport||window.confirm(`Delete the DTR record for ${on(e)}?`)&&(F.value=e.id,D(`delete-report`,{report_id:e.id},{onSuccess:()=>{R.value===e.id&&Z(),F.value=null},onError:()=>{F.value=null}}))}async function Rt(e){N.value=e.id;try{let{data:n}=await t.get(cn(e.id)),r=n.data,i=le(E.officeHeads,r.office_head_signatory_id,`dtr`,r.signatory_show_office!==!1),a=Xt(r.period_start_date,r.period_end_date),o=fe(pe,{documentRows:Zt(r.period_start_date,r.period_end_date,r.work_days??[],r.daily_values??[],a),preparedByOffice:Tt.value,preparedByName:Et.value,preparedByTitle:Dt.value,reviewerName:$(i.head?.name)||$(r.signatory_name)||Ot.value,reviewerTitles:r.office_head_signatory_id?rn(i.head?i.titles:r.signatory_titles):kt.value,reviewerOffice:$(i.head?.office)||$(r.signatory_office)||At.value,reviewerNameUnderline:!0,reviewerShowDesignation:r.signatory_show_designation!==!1,reviewerShowOffice:i.showOffice,reviewerInfoOrder:r.signatory_info_order===`office_first`?`office_first`:`designation_first`,documentPeriodLabel:tn(r.period_start_date,r.period_end_date)}),s=`DTR-${String(E.subject?.display_name??`DTR_${e.id}`).replace(/\s+/g,`_`)}-${(0,T.default)(r.period_start_date).format(`YYYYMMDD`)}`,c=`<style>@media screen { body { font-family: Arial, Helvetica, sans-serif; } } @media print { body { padding: 0; font-family: Arial, Helvetica, sans-serif; } } ${me}</style>${`<div class="dtr-print-sheet"><div class="dtr-card">${o}</div><div class="dtr-card">${o}</div></div>`}`;V.title=s,V.size=`a4`,V.html=lt(c,s,`a4`),V.show=!0}catch(e){k.add({severity:`error`,summary:`Error`,detail:e.response?.data?.message??`Could not open the saved DTR preview.`,life:4e3})}finally{N.value=null}}function zt(){if(!vt.value)return;let e={period_start_date:Qt(H.period_start_date),period_end_date:Qt(H.period_end_date),work_days:[...H.work_days],daily_values:L.value.map(e=>({work_date:e.work_date,am_arrival:e.am_arrival||null,am_departure:e.am_departure||null,pm_arrival:e.pm_arrival||null,pm_departure:e.pm_departure||null,undertime_hours:Number(e.undertime_hours)||0,undertime_minutes:Number(e.undertime_minutes)||0,travel_label:$(e.travel_label)||null}))};if(U.value){D(`update-report`,{report_id:R.value,...e},{onSuccess:()=>{Z()}});return}D(`save-report`,e,{onSuccess:()=>{Z()}})}function Bt(e){if(!(!E.canManage||E.isSavingReport)){if(H.work_days.includes(e)){H.work_days=H.work_days.filter(t=>t!==e);return}H.work_days=A.map(e=>e.value).filter(t=>t===e||H.work_days.includes(t))}}function Vt(){if(!q.value){L.value=[];return}let e=Kt(),t=new Map(L.value.map(e=>[e.work_date,e]));L.value=e.map(e=>Ut(t.get(e)??Wt(e)))}function Ht(e,t){let n=wt.value.get(e);return!!n&&String(t).startsWith(`${n}_`)}function Ut(e){let t=wt.value.get(e.work_date);return t?{...e,[`${t}_arrival`]:``,[`${t}_departure`]:``}:e}function Wt(e){return{work_date:e,am_arrival:``,am_departure:``,pm_arrival:``,pm_departure:``,undertime_hours:0,undertime_minutes:0,travel_label:``}}function Gt(){if(!E.canManage||E.isSavingReport||!L.value.length)return;let[e,t]=xt.value;L.value=L.value.map(n=>n.travel_label?n:Ut({...n,am_arrival:X(...j.am_arrival),am_departure:X(...j.am_departure),pm_arrival:X(...j.pm_arrival),pm_departure:X(e,t),undertime_hours:0,undertime_minutes:0})),k.add({severity:`success`,summary:`Auto-filled`,detail:`Randomized ${L.value.length} work day${L.value.length===1?``:`s`} within official hours, with no undertime.`,life:3e3})}function X(e,t){let n=e=>{let[t,n]=e.split(`:`).map(Number);return t*60+n},r=n(e),i=n(t),a=r+Math.floor(Math.random()*(i-r+1)),o=Math.floor(a/60),s=a%60;return`${String(o).padStart(2,`0`)}:${String(s).padStart(2,`0`)}`}function Kt(){let e=(0,T.default)(H.period_start_date),t=(0,T.default)(H.period_end_date),n=new Set(H.work_days),r=[],i=e.startOf(`day`);for(;!i.isAfter(t,`day`);){let e=i.format(`YYYY-MM-DD`);n.has(i.format(`dddd`).toLowerCase())&&!Ct.value.has(e)&&r.push(e),i=i.add(1,`day`)}return r}function qt(e){return(e??[]).map(e=>({work_date:e.work_date,am_arrival:e.am_arrival??``,am_departure:e.am_departure??``,pm_arrival:e.pm_arrival??``,pm_departure:e.pm_departure??``,undertime_hours:e.undertime_hours??0,undertime_minutes:e.undertime_minutes??0,travel_label:e.travel_label??``}))}function Jt(){R.value=null}function Z(){M.value=!1,Jt(),L.value=[]}function Yt(e){if(!e)return null;let t=(0,T.default)(e);return t.isValid()?t.toDate():null}function Xt(e,t){if(!e||!t)return[];let n=(0,T.default)(e).startOf(`day`),r=(0,T.default)(t).endOf(`day`);return(E.calendarEvents??[]).filter(e=>{let t=(0,T.default)(e.event_date);return t.isValid()&&!t.isBefore(n,`day`)&&!t.isAfter(r,`day`)}).sort((e,t)=>e.event_date.localeCompare(t.event_date))}function Zt(e,t,n,r,i=[]){if(!e||!t)return[];let a=new Set((n??[]).map(e=>String(e).toLowerCase())),o=new Map(i.filter(e=>!Y(e)).map(e=>[e.event_date,e])),s=new Map(i.filter(Y).map(e=>[e.event_date,e])),c=new Map((r??[]).map(e=>[e.work_date,e])),l=[],u=(0,T.default)(e).startOf(`day`),d=(0,T.default)(t).startOf(`day`);for(;!u.isAfter(d,`day`);){let e=u.format(`YYYY-MM-DD`),t=u.format(`dddd`).toLowerCase(),n=o.get(e);if(n){l.push({key:`special-${e}`,kind:n.event_type===`work_suspension`?`work_suspension`:`special`,day_number:u.date(),label:n.event_type===`work_suspension`?`WORK SUSPENSION`:`HOLIDAY`}),u=u.add(1,`day`);continue}if(!a.has(t)){l.push({key:`special-${e}`,kind:`offday`,day_number:u.date(),label:u.format(`dddd`).toUpperCase()}),u=u.add(1,`day`);continue}let r=$(c.get(e)?.travel_label);if(r){let e=[u],t=u.add(1,`day`);for(;!t.isAfter(d,`day`);){let n=t.format(`YYYY-MM-DD`),i=t.format(`dddd`).toLowerCase();if(o.has(n)||!a.has(i)||$(c.get(n)?.travel_label)!==r)break;e.push(t),t=t.add(1,`day`)}e.forEach((t,n)=>{l.push({key:`travel-${t.format(`YYYY-MM-DD`)}`,kind:`travel`,day_number:t.date(),label:n===0?`OB - ${r}`:null,rowspan:n===0?e.length:null,merged:n!==0})}),u=e[e.length-1].add(1,`day`);continue}let i=s.get(e);l.push({key:`work-${e}`,kind:`work`,day_number:u.date(),values:c.get(e)??Wt(e),half_day_portion:i?.day_portion??null,half_day_label:i?i.event_type===`work_suspension`?`WORK SUSPENSION`:`HOLIDAY`:null}),u=u.add(1,`day`)}return l}function Qt(e){return e?(0,T.default)(e).format(`YYYY-MM-DD`):``}function $t(e){return(0,T.default)(e).format(`MMM D`)}function en(e){return(0,T.default)(e).format(`ddd`).toUpperCase()}function Q(e){return(0,T.default)(`2000-01-01T${e}`).format(`h:mm A`)}function tn(e,t){if(!e||!t)return`—`;let n=(0,T.default)(e),r=(0,T.default)(t);return!n.isValid()||!r.isValid()?`—`:n.year()===r.year()?n.month()===r.month()?`${n.format(`MMMM`).toUpperCase()} ${n.date()}-${r.date()}, ${r.format(`YYYY`)}`:`${n.format(`MMMM`).toUpperCase()} ${n.date()}-${r.format(`MMMM`).toUpperCase()} ${r.date()}, ${r.format(`YYYY`)}`:`${n.format(`MMMM`).toUpperCase()} ${n.date()}, ${n.format(`YYYY`)} - ${r.format(`MMMM`).toUpperCase()} ${r.date()}, ${r.format(`YYYY`)}`}function nn(e){let t=String(e??``).trim();return t?t.toUpperCase():``}function $(e){return String(e??``).trim()}function rn(e){return(Array.isArray(e)?e:[]).map(e=>$(e)).filter(Boolean)}function an(e){return A.find(t=>t.value===e)?.label??e}function on(e){return`${(0,T.default)(e.period_start_date).format(`MMM D, YYYY`)} - ${(0,T.default)(e.period_end_date).format(`MMM D, YYYY`)}`}function sn(e){return e?(0,T.default)(e).format(`MMM D, YYYY h:mm A`):`Saved`}function cn(e){return E.moduleType===`personal`?`/api/dtr/personal/reports/${e}`:`/api/dtr/employees/${E.subject?.id}/reports/${e}`}return(t,n)=>{let r=a(`AppIcon`),c=a(`Button`),_=a(`Tag`),v=a(`DatePicker`),C=a(`FloatLabel`),ie=a(`Dialog`),w=o(`tooltip`);return h(),x(`div`,he,[b(`div`,ge,[b(`div`,_e,[b(`div`,null,[b(`p`,ve,p(e.subject?.display_name||`No subject selected`),1),b(`p`,ye,p(Nt.value),1),b(`p`,be,p(Pt.value),1)]),b(`div`,xe,[f(c,{label:`Generate DTR`,severity:`info`,outlined:``,class:`rounded`,size:`small`,disabled:!gt.value,onClick:Ft},{icon:i(()=>[f(r,{name:`FilePen`})]),_:1},8,[`disabled`])])])]),b(`div`,Se,[n[5]||=b(`p`,{class:`ios-section-label`},`Generated DTR Records`,-1),b(`div`,Ce,[e.reports.length?(h(),x(`div`,we,[(h(!0),x(y,null,m(e.reports,e=>(h(),x(`div`,{key:e.id,class:`rounded-2xl border border-surface-200 dark:border-surface-800 px-4 py-3 flex items-start justify-between gap-3 flex-wrap`},[b(`div`,null,[b(`p`,Te,p(on(e)),1),b(`p`,Ee,[te(p((e.work_days||[]).map(an).join(`, `))+` `,1),e.generated_by_name?(h(),x(`span`,De,`· Generated by `+p(e.generated_by_name),1)):g(``,!0)])]),b(`div`,Oe,[f(c,{severity:`secondary`,text:``,rounded:``,size:`small`,onClick:t=>pt(t,e)},{icon:i(()=>[f(r,{name:`EllipsisVertical`})]),_:1},8,[`onClick`]),f(_,{value:`${e.day_count} days`,severity:`secondary`},null,8,[`value`]),f(_,{value:sn(e.created_at),severity:`info`},null,8,[`value`])])]))),128))])):(h(),x(`div`,ke,[f(r,{name:`CalendarClock`,size:36,class:`block mb-3`}),n[4]||=b(`p`,{class:`text-sm`},`No DTR records generated yet.`,-1)]))])]),f(l(ae),{ref_key:`rowMenuRef`,ref:I,model:dt.value},{item:i(({item:e,label:t,props:n})=>[b(`a`,re(u(n.action)),[e.iconName?(h(),d(r,{key:0,name:e.iconName,size:16,class:`mr-2 shrink-0`},null,8,[`name`])):g(``,!0),b(`span`,re(u(n.label)),p(t),17)],16)]),_:1},8,[`model`]),f(ie,{visible:M.value,"onUpdate:visible":n[2]||=e=>M.value=e,modal:``,header:yt.value,draggable:!1,style:{width:`min(auto,96vw)`}},{footer:i(()=>[b(`div`,ot,[b(`p`,st,p(bt.value),1),b(`div`,ct,[f(c,{label:`Close`,severity:`secondary`,text:``,onClick:Z}),f(c,{label:W.value.label,class:ee([`rounded`,W.value.morphClass]),size:`small`,loading:W.value.loading,disabled:!vt.value||W.value.disabled,onClick:zt},{icon:i(()=>[W.value.state===`success`?(h(),d(r,{key:0,name:`Check`})):(h(),d(r,{key:1,name:U.value?`Save`:`Check`},null,8,[`name`]))]),_:1},8,[`label`,`loading`,`disabled`,`class`])])])]),default:i(()=>[b(`div`,Ae,[b(`div`,je,[b(`p`,Me,p(e.subject?.display_name),1),b(`p`,Ne,p(Nt.value),1)]),_t.value.length?(h(),x(`div`,Fe,[b(`div`,Ie,[b(`p`,{class:`font-medium text-surface-800 dark:text-surface-100`,style:ne(jt.value?`display:inline-block;padding-bottom:2px;border-bottom:1px solid currentColor;`:``)},p(G.value?.name||`No signatory selected`),5),G.value?(h(),x(y,{key:0},[(h(!0),x(y,null,m(Mt.value,e=>(h(),x(`p`,{key:e,class:`text-surface-500`},p(e),1))),128)),Mt.value.length?g(``,!0):(h(),x(`p`,Le,` Only the signatory name will appear under Verified and Approved. `))],64)):g(``,!0),n[7]||=b(`p`,{class:`text-xs text-surface-400 mt-2`},` Signatory from the Offices module: the office head, else its main office head, else the first office head. `,-1)])])):(h(),x(`div`,Pe,[...n[6]||=[b(`p`,{class:`text-sm font-medium text-amber-900 dark:text-amber-100`},`No signatory configured`,-1),b(`p`,{class:`text-sm text-amber-800/80 dark:text-amber-100/80 mt-1`},` Add at least one Part A office head in Signatories before generating DTR. `,-1)]])),b(`div`,Re,[n[10]||=b(`p`,{class:`text-xs uppercase tracking-[0.2em] text-surface-400 mb-2`},`Work Schedule`,-1),b(`div`,ze,[(h(),x(y,null,m(A,t=>b(`button`,{key:t.value,type:`button`,class:ee([`rounded-2xl px-3 py-2 text-sm border transition`,H.work_days.includes(t.value)?`border-sky-500 bg-sky-500 text-white`:`border-surface-200 bg-white text-surface-600 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-300`]),disabled:!e.canManage||e.isSavingReport,onClick:e=>Bt(t.value)},p(t.label),11,Be)),64))]),b(`div`,Ve,[f(C,{variant:`on`},{default:i(()=>[n[8]||=b(`label`,{class:`ios-label`},`Start Date`,-1),f(v,{modelValue:H.period_start_date,"onUpdate:modelValue":n[0]||=e=>H.period_start_date=e,class:`w-full`,showIcon:``,fluid:``,dateFormat:`MM d, yy`,disabled:!e.canManage||e.isSavingReport},null,8,[`modelValue`,`disabled`])]),_:1}),f(C,{variant:`on`},{default:i(()=>[n[9]||=b(`label`,{class:`ios-label`},`End Date`,-1),f(v,{modelValue:H.period_end_date,"onUpdate:modelValue":n[1]||=e=>H.period_end_date=e,class:`w-full`,showIcon:``,fluid:``,dateFormat:`MM d, yy`,disabled:!e.canManage||e.isSavingReport},null,8,[`modelValue`,`disabled`])]),_:1})])]),J.value.length?(h(),x(`div`,He,[n[11]||=b(`p`,{class:`text-sm font-medium text-amber-900 dark:text-amber-100`},`Excluded Calendar Dates`,-1),n[12]||=b(`p`,{class:`text-sm text-amber-800/80 dark:text-amber-100/80 mt-1`},` Full-day holidays or suspensions are skipped from the DTR draft. Half-day ones keep the date but leave the AM or PM time blank. `,-1),b(`div`,Ue,[(h(!0),x(y,null,m(J.value,e=>(h(),d(_,{key:`${e.event_date}-${e.title}`,value:`${$t(e.event_date)} · ${e.title}${Y(e)?` (${e.day_portion.toUpperCase()} only)`:``}`,severity:`warn`},null,8,[`value`]))),128))])])):g(``,!0),q.value?(h(),x(`div`,Ge,[b(`div`,Ke,[b(`div`,null,[b(`p`,qe,p(U.value?`Edit Saved Time Log`:`Edit Daily Time Log`),1),n[13]||=b(`p`,{class:`text-xs text-surface-400 mt-1`},` Leave a time blank if it does not apply for that day. Undertime hours/minutes default to 0 when empty. `,-1)]),b(`div`,Je,[e.canManage?s((h(),d(c,{key:0,label:`Auto-fill (No Late/Undertime/Absent)`,severity:`success`,outlined:``,size:`small`,class:`rounded`,disabled:!K.value.length||e.isSavingReport,onClick:Gt},{icon:i(()=>[f(r,{name:`Zap`})]),_:1},8,[`disabled`])),[[w,St.value,void 0,{bottom:!0}]]):g(``,!0),f(_,{value:`${K.value.length} work day${K.value.length===1?``:`s`}`,severity:`secondary`},null,8,[`value`])])]),K.value.length?(h(),x(`div`,Ye,[b(`table`,Xe,[b(`thead`,null,[b(`tr`,Ze,[n[14]||=b(`th`,{class:`min-w-[100px] border border-surface-200 dark:border-surface-700 px-3 py-2 text-left font-semibold text-surface-700 dark:text-surface-100`},` Date `,-1),(h(),x(y,null,m(ut,e=>b(`th`,{key:e.field,class:`min-w-[110px] border border-surface-200 dark:border-surface-700 px-3 py-2 text-center font-semibold text-surface-700 dark:text-surface-100`},p(e.label),1)),64)),n[15]||=b(`th`,{class:`min-w-[180px] border border-surface-200 dark:border-surface-700 px-3 py-2 text-center font-semibold text-surface-700 dark:text-surface-100`},` Travel / OB `,-1)])]),b(`tbody`,null,[(h(!0),x(y,null,m(L.value,t=>(h(),x(`tr`,{key:t.work_date},[b(`td`,Qe,[b(`p`,$e,p($t(t.work_date)),1),b(`p`,et,p(en(t.work_date)),1)]),(h(),x(y,null,m(ut,n=>b(`td`,{key:`${t.work_date}-${n.field}`,class:`border border-surface-200 dark:border-surface-700 px-3 py-2 align-middle text-center`},[n.type===`number`?s((h(),x(`input`,{key:0,"onUpdate:modelValue":e=>t[n.field]=e,type:`number`,min:n.min,max:n.max,class:`w-full rounded border border-surface-300 bg-white px-2 py-1.5 text-center text-sm text-surface-800 outline-none transition focus:border-sky-500 dark:border-surface-700 dark:bg-surface-950 dark:text-surface-100 disabled:opacity-40`,disabled:!e.canManage||e.isSavingReport||!!t.travel_label},null,8,tt)),[[S,t[n.field],void 0,{number:!0}]]):s((h(),x(`input`,{key:1,"onUpdate:modelValue":e=>t[n.field]=e,type:`time`,class:`w-full rounded border border-surface-300 bg-white px-2 py-1.5 text-center text-sm text-surface-800 outline-none transition focus:border-sky-500 dark:border-surface-700 dark:bg-surface-950 dark:text-surface-100 disabled:opacity-40`,disabled:!e.canManage||e.isSavingReport||!!t.travel_label||Ht(t.work_date,n.field)},null,8,nt)),[[S,t[n.field]]])])),64)),b(`td`,rt,[s(b(`input`,{"onUpdate:modelValue":e=>t.travel_label=e,type:`text`,placeholder:`e.g. El Nido, Dumaran`,class:`w-full rounded border border-surface-300 bg-white px-2 py-1.5 text-center text-sm text-surface-800 outline-none transition focus:border-sky-500 dark:border-surface-700 dark:bg-surface-950 dark:text-surface-100`,disabled:!e.canManage||e.isSavingReport},null,8,it),[[S,t.travel_label],[w,`Marks this day as Official Business — consecutive days with the same text merge into one OB row on the DTR.`,void 0,{top:!0}]])])]))),128))])])])):(h(),x(`div`,at,` No work dates were generated for the current schedule. Adjust the date range or selected work days. `))])):(h(),x(`div`,We,` Select the signatory and schedule range to edit daily time values. `))])]),_:1},8,[`visible`,`header`]),f(ue,{show:V.show,"onUpdate:show":n[3]||=e=>V.show=e,"html-doc":V.html,"paper-size":V.size,title:V.title},null,8,[`show`,`html-doc`,`paper-size`,`title`])])}}};export{E as default};