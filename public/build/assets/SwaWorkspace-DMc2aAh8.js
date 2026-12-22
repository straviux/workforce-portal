import{r as e}from"./chunk-7ZXdHUL4.js";import{t}from"./axios-CXpDOz9f.js";import{E as n,G as r,H as i,N as a,P as o,U as s,V as c,X as ee,b as te,c as l,ft as u,g as d,h as ne,ht as f,j as p,k as m,l as h,mt as re,o as g,pt as ie,q as _,r as v,s as y,u as b}from"./runtime-core.esm-bundler-7RipM9Q3.js";import{a as ae}from"./runtime-dom.esm-bundler-CHpC2xaF.js";import{a as oe}from"./dist-BO9zXGmV.js";import{n as se}from"./usetoast-QNkLEtka.js";import{t as x}from"./dayjs.min-BWiVzJcI.js";import{t as ce}from"./contextmenu-D_C6EqU6.js";import{a as le,n as ue,r as de}from"./officeSignatory-CvHx2O0-.js";import{n as fe}from"./PdfPreviewModal-hpank8WF.js";import{n as pe,t as me}from"./usePdfPrint-CZJyGr9Y.js";import{t as he}from"./SwaReportTemplate-BkkhhK4j.js";var S=e(x()),ge=`.swa-sheet {
    width: 194mm;
    max-width: 100%;
    margin: 0 auto;
    background: #ffffff;
    color: #111827;
    font-family: Arial, Helvetica, sans-serif;
    padding: 12px 14px 10px;
}

.swa-sheet__header {
    text-align: center;
    margin-bottom: 12px;
}

.swa-sheet__header-logos {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
}

.swa-sheet__header-logos--stacked {
    flex-direction: column;
}

.swa-sheet__header-text {
    /* flex: 1 removed so logos stay close to header text */
}

.swa-sheet__logo {
    width: 70px;
    height: 70px;
    object-fit: contain;
    flex-shrink: 0;
}

.swa-sheet__line {
    font-size: 12px;
    line-height: 1.25;
}

.swa-sheet__line--title,
.swa-sheet__line--name {
    font-weight: 700;
}

.swa-sheet__line--designation,
.swa-sheet__line--period {
    font-size: 11px;
}

.swa-layout-table {
    width: 100%;
    border-collapse: collapse;
    table-layout: fixed;
    font-size: 11px;
    margin: 0 auto;
}

.swa-layout-table th,
.swa-layout-table td {
    border: 1px solid #111827;
}
/* Keep the rows compact so a full 31-day report and its signatories fit on
 * the same A4 page. */
.swa-layout-table td {
    height: 26px;
}

/* Slanted task headers, matching the SWA paper form.
 *
 * The header band height is set per report (with a 100px minimum) so rotated
 * task titles never run out of the top of the frame. Each task column's left
 * edge is a diagonal rule running from the bottom-left to the top-right of
 * its column; the rules are shared cell boundaries, so neighbouring cells do
 * not draw parallel lines. The component supplies the band height, the
 * corner-to-corner rule length and the slant angle, so the rules and labels
 * stay aligned for any height. Rules use borders rather than backgrounds so
 * they print even when background graphics are off.
 *
 * The DATE label and task labels are rotated into their respective wedges;
 * the trailing empty column closes the rectangular outer frame. Overflow is
 * clipped to the table so the rules cannot poke out past the outer border.
 */
.swa-layout-table {
    overflow: hidden;
}

.swa-layout-table thead th {
    border: none;
    height: var(--swa-header-height, 96px);
    vertical-align: bottom;
}

.swa-layout-table thead .swa-date-header-cell {
    position: relative;
    width: 40pt;
    padding: 0;
    text-align: center;
    border-top: 1px solid #111827;
    border-bottom: 1px solid #111827;
    border-left: 1px solid #111827;
}

.swa-date-header-cell__text {
    position: absolute;
    left: 26px;
    top: calc(var(--swa-header-height, 100px) - 40px);
    display: block;
    transform: rotate(calc(-1 * var(--swa-slant-angle, 46deg)));
    transform-origin: left bottom;
    font-size: 10pt;
    line-height: 1.15;
    font-weight: 700;
    white-space: nowrap;
}

.swa-layout-table thead .swa-task-header {
    position: relative;
    padding: 0;
    border-top: 1px solid #111827;
    border-bottom: 1px solid #111827;
}

.swa-layout-table thead .swa-task-header--trailing {
    border-right: 1px solid #111827;
}

.swa-task-header__divider {
    position: absolute;
    left: 0;
    bottom: 0;
    width: var(--swa-divider-length, 139px);
    height: 0;
    border-top: 1px solid #111827;
    transform: rotate(calc(-1 * var(--swa-slant-angle, 46deg)));
    transform-origin: left bottom;
}

.swa-task-header__text {
    position: absolute;
    left: 50px;
    bottom: 0;
    display: block;
    width: 112px;
    padding: 0 2px 2px;
    white-space: normal;
    overflow-wrap: anywhere;
    word-break: break-word;
    hyphens: auto;
    transform: rotate(calc(-1 * var(--swa-slant-angle, 46deg)));
    transform-origin: left bottom;
    font-size: 7pt;
    line-height: 1.15;
    text-align: left;
    font-weight: 700;
}

.swa-date-cell {
    width: 52px;
    text-align: center;
    font-weight: 700;
}

.swa-special-row {
    text-align: center;
    font-weight: 700;
    letter-spacing: 0.08em;
}

.swa-value-cell {
    text-align: center;
}

.swa-value-input {
    width: 100%;
    min-width: 56px;
    border: none;
    background: transparent;
    text-align: center;
    font-size: 12px;
    outline: none;
}

.swa-value-text {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-height: 20px;
    font-size: 12px;
    font-weight: 600;
}

.swa-mark-btn {
    width: 100%;
    min-height: 20px;
    border: none;
    background: transparent;
    font-size: 15px;
    font-weight: 700;
    line-height: 1;
}

.swa-value-input:disabled,
.swa-mark-btn:disabled {
    color: #111827;
    opacity: 1;
}

.swa-attestation {
    width: 100%;
    margin: 0 auto !important;
    text-indent: 36px;
    margin-top: 12px !important;
    padding: 0 32px;
    font-size: 9pt;
    line-height: 1.25;
    text-align: justify;
}

.swa-signatures {
    width: 100%;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 56px;
    margin-top: 22px;
}

.swa-signature-label {
    font-size: 12px;
    margin-bottom: 32px !important;
}

.swa-signature-line {
    min-height: 20px;
    border-bottom: 1px solid #111827;
    padding-bottom: 4px;
    text-align: center;
    font-size: 12px;
    font-weight: 700;
}

.swa-signature-line--plain {
    border-bottom: none;
    padding-bottom: 0;
}

.swa-signature-title {
    margin-top: 4px;
    text-align: center;
    font-size: 11px;
}

.swa-signature-title + .swa-signature-title {
    margin-top: 2px;
}

.swa-revision-table {
    width: 82%;
    margin-top: 28px;
    border-collapse: collapse;
    font-size: 10px;
    position: absolute;
    left: 50%;
    transform: translate(-50%, -50%);
    bottom: 3pt;
}

.swa-revision-table td {
    border: 1px solid #111827;
    padding: 2px 6px;
}
`,_e={class:`space-y-4`},ve={class:`ios-section pb-4`},ye={class:`ios-card p-4 flex items-start justify-between gap-4 flex-wrap`},be={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},xe={class:`text-sm text-surface-500 mt-1`},Se={class:`flex justify-between items-center gap-4 mt-2`},Ce={class:`text-xs text-surface-400 mt-2`},we={class:`flex flex-wrap items-center justify-end gap-2`},Te={class:`ios-section pb-4`},Ee={class:`ios-card p-4`},De={key:0,class:`space-y-3`},Oe={class:`flex-1 min-w-0`},ke={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},Ae={class:`text-xs text-surface-400 mt-1`},je={key:0},Me={class:`flex items-center gap-2 flex-wrap flex-shrink-0`},Ne={class:`flex-1 flex justify-end`},Pe={key:1,class:`text-center py-8 text-surface-400`},Fe={class:`space-y-4`},Ie={class:`rounded-2xl border border-surface-200 dark:border-surface-800 px-4 py-3`},Le={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},Re={class:`text-xs text-surface-400 mt-1`},ze={class:`flex items-center justify-between gap-3 flex-wrap`},Be={class:`flex items-center gap-3`},Ve={class:`text-sm text-surface-500`},He={key:0,class:`rounded-2xl border border-surface-200 dark:border-surface-800 bg-surface-50 dark:bg-surface-900/80 p-4 text-sm text-surface-500`},Ue={key:1,class:`rounded-2xl border border-sky-200 bg-sky-50 dark:border-sky-400/20 dark:bg-sky-950/20 p-4 text-sm text-sky-900 dark:text-sky-100`},We={class:`space-y-3`},Ge={class:`ios-form-group`},Ke={class:`ios-form-group`},qe={key:0,class:`md:col-start-2 md:col-span-2 grid gap-3 md:grid-cols-2`},Je={class:`ios-form-group`},Ye={class:`ios-form-group`},Xe={class:`flex w-full items-center justify-between gap-3 flex-wrap`},Ze={class:`text-xs text-surface-400`},Qe={class:`flex items-center gap-2`},$e={class:`space-y-4`},et={class:`rounded-2xl border border-surface-200 dark:border-surface-800 px-4 py-3`},tt={class:`flex items-start justify-between gap-3 flex-wrap`},nt={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},rt={class:`text-xs text-surface-400 mt-1`},it={key:0,class:`rounded-2xl border border-amber-200 bg-amber-50 dark:border-amber-400/20 dark:bg-amber-950/20 p-4`},at={key:1,class:`ios-card p-4`},ot={class:`space-y-1 text-sm`},st={key:0,class:`text-surface-400`},ct={class:`ios-card p-4 flex items-start justify-between gap-4 flex-wrap`},lt={class:`flex flex-wrap gap-2`},ut=[`disabled`,`onClick`],dt={class:`flex flex-wrap gap-4`},ft={key:2,class:`rounded-2xl border border-amber-200 bg-amber-50 dark:border-amber-400/20 dark:bg-amber-950/20 p-4`},pt={class:`mt-3 flex flex-wrap gap-2`},mt={key:3,class:`rounded-2xl border border-dashed border-surface-300 dark:border-surface-700 p-5 text-sm text-surface-500`},ht={key:4,class:`ios-card p-4`},gt={class:`flex items-start justify-between gap-3 flex-wrap mb-3`},_t={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},vt={class:`flex items-center gap-2 flex-wrap`},yt={key:0,class:`overflow-auto`},bt={class:`min-w-full border-collapse text-xs striped-table`},xt={class:`bg-surface-50 dark:bg-surface-900/60`},St={class:`font-semibold text-surface-800 dark:text-surface-100 text-[10px]`},Ct={class:`mt-1 text-surface-600 dark:text-surface-300 whitespace-normal break-words text-[11px]`},wt={class:`border border-surface-200 dark:border-surface-700 px-3 py-2 align-top text-surface-700 dark:text-surface-200`},Tt={class:`font-semibold`},Et={class:`mt-1 text-[11px] uppercase tracking-[0.14em] text-surface-400`},Dt=[`onUpdate:modelValue`,`disabled`,`onBlur`],Ot=[`disabled`,`onClick`],kt={key:1,class:`rounded-2xl border border-dashed border-surface-300 dark:border-surface-700 p-5 text-sm text-surface-500`},At={class:`flex w-full items-center justify-between gap-3 flex-wrap`},jt={class:`text-xs text-surface-400`},Mt={class:`flex items-center gap-2 flex-wrap`},Nt=1,Pt=9,Ft=`swa:paper-size`,C={__name:`SwaWorkspace`,props:{moduleType:{type:String,required:!0},subject:{type:Object,default:null},tasks:{type:Array,default:()=>[]},reports:{type:Array,default:()=>[]},calendarEvents:{type:Array,default:()=>[]},officeHeads:{type:Array,default:()=>[]},canManage:{type:Boolean,default:!1},isSavingTasks:{type:Boolean,default:!1},isSavingReport:{type:Boolean,default:!1},isDeletingReport:{type:Boolean,default:!1},tasksAction:{type:Object,default:()=>({state:`idle`,label:`Save Tasks`,loading:!1,disabled:!1,morphClass:``})},saveAction:{type:Object,default:()=>({state:`idle`,label:`Save SWA`,loading:!1,disabled:!1,morphClass:``})},updateAction:{type:Object,default:()=>({state:`idle`,label:`Update SWA`,loading:!1,disabled:!1,morphClass:``})}},emits:[`save-tasks`,`save-report`,`update-report`,`delete-report`],setup(e,{emit:x}){let C=e,w=x,T=oe(),It=se(),{buildHtmlDoc:Lt}=pe(),Rt=[{label:`Mon`,value:`monday`},{label:`Tue`,value:`tuesday`},{label:`Wed`,value:`wednesday`},{label:`Thu`,value:`thursday`},{label:`Fri`,value:`friday`},{label:`Sat`,value:`saturday`},{label:`Sun`,value:`sunday`}],zt=[{label:`Countable`,value:`countable`},{label:`Check / Blank (-)`,value:`check_blank`}],E=_(!1),D=_(!1),O=_(null),k=_(null),A=_(null),j=_(null),Bt=_([]);function Vt(e){let t=[{label:`Preview`,iconName:`Eye`,disabled:O.value===e.id||k.value===e.id||A.value===e.id,command:()=>An(e)}];C.canManage&&t.push({label:`Edit`,iconName:`Pencil`,disabled:C.isSavingReport||C.isDeletingReport||O.value===e.id||A.value===e.id||k.value===e.id,command:()=>On(e)},{label:`Delete`,iconName:`Trash2`,class:`text-red-500`,disabled:C.isSavingReport||C.isDeletingReport||k.value===e.id||O.value===e.id||A.value===e.id,command:()=>kn(e)}),Bt.value=t}function Ht(e,t){if(Vt(t),typeof j.value?.show==`function`){j.value.show(e);return}j.value?.toggle(e)}let M=_(!1),N=_(Vn()),P=_([]),F=_([]),I=_(null),L=_([]),Ut=_([]),Wt=g(()=>C.moduleType===`employee`?`employee_swa`:`personal_swa`),R=g(()=>le($t.value,Ut.value,C.subject?.office_of_assignment||C.subject?.office||null,Wt.value));async function Gt(){try{Ut.value=await de()}catch{Ut.value=[]}}let Kt=_(!1),qt=[{label:`A4 — 210 × 297 mm`,value:`a4`},{label:`Long — 8.5 × 13 in`,value:`long`}],z=_(Jt());function Jt(){if(typeof window>`u`)return`a4`;let e=window.localStorage.getItem(Ft);return qt.some(t=>t.value===e)?e:`a4`}c(z,e=>{typeof window<`u`&&window.localStorage.setItem(Ft,e)});function Yt(e){qt.some(t=>t.value===e)&&B.bodyHtml&&(z.value=e,B.size=e,B.html=Lt(B.bodyHtml,B.title,e))}let B=r({show:!1,html:``,bodyHtml:``,title:``,size:z.value}),V=r({work_days:[`monday`,`tuesday`,`wednesday`,`thursday`],period_start_date:null,period_end_date:null});g(()=>C.moduleType===`personal`?`Personal`:`Employee`);let H=g(()=>Z.value.filter(e=>e.task_name).length),U=g(()=>H.value===5),Xt=g(()=>N.value.every(e=>!nr(e))),W=g(()=>C.canManage&&M.value&&!C.isSavingTasks&&!C.isSavingReport),Zt=g(()=>!!C.subject&&C.canManage&&U.value),Qt=g(()=>P.value.length>0),G=g(()=>Qt.value&&F.value.length>0),K=g(()=>I.value!==null),$t=g(()=>C.officeHeads??[]),q=g(()=>R.value?.head??null),en=g(()=>K.value&&L.value.length?L.value:Z.value),tn=g(()=>en.value.filter(e=>e.task_name).length===5),nn=g(()=>!!q.value&&V.work_days.length>0&&V.period_start_date&&V.period_end_date&&!(0,S.default)(V.period_end_date).isBefore((0,S.default)(V.period_start_date),`day`)),J=g(()=>C.canManage&&tn.value&&nn.value),Y=g(()=>J.value&&(K.value||Xt.value)),rn=g(()=>!C.canManage||C.isSavingTasks||C.isSavingReport?!1:G.value||K.value?J.value:Y.value),an=g(()=>C.canManage&&M.value?`Edit mode`:`Read only`),on=g(()=>K.value?`Update Generated SWA`:`Generate SWA`),sn=g(()=>G.value?K.value?`Update SWA`:`Save SWA`:K.value?`Edit Daily Values`:`Prepare Daily Values`),X=g(()=>G.value?K.value?C.updateAction:C.saveAction:null),cn=g(()=>G.value?K.value?`Save`:`Check`:K.value?`Pencil`:`Table`),ln=g(()=>$t.value.length?q.value?!K.value&&!Xt.value?`Each countable task needs a valid min and max range before the daily values can be prepared.`:G.value?K.value?`The saved daily values are editable below. Rebuild them only when you want a fresh randomized table.`:`The generated daily values are editable below. Save when everything looks correct.`:K.value?`Open the daily values table first. Existing values stay in place unless you rebuild them.`:`Prepare the daily values table first, then review and save the SWA.`:`No signatory is available for this report.`:`Add at least one Part A office head signatory before generating SWA.`),un=g(()=>Zn(V.period_start_date,V.period_end_date)),dn=g(()=>new Set(un.value.map(e=>e.event_date))),fn=g(()=>$(C.subject?.office)),pn=g(()=>$(C.subject?.display_name)||`______________________________`),mn=g(()=>$(C.subject?.designation||C.subject?.secondary_label)||`______________________________`),hn=g(()=>$(q.value?.name||T.props.auth?.user?.name)||`______________________________`),gn=g(()=>q.value?cr(R.value?.titles??[]):[$(T.props.auth?.user?.designation||T.props.auth?.user?.office_designation)||`PROGRAM MANAGER`]),_n=g(()=>$(q.value?.office||T.props.auth?.user?.office)),vn=g(()=>R.value?.underline??!0),yn=g(()=>R.value?.showDesignation??!0),bn=g(()=>R.value?.showOffice??!0),xn=g(()=>R.value?.infoOrder??`designation_first`);g(()=>Gn(gn.value,_n.value,yn.value,bn.value,xn.value)),g(()=>sr(V.period_start_date,V.period_end_date));let Sn=g(()=>ue(R.value)),Cn=g(()=>F.value.map(e=>({work_date:e,task_values:P.value.map(t=>({sort_order:t.sort_order,task_type:t.task_type,cell:Bn(t,e)}))}))),Z=g(()=>N.value.map(e=>({sort_order:e.sort_order,task_name:String(e.task_name??``).trim(),task_type:e.task_type,auto_min:Number.isFinite(e.auto_min)?e.auto_min:Nt,auto_max:Number.isFinite(e.auto_max)?e.auto_max:Pt}))),wn=g(()=>C.subject?[C.subject.employee_no,C.subject.office,C.subject.designation||C.subject.secondary_label].filter(Boolean).join(` · `)||`SWA subject ready.`:`Select a subject to encode tasks and generate SWA.`),Tn=g(()=>C.subject?C.canManage?U.value?`Open task encoding or generate SWA from the actions on the right.`:`Complete the five-task encoding to enable SWA generation.`:`Review task encoding from the dialog and monitor the generated SWA records here.`:`Select a subject to open task encoding and SWA generation.`);n(Gt),c(()=>C.tasks,e=>{let t=Xn();N.value=Vn(t),(e??[]).forEach(e=>{let n=Math.max(0,Math.min(4,Number(e.sort_order??1)-1));N.value[n]={...Yn(n+1,t[n+1]),task_name:e.task_name??``,task_type:e.task_type??`countable`}})},{immediate:!0,deep:!0}),c(N,()=>{$n()},{deep:!0}),c([N,()=>V.work_days.slice(),()=>V.period_start_date,()=>V.period_end_date],()=>{Kt.value||!Qt.value||!J.value||In()},{deep:!0});function En(){C.subject&&(M.value=C.canManage&&!U.value,E.value=!0)}function Dn(){Zt.value&&(Gt(),Un(),Hn(),D.value=!0)}async function On(e){if(!(!C.canManage||C.isSavingReport||C.isDeletingReport)){k.value=e.id;try{let{data:n}=await t.get(tr(e.id)),r=n.data,i=qn(r.draft_rows??[]);Kt.value=!0,I.value=e.id,L.value=i.map(e=>({sort_order:e.sort_order,task_name:e.task_name,task_type:e.task_type})),V.work_days=[...r.work_days??[]],V.period_start_date=Jn(r.period_start_date),V.period_end_date=Jn(r.period_end_date),P.value=i,F.value=i[0]?.daily_values?.map(e=>e.work_date)??[],D.value=!0}catch(e){Un(),Hn(),It.add({severity:`error`,summary:`Error`,detail:e.response?.data?.message??`Could not load the saved SWA for editing.`,life:4e3})}finally{Kt.value=!1,k.value=null}}}function kn(e){!C.canManage||C.isSavingReport||C.isDeletingReport||window.confirm(`Delete the SWA record for ${ur(e)}?`)&&(A.value=e.id,w(`delete-report`,{report_id:e.id},{onSuccess:()=>{I.value===e.id&&Wn(),A.value=null},onError:()=>{A.value=null}}))}async function An(e){O.value=e.id;try{let{data:n}=await t.get(tr(e.id)),r=n.data,i=r.draft_rows??[],a=Zn(r.period_start_date,r.period_end_date),o=me(he,{draftRows:i,documentRows:Qn(r.period_start_date,r.period_end_date,r.work_days??[],i,a),preparedByOffice:fn.value,preparedByName:pn.value,preparedByTitle:mn.value,reviewerName:$(r.signatory_name)||hn.value,reviewerTitles:r.office_head_signatory_id?cr(r.signatory_titles):gn.value,reviewerOffice:$(r.signatory_office)||_n.value,reviewerNameUnderline:r.signatory_name_underline!==!1,reviewerShowDesignation:r.signatory_show_designation!==!1,reviewerShowOffice:r.signatory_show_office!==!1,reviewerInfoOrder:r.signatory_info_order===`office_first`?`office_first`:`designation_first`,documentPeriodLabel:sr(r.period_start_date,r.period_end_date),editable:!1,canManage:!1,isSavingReport:!0}),s=`SWA-${String(C.subject?.display_name??`SWA_${e.id}`).replace(/\s+/g,`_`)}-${(0,S.default)(r.period_start_date).format(`YYYYMMDD`)}`,c=`<style>@page { margin: 8mm 8mm; } @media screen { body { padding: 8mm 8mm; font-family: Arial, Helvetica, sans-serif; } } @media print { body { padding: 0; font-family: Arial, Helvetica, sans-serif; } } ${ge}</style>${o}`;B.title=s,B.bodyHtml=c,B.size=z.value,B.html=Lt(c,s,z.value),B.show=!0}catch(e){It.add({severity:`error`,summary:`Error`,detail:e.response?.data?.message??`Could not open the saved SWA preview.`,life:4e3})}finally{O.value=null}}function jn(){if(rn.value){if(!G.value){if(K.value){In();return}Fn();return}Nn()}}function Mn(){w(`save-tasks`,Z.value)}function Nn(){let e={tasks:Z.value,period_start_date:ir(V.period_start_date),period_end_date:ir(V.period_end_date),work_days:[...V.work_days],draft_rows:P.value.map(e=>({sort_order:e.sort_order,daily_values:e.daily_values.map(t=>({work_date:t.work_date,numeric_value:e.task_type===`countable`?Number(t.numeric_value??0):null,mark_value:e.task_type===`check_blank`?t.mark_value:null}))}))};if(K.value){w(`update-report`,{report_id:I.value,...e,tasks:void 0},{onSuccess:()=>{Wn()}});return}w(`save-report`,e,{onSuccess:()=>{Wn()}})}function Pn(e){if(!(!C.canManage||C.isSavingTasks||C.isSavingReport)){if(V.work_days.includes(e)){V.work_days=V.work_days.filter(t=>t!==e);return}V.work_days=Rt.map(e=>e.value).filter(t=>t===e||V.work_days.includes(t))}}function Fn(){if(!Y.value)return;let e=Rn(),t=en.value;F.value=e,P.value=t.map(t=>({sort_order:t.sort_order,task_name:String(t.task_name??``).trim(),task_type:t.task_type,daily_values:e.map(e=>({work_date:e,numeric_value:t.task_type===`countable`?fr(t):null,mark_value:t.task_type===`check_blank`?mr():null}))}))}function In(){if(!J.value)return;let e=Rn(),t=en.value,n=new Map(P.value.map(e=>[e.sort_order,e]));F.value=e,P.value=t.map(t=>{let r=n.get(t.sort_order),i=r?.task_type===t.task_type,a=new Map((i?r?.daily_values:[]).map(e=>[e.work_date,e]));return{sort_order:t.sort_order,task_name:String(t.task_name??``).trim(),task_type:t.task_type,daily_values:e.map(e=>{let n=a.get(e);return{work_date:e,numeric_value:t.task_type===`countable`?Number(n?.numeric_value??0):null,mark_value:t.task_type===`check_blank`?n?.mark_value===`check`?`check`:`dash`:null}})}})}function Ln(){Y.value&&Fn()}function Rn(){let e=(0,S.default)(V.period_start_date),t=(0,S.default)(V.period_end_date),n=new Set(V.work_days),r=[],i=e.startOf(`day`);for(;!i.isAfter(t,`day`);){let e=i.format(`YYYY-MM-DD`);n.has(i.format(`dddd`).toLowerCase())&&!dn.value.has(e)&&r.push(e),i=i.add(1,`day`)}return r}function zn(e){!C.canManage||C.isSavingReport||(e.mark_value=e.mark_value===`check`?`dash`:`check`)}function Bn(e,t){return e.daily_values.find(e=>e.work_date===t)??{work_date:t,numeric_value:e.task_type===`countable`?0:null,mark_value:e.task_type===`check_blank`?`dash`:null}}function Vn(e={}){return Array.from({length:5},(t,n)=>Yn(n+1,e[n+1]))}function Hn(){P.value=[],F.value=[]}function Un(){I.value=null,L.value=[]}function Wn(){D.value=!1,Un(),Hn()}function Gn(e,t,n=!0,r=!0,i=`designation_first`){let a=n?cr(e):[],o=r&&$(t)?[$(t)]:[];return Kn(i===`office_first`?[...o,...a]:[...a,...o])}function Kn(e){let t=new Set;return(e??[]).map(e=>String(e??``).trim()).filter(e=>{if(!e)return!1;let n=e.toLowerCase();return t.has(n)?!1:(t.add(n),!0)})}function qn(e){return(e??[]).map(e=>({sort_order:e.sort_order,task_name:e.task_name,task_type:e.task_type,daily_values:(e.daily_values??[]).map(e=>({work_date:e.work_date,numeric_value:e.numeric_value,mark_value:e.mark_value}))}))}function Jn(e){if(!e)return null;let t=(0,S.default)(e);return t.isValid()?t.toDate():null}function Yn(e,t={}){return{sort_order:e,task_name:``,task_type:`countable`,auto_min:Q(t.min,Nt),auto_max:Q(t.max,Pt)}}function Q(e,t){let n=Number(e);return Number.isFinite(n)?Math.max(0,Math.trunc(n)):t}function Xn(){let e=er();if(!e||typeof window>`u`)return{};try{return JSON.parse(window.localStorage.getItem(e)??`{}`)}catch{return{}}}function Zn(e,t){if(!e||!t)return[];let n=(0,S.default)(e).startOf(`day`),r=(0,S.default)(t).endOf(`day`);return(C.calendarEvents??[]).filter(e=>{let t=(0,S.default)(e.event_date);return t.isValid()&&!t.isBefore(n,`day`)&&!t.isAfter(r,`day`)}).sort((e,t)=>e.event_date.localeCompare(t.event_date))}function Qn(e,t,n,r,i=[]){if(!e||!t||!r.length)return[];let a=new Set((n??[]).map(e=>String(e).toLowerCase())),o=new Map(i.map(e=>[e.event_date,e])),s=[],c=(0,S.default)(e).startOf(`day`),ee=(0,S.default)(t).startOf(`day`);for(;!c.isAfter(ee,`day`);){let e=c.format(`YYYY-MM-DD`),t=c.format(`dddd`).toLowerCase(),n=o.get(e);n?s.push({key:`special-${e}`,kind:n.event_type===`work_suspension`?`work_suspension`:`special`,day_number:c.date(),label:n.event_type===`work_suspension`?`WORK SUSPENSION`:`HOLIDAY`}):a.has(t)?s.push({key:`work-${e}`,kind:`work`,day_number:c.date(),task_values:r.map(t=>({sort_order:t.sort_order,task_type:t.task_type,cell:t.daily_values.find(t=>t.work_date===e)??{work_date:e,numeric_value:0,mark_value:`dash`}}))}):s.push({key:`special-${e}`,kind:`offday`,day_number:c.date(),label:c.format(`dddd`).toUpperCase()}),c=c.add(1,`day`)}return s}function $n(){let e=er();if(!e||typeof window>`u`)return;let t=N.value.reduce((e,t)=>(e[t.sort_order]={min:t.auto_min,max:t.auto_max},e),{});window.localStorage.setItem(e,JSON.stringify(t))}function er(){if(!C.subject)return null;let e=C.subject.id??C.subject.employee_id??C.subject.employee_no??C.subject.display_name??`subject`;return`swa:countable-range:${C.moduleType}:${e}`}function tr(e){return C.moduleType===`personal`?`/api/swa/personal/reports/${e}`:`/api/swa/employees/${C.subject?.id}/reports/${e}`}function nr(e){return e.task_type===`countable`?!Number.isFinite(e.auto_min)||!Number.isFinite(e.auto_max)||e.auto_min<0||e.auto_max<0||e.auto_max<e.auto_min:!1}function rr(e){let t=Q(e.auto_min,Nt),n=Q(e.auto_max,Pt);return{min:t,max:Math.max(t,n)}}function ir(e){return e?(0,S.default)(e).format(`YYYY-MM-DD`):``}function ar(e){return(0,S.default)(e).format(`MMM D`)}function or(e){return(0,S.default)(e).format(`ddd`).toUpperCase()}function sr(e,t){if(!e||!t)return`—`;let n=(0,S.default)(e),r=(0,S.default)(t);return!n.isValid()||!r.isValid()?`—`:n.year()===r.year()?n.month()===r.month()?`${n.format(`MMMM`).toUpperCase()} ${n.date()}-${r.date()}, ${r.format(`YYYY`)}`:`${n.format(`MMMM`).toUpperCase()} ${n.date()}-${r.format(`MMMM`).toUpperCase()} ${r.date()}, ${r.format(`YYYY`)}`:`${n.format(`MMMM`).toUpperCase()} ${n.date()}, ${n.format(`YYYY`)} - ${r.format(`MMMM`).toUpperCase()} ${r.date()}, ${r.format(`YYYY`)}`}function $(e){let t=String(e??``).trim();return t?t.toUpperCase():``}function cr(e){return(Array.isArray(e)?e:[]).map(e=>$(e)).filter(Boolean)}function lr(e){return Rt.find(t=>t.value===e)?.label??e}function ur(e){return`${(0,S.default)(e.period_start_date).format(`MMM D, YYYY`)} - ${(0,S.default)(e.period_end_date).format(`MMM D, YYYY`)}`}function dr(e){return e?(0,S.default)(e).format(`MMM D, YYYY h:mm A`):`Saved`}function fr(e){let{min:t,max:n}=rr(e);return Math.floor(Math.random()*(n-t+1))+t}function pr(e){let t=Number(e);return!Number.isFinite(t)||t<0?0:t}function mr(){return Math.random()>=.35?`check`:`dash`}return(t,n)=>{let r=a(`Tag`),c=a(`AppIcon`),g=a(`Button`),_=a(`ToggleSwitch`),oe=a(`InputText`),se=a(`Select`),x=a(`InputNumber`),le=a(`Dialog`),ue=a(`DatePicker`),de=a(`FloatLabel`),pe=o(`tooltip`),me=o(`keyfilter`);return m(),b(`div`,_e,[y(`div`,ve,[y(`div`,ye,[y(`div`,null,[y(`p`,be,f(e.subject?.display_name||`No subject selected`),1),y(`p`,xe,f(wn.value),1),y(`div`,Se,[y(`p`,Ce,f(Tn.value),1),d(r,{value:`${H.value}/5 tasks`,severity:H.value===5?`success`:`warning`},null,8,[`value`,`severity`])])]),y(`div`,we,[d(g,{label:`Task Encoding`,severity:`success`,outlined:``,class:`rounded`,size:`small`,disabled:!e.subject,onClick:En},{icon:i(()=>[d(c,{name:`ListChecks`})]),_:1},8,[`disabled`]),d(g,{label:`Generate SWA`,severity:`info`,outlined:``,class:`rounded`,size:`small`,disabled:!Zt.value,onClick:Dn},{icon:i(()=>[d(c,{name:`FilePen`})]),_:1},8,[`disabled`])])])]),y(`div`,Te,[n[9]||=y(`p`,{class:`ios-section-label`},`Generated SWA Records`,-1),y(`div`,Ee,[n[8]||=y(`p`,{class:`text-xs text-surface-400 mb-3`},` Task encoding and SWA generation open in dialogs so this workspace stays focused on saved records. `,-1),e.reports.length?(m(),b(`div`,De,[(m(!0),b(v,null,p(e.reports,e=>(m(),b(`div`,{key:e.id,class:`rounded-2xl border border-surface-200 dark:border-surface-800 px-4 py-3 flex items-start justify-between gap-3 flex-wrap`},[y(`div`,Oe,[y(`p`,ke,f(ur(e)),1),y(`p`,Ae,[ne(f((e.work_days||[]).map(lr).join(`, `))+` `,1),e.generated_by_name?(m(),b(`span`,je,`· Generated by `+f(e.generated_by_name),1)):h(``,!0)])]),y(`div`,Me,[d(r,{value:`${e.task_count} tasks`,severity:`secondary`},null,8,[`value`]),d(r,{value:dr(e.created_at),severity:`info`},null,8,[`value`])]),y(`div`,Ne,[d(g,{label:`Actions`,severity:`secondary`,text:``,rounded:``,size:`small`,onClick:t=>Ht(t,e)},{icon:i(()=>[d(c,{name:`Settings2`})]),_:1},8,[`onClick`])])]))),128))])):(m(),b(`div`,Pe,[d(c,{name:`CalendarClock`,size:36,class:`block mb-3`}),n[7]||=y(`p`,{class:`text-sm`},`No SWA records generated yet.`,-1)]))])]),d(ee(ce),{ref_key:`rowMenuRef`,ref:j,model:Bt.value},{item:i(({item:e,label:t,props:n})=>[y(`a`,ie(te(n.action)),[e.iconName?(m(),l(c,{key:0,name:e.iconName,size:16,class:`mr-2 shrink-0`},null,8,[`name`])):h(``,!0),y(`span`,ie(te(n.label)),f(t),17)],16)]),_:1},8,[`model`]),d(le,{visible:E.value,"onUpdate:visible":n[2]||=e=>E.value=e,modal:``,header:`Task Encoding`,draggable:!1,style:{width:`min(920px, 96vw)`}},{footer:i(()=>[y(`div`,Xe,[y(`p`,Ze,f(H.value)+`/5 tasks ready`,1),y(`div`,Qe,[d(g,{label:`Close`,severity:`secondary`,text:``,onClick:n[1]||=e=>E.value=!1}),e.canManage?(m(),l(g,{key:0,label:e.tasksAction.label,class:u([`rounded`,e.tasksAction.morphClass]),size:`small`,loading:e.tasksAction.loading,disabled:!M.value||!U.value||e.isSavingReport||e.tasksAction.disabled,onClick:Mn},{icon:i(()=>[e.tasksAction.state===`success`?(m(),l(c,{key:0,name:`Check`})):(m(),l(c,{key:1,name:`Save`}))]),_:1},8,[`label`,`loading`,`disabled`,`class`])):h(``,!0)])])]),default:i(()=>[y(`div`,Fe,[y(`div`,Ie,[y(`p`,Le,f(e.subject?.display_name),1),y(`p`,Re,f(wn.value),1)]),y(`div`,ze,[n[10]||=y(`div`,null,[y(`p`,{class:`text-sm font-medium text-surface-800 dark:text-surface-100`},`Five active tasks`),y(`p`,{class:`text-xs text-surface-400 mt-1`},` Exactly 5 tasks are required for each subject. Task type can be countable or check/blank (-). Min and max values for countable auto-generation are stored on this device only. `)],-1),y(`div`,Be,[y(`span`,Ve,f(an.value),1),d(_,{modelValue:M.value,"onUpdate:modelValue":n[0]||=e=>M.value=e,disabled:!e.canManage||e.isSavingTasks||e.isSavingReport},null,8,[`modelValue`,`disabled`])])]),e.canManage?M.value?h(``,!0):(m(),b(`div`,Ue,` Switch to edit mode to update task names and task types. `)):(m(),b(`div`,He,` You have read-only access to task encoding for this subject. `)),y(`div`,We,[(m(!0),b(v,null,p(N.value,e=>(m(),b(`div`,{key:e.sort_order,class:`grid gap-3 md:grid-cols-[auto_minmax(0,1fr)_220px] items-start`},[d(r,{value:`Task ${e.sort_order}`,severity:`secondary`},null,8,[`value`]),y(`div`,Ge,[d(oe,{modelValue:e.task_name,"onUpdate:modelValue":t=>e.task_name=t,class:`w-full`,placeholder:`Enter task description`,disabled:!W.value},null,8,[`modelValue`,`onUpdate:modelValue`,`disabled`])]),y(`div`,Ke,[d(se,{modelValue:e.task_type,"onUpdate:modelValue":t=>e.task_type=t,options:zt,optionLabel:`label`,optionValue:`value`,class:`w-full`,disabled:!W.value},null,8,[`modelValue`,`onUpdate:modelValue`,`disabled`])]),e.task_type===`countable`?(m(),b(`div`,qe,[y(`div`,Je,[n[11]||=y(`label`,{class:`ios-label`},`Auto Min Value`,-1),d(x,{modelValue:e.auto_min,"onUpdate:modelValue":t=>e.auto_min=t,class:`xs:w-full w-1/8`,inputClass:`w-full text-right`,placeholder:`Minimum`,useGrouping:!1,min:0,minFractionDigits:0,maxFractionDigits:0,disabled:!W.value},null,8,[`modelValue`,`onUpdate:modelValue`,`disabled`])]),y(`div`,Ye,[n[12]||=y(`label`,{class:`ios-label`},`Auto Max Value`,-1),d(x,{modelValue:e.auto_max,"onUpdate:modelValue":t=>e.auto_max=t,class:`xs:w-full w-1/8`,inputClass:`w-full text-right`,placeholder:`Maximum`,useGrouping:!1,min:0,minFractionDigits:0,maxFractionDigits:0,disabled:!W.value},null,8,[`modelValue`,`onUpdate:modelValue`,`disabled`])]),y(`p`,{class:u([`md:col-span-2 text-xs`,nr(e)?`text-rose-500`:`text-surface-400`])},f(nr(e)?`Enter a valid range where max is greater than or equal to min.`:`These bounds are used only when the draft preview auto-generates countable values.`),3)])):h(``,!0)]))),128))])])]),_:1},8,[`visible`]),d(le,{visible:D.value,"onUpdate:visible":n[5]||=e=>D.value=e,modal:``,header:on.value,draggable:!1,style:{width:`min(auto,96vw)`}},{footer:i(()=>[y(`div`,At,[y(`p`,jt,f(ln.value),1),y(`div`,Mt,[d(g,{label:`Close`,severity:`secondary`,text:``,onClick:Wn}),d(g,{label:X.value?X.value.label:sn.value,class:u([`rounded`,X.value?X.value.morphClass:``]),size:`small`,loading:X.value?X.value.loading:!1,disabled:!rn.value||(X.value?X.value.disabled:!1),onClick:jn},{icon:i(()=>[X.value&&X.value.state===`success`?(m(),l(c,{key:0,name:`Check`})):(m(),l(c,{key:1,name:cn.value},null,8,[`name`]))]),_:1},8,[`label`,`loading`,`disabled`,`class`])])])]),default:i(()=>[y(`div`,$e,[y(`div`,et,[y(`div`,tt,[y(`div`,null,[y(`p`,nt,f(e.subject?.display_name),1),y(`p`,rt,f(wn.value),1)]),d(r,{value:`${H.value}/5 tasks ready`,severity:H.value===5?`success`:`warning`},null,8,[`value`,`severity`])])]),$t.value.length?(m(),b(`div`,at,[y(`div`,ot,[y(`p`,{class:`font-medium text-surface-800 dark:text-surface-100`,style:re(vn.value?`display:inline-block;padding-bottom:2px;border-bottom:1px solid currentColor;`:``)},f(q.value?.name||`No signatory selected`),5),q.value?(m(),b(v,{key:0},[(m(!0),b(v,null,p(Sn.value,e=>(m(),b(`p`,{key:e,class:`text-surface-500`},f(e),1))),128)),Sn.value.length?h(``,!0):(m(),b(`p`,st,` Only the signatory name will appear under Verified and Approved. `))],64)):h(``,!0),n[14]||=y(`p`,{class:`text-xs text-surface-400 mt-2`},` Signatory from the Offices module: the office head, else its main office head, else the first office head. `,-1)])])):(m(),b(`div`,it,[...n[13]||=[y(`p`,{class:`text-sm font-medium text-amber-900 dark:text-amber-100`},`No signatory configured`,-1),y(`p`,{class:`text-sm text-amber-800/80 dark:text-amber-100/80 mt-1`},` Add at least one Part A office head in Signatories before generating SWA. `,-1)]])),y(`div`,ct,[n[17]||=y(`p`,{class:`text-xs uppercase tracking-[0.2em] text-surface-400 mb-2`},`Work Schedule`,-1),y(`div`,lt,[(m(),b(v,null,p(Rt,t=>y(`button`,{key:t.value,type:`button`,class:u([`rounded-2xl px-3 py-2 text-sm border transition`,V.work_days.includes(t.value)?`border-sky-500 bg-sky-500 text-white`:`border-surface-200 bg-white text-surface-600 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-300`]),disabled:!e.canManage||e.isSavingReport||e.isSavingTasks,onClick:e=>Pn(t.value)},f(t.label),11,ut)),64))]),y(`div`,dt,[d(de,{variant:`on`},{default:i(()=>[n[15]||=y(`label`,{class:`ios-label`},`Start Date`,-1),d(ue,{modelValue:V.period_start_date,"onUpdate:modelValue":n[3]||=e=>V.period_start_date=e,class:`w-full`,showIcon:``,fluid:``,dateFormat:`MM d, yy`,disabled:!e.canManage||e.isSavingReport||e.isSavingTasks},null,8,[`modelValue`,`disabled`])]),_:1}),d(de,{variant:`on`},{default:i(()=>[n[16]||=y(`label`,{class:`ios-label`},`End Date`,-1),d(ue,{modelValue:V.period_end_date,"onUpdate:modelValue":n[4]||=e=>V.period_end_date=e,class:`w-full`,showIcon:``,fluid:``,dateFormat:`MM d, yy`,disabled:!e.canManage||e.isSavingReport||e.isSavingTasks},null,8,[`modelValue`,`disabled`])]),_:1})])]),un.value.length?(m(),b(`div`,ft,[n[18]||=y(`p`,{class:`text-sm font-medium text-amber-900 dark:text-amber-100`},`Excluded Calendar Dates`,-1),n[19]||=y(`p`,{class:`text-sm text-amber-800/80 dark:text-amber-100/80 mt-1`},` These holiday or suspension dates will be skipped from the SWA draft. `,-1),y(`div`,pt,[(m(!0),b(v,null,p(un.value,e=>(m(),l(r,{key:`${e.event_date}-${e.title}`,value:`${ar(e.event_date)} · ${e.title}`,severity:`warn`},null,8,[`value`]))),128))])])):h(``,!0),P.value.length?h(``,!0):(m(),b(`div`,mt,` Select the schedule range, then use the primary action below to edit daily values. `)),P.value.length?(m(),b(`div`,ht,[y(`div`,gt,[y(`div`,null,[y(`p`,_t,f(K.value?`Edit Saved Daily Values`:`Edit Generated Daily Values`),1),n[20]||=y(`p`,{class:`text-xs text-surface-400 mt-1`},` Tasks are columns and dates are rows. Use the Preview action on saved records when you need the printable SWA layout. `,-1)]),y(`div`,vt,[e.canManage?s((m(),l(g,{key:0,label:`Rebuild Daily Values`,severity:`info`,size:`small`,disabled:!Y.value||e.isSavingReport||e.isSavingTasks,onClick:Ln},{icon:i(()=>[d(c,{name:`RefreshCw`})]),_:1},8,[`disabled`])),[[pe,`Click to Randomized Daily Values`,void 0,{bottom:!0}]]):h(``,!0),d(r,{value:`${F.value.length} work day${F.value.length===1?``:`s`}`,severity:`secondary`},null,8,[`value`])])]),Cn.value.length?(m(),b(`div`,yt,[y(`table`,bt,[y(`thead`,null,[y(`tr`,xt,[n[21]||=y(`th`,{class:`min-w-[110px] border border-surface-200 dark:border-surface-700 px-3 py-2 text-left font-semibold text-surface-700 dark:text-surface-100`},` Date `,-1),(m(!0),b(v,null,p(P.value,e=>(m(),b(`th`,{key:e.sort_order,class:`min-w-[140px] border border-surface-200 dark:border-surface-700 px-3 py-4 text-left align-top`},[y(`p`,St,` Task `+f(e.sort_order),1),y(`p`,Ct,f(e.task_name),1)]))),128))])]),y(`tbody`,null,[(m(!0),b(v,null,p(Cn.value,t=>(m(),b(`tr`,{key:t.work_date},[y(`td`,wt,[y(`p`,Tt,f(ar(t.work_date)),1),y(`p`,Et,f(or(t.work_date)),1)]),(m(!0),b(v,null,p(t.task_values,n=>(m(),b(`td`,{key:`${t.work_date}-${n.sort_order}`,class:`border border-surface-200 dark:border-surface-700 px-3 py-2 align-middle items-center justify-center`},[n.task_type===`countable`?s((m(),b(`input`,{key:0,"onUpdate:modelValue":e=>n.cell.numeric_value=e,type:`text`,class:`w-1/3 justify-center rounded border border-surface-300 bg-white px-3 py-2 text-right text-sm text-surface-800 outline-none transition focus:border-sky-500 dark:border-surface-700 dark:bg-surface-950 dark:text-surface-100 cursor-pointer`,disabled:!e.canManage||e.isSavingReport,onBlur:e=>n.cell.numeric_value=pr(n.cell.numeric_value)},null,40,Dt)),[[ae,n.cell.numeric_value,void 0,{number:!0}],[me,void 0,void 0,{int:!0}]]):(m(),b(`button`,{key:1,type:`button`,class:u([`w-1/3 justify-center rounded border px-3 py-2 text-sm font-semibold transition cursor-pointer`,n.cell.mark_value===`check`?`border-emerald-500 text-emerald-600`:`border-surface-300 bg-white text-surface-500 dark:border-surface-700 dark:bg-surface-950 dark:text-surface-300`]),disabled:!e.canManage||e.isSavingReport,onClick:e=>zn(n.cell)},f(n.cell.mark_value===`check`?`✓`:`-`),11,Ot))]))),128))]))),128))])])])):(m(),b(`div`,kt,` No work dates were generated for the current schedule. Adjust the date range or selected work days, then edit or rebuild the daily values. `))])):h(``,!0)])]),_:1},8,[`visible`,`header`]),d(fe,{show:B.show,"onUpdate:show":n[6]||=e=>B.show=e,"html-doc":B.html,"paper-size":B.size,"paper-size-options":qt,"onUpdate:paperSize":Yt,title:B.title},null,8,[`show`,`html-doc`,`paper-size`,`title`])])}}};export{C as default};