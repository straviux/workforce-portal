import{r as e}from"./chunk-7ZXdHUL4.js";import{t}from"./axios-CXpDOz9f.js";import{E as n,G as r,H as i,N as a,P as o,U as s,V as c,X as l,b as ee,c as u,ft as d,g as f,h as te,ht as p,j as m,k as h,l as g,mt as ne,o as _,pt as re,q as v,r as y,s as b,u as x}from"./runtime-core.esm-bundler-7RipM9Q3.js";import{a as ie}from"./runtime-dom.esm-bundler-CHpC2xaF.js";import{a as ae}from"./dist-BO9zXGmV.js";import{n as oe}from"./usetoast-QNkLEtka.js";import{t as S}from"./dayjs.min-BWiVzJcI.js";import{t as se}from"./contextmenu-D_C6EqU6.js";import{a as ce,c as le,i as ue,n as de,o as fe,r as pe,s as me}from"./officeSignatory-DaN31KFN.js";import{n as he}from"./PdfPreviewModal-CwsKROHx.js";import{n as ge,t as _e}from"./usePdfPrint-xTwnea7w.js";import{t as ve}from"./SwaReportTemplate-Dh2mgBur.js";var C=e(S()),ye=`.swa-sheet {
    /* 82% of the A4 width, fixed in physical units so the in-app preview
     * and the browser print preview use identical dimensions. */
    --swa-doc-width: 172.2mm;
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
    width: var(--swa-doc-width);
    max-width: 100%;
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
    height: 21px;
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
    width: 20pt;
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
    left: 60px;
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
    font-size: 6pt;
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
    width: var(--swa-doc-width);
    max-width: 100%;
    margin: 0 auto !important;
    text-indent: 36px;
    margin-top: 8px !important;
    padding: 0;
    font-size: 9pt;
    line-height: 1.25;
    text-align: justify;
}

.swa-signatures {
    width: var(--swa-doc-width);
    max-width: 100%;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 56px;
    margin-top: 16px;
}

.swa-signature-label {
    font-size: 12px;
    margin-bottom: 24px !important;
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
    width: var(--swa-doc-width);
    max-width: 100%;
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
`,be={class:`space-y-4`},xe={class:`ios-section pb-4`},Se={class:`ios-card p-4 flex items-start justify-between gap-4 flex-wrap`},Ce={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},we={class:`text-sm text-surface-500 mt-1`},Te={class:`flex justify-between items-center gap-4 mt-2`},Ee={class:`text-xs text-surface-400 mt-2`},De={class:`flex flex-wrap items-center justify-end gap-2`},Oe={class:`ios-section pb-4`},ke={class:`ios-card p-4`},Ae={key:0,class:`space-y-3`},je={class:`flex-1 min-w-0`},Me={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},Ne={class:`text-xs text-surface-400 mt-1`},Pe={key:0},Fe={class:`flex items-center gap-2 flex-wrap flex-shrink-0`},Ie={class:`flex-1 flex justify-end`},Le={key:1,class:`text-center py-8 text-surface-400`},Re={class:`space-y-4`},ze={class:`rounded-2xl border border-surface-200 dark:border-surface-800 px-4 py-3`},Be={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},Ve={class:`text-xs text-surface-400 mt-1`},He={class:`flex items-center justify-between gap-3 flex-wrap`},Ue={class:`flex items-center gap-3`},We={class:`text-sm text-surface-500`},Ge={key:0,class:`rounded-2xl border border-surface-200 dark:border-surface-800 bg-surface-50 dark:bg-surface-900/80 p-4 text-sm text-surface-500`},Ke={key:1,class:`rounded-2xl border border-sky-200 bg-sky-50 dark:border-sky-400/20 dark:bg-sky-950/20 p-4 text-sm text-sky-900 dark:text-sky-100`},qe={class:`space-y-3`},Je={class:`ios-form-group`},Ye={class:`ios-form-group`},Xe={key:0,class:`md:col-start-2 md:col-span-2 grid gap-3 md:grid-cols-2`},Ze={class:`ios-form-group`},Qe={class:`ios-form-group`},$e={class:`flex w-full items-center justify-between gap-3 flex-wrap`},et={class:`text-xs text-surface-400`},tt={class:`flex items-center gap-2`},nt={class:`space-y-4`},rt={class:`rounded-2xl border border-surface-200 dark:border-surface-800 px-4 py-3`},it={class:`flex items-start justify-between gap-3 flex-wrap`},at={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},ot={class:`text-xs text-surface-400 mt-1`},st={key:0,class:`rounded-2xl border border-amber-200 bg-amber-50 dark:border-amber-400/20 dark:bg-amber-950/20 p-4`},ct={key:1,class:`ios-card p-4`},lt={class:`ios-form-group mb-3`},ut={class:`space-y-1 text-sm`},dt={key:0,class:`text-surface-400`},ft={class:`ios-card p-4 flex items-start justify-between gap-4 flex-wrap`},pt={class:`flex flex-wrap gap-2`},mt=[`disabled`,`onClick`],ht={class:`flex flex-wrap gap-4`},gt={key:2,class:`rounded-2xl border border-amber-200 bg-amber-50 dark:border-amber-400/20 dark:bg-amber-950/20 p-4`},_t={class:`mt-3 flex flex-wrap gap-2`},vt={key:3,class:`rounded-2xl border border-dashed border-surface-300 dark:border-surface-700 p-5 text-sm text-surface-500`},yt={key:4,class:`ios-card p-4`},bt={class:`flex items-start justify-between gap-3 flex-wrap mb-3`},xt={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},St={class:`flex items-center gap-2 flex-wrap`},Ct={key:0,class:`overflow-auto`},wt={class:`min-w-full border-collapse text-xs striped-table`},Tt={class:`bg-surface-50 dark:bg-surface-900/60`},Et={class:`font-semibold text-surface-800 dark:text-surface-100 text-[10px]`},Dt={class:`mt-1 text-surface-600 dark:text-surface-300 whitespace-normal break-words text-[11px]`},Ot={class:`border border-surface-200 dark:border-surface-700 px-3 py-2 align-top text-surface-700 dark:text-surface-200`},kt={class:`font-semibold`},At={class:`mt-1 text-[11px] uppercase tracking-[0.14em] text-surface-400`},jt=[`onUpdate:modelValue`,`disabled`,`onBlur`],Mt=[`disabled`,`onClick`],Nt={key:1,class:`rounded-2xl border border-dashed border-surface-300 dark:border-surface-700 p-5 text-sm text-surface-500`},Pt={class:`flex w-full items-center justify-between gap-3 flex-wrap`},Ft={class:`text-xs text-surface-400`},It={class:`flex items-center gap-2 flex-wrap`},Lt=1,Rt=9,zt=`swa:paper-size`,w={__name:`SwaWorkspace`,props:{moduleType:{type:String,required:!0},subject:{type:Object,default:null},tasks:{type:Array,default:()=>[]},reports:{type:Array,default:()=>[]},calendarEvents:{type:Array,default:()=>[]},officeHeads:{type:Array,default:()=>[]},canManage:{type:Boolean,default:!1},isSavingTasks:{type:Boolean,default:!1},isSavingReport:{type:Boolean,default:!1},isDeletingReport:{type:Boolean,default:!1},tasksAction:{type:Object,default:()=>({state:`idle`,label:`Save Tasks`,loading:!1,disabled:!1,morphClass:``})},saveAction:{type:Object,default:()=>({state:`idle`,label:`Save SWA`,loading:!1,disabled:!1,morphClass:``})},updateAction:{type:Object,default:()=>({state:`idle`,label:`Update SWA`,loading:!1,disabled:!1,morphClass:``})}},emits:[`save-tasks`,`save-report`,`update-report`,`delete-report`],setup(e,{emit:S}){let w=e,T=S,E=ae(),Bt=oe(),{buildHtmlDoc:Vt}=ge(),Ht=[{label:`Mon`,value:`monday`},{label:`Tue`,value:`tuesday`},{label:`Wed`,value:`wednesday`},{label:`Thu`,value:`thursday`},{label:`Fri`,value:`friday`},{label:`Sat`,value:`saturday`},{label:`Sun`,value:`sunday`}],Ut=[{label:`Countable`,value:`countable`},{label:`Check / Blank (-)`,value:`check_blank`}],D=v(!1),O=v(!1),k=v(null),A=v(null),j=v(null),M=v(null),Wt=v([]);function Gt(e){let t=[{label:`Preview`,iconName:`Eye`,disabled:k.value===e.id||A.value===e.id||j.value===e.id,command:()=>Bn(e)}];w.canManage&&t.push({label:`Edit`,iconName:`Pencil`,disabled:w.isSavingReport||w.isDeletingReport||k.value===e.id||j.value===e.id||A.value===e.id,command:()=>Rn(e)},{label:`Delete`,iconName:`Trash2`,class:`text-red-500`,disabled:w.isSavingReport||w.isDeletingReport||A.value===e.id||k.value===e.id||j.value===e.id,command:()=>zn(e)}),Wt.value=t}function Kt(e,t){if(Gt(t),typeof M.value?.show==`function`){M.value.show(e);return}M.value?.toggle(e)}let N=v(!1),P=v(Zn()),F=v([]),I=v([]),L=v(null),R=v([]),qt=v([]),z=_(()=>w.moduleType===`employee`?`employee_swa`:`personal_swa`),Jt=_(()=>fe(Y.value,qt.value,w.subject?.office_of_assignment||w.subject?.office||null,z.value)),B=v(null),V=v(!1),Yt=_(()=>Jt.value?.head?.id??Y.value[0]?.id??null),Xt=_(()=>{let e=Y.value.find(e=>e.id===B.value)??null;if(!e)return null;let t=le(ce(e.titles??e.title),z.value),n=ue(e.office_scopes??e.officeScopes);return{head:e,titles:t,underline:!0,showDesignation:!0,showOffice:n===null?t.length>0:n.includes(z.value),infoOrder:`designation_first`}}),H=_(()=>Xt.value??Jt.value??null);async function Zt(){try{qt.value=await pe()}catch{qt.value=[]}}let Qt=v(!1),$t=[{label:`A4 — 210 × 297 mm`,value:`a4`},{label:`Long — 8.5 × 13 in`,value:`long`}],U=v(en());function en(){if(typeof window>`u`)return`a4`;let e=window.localStorage.getItem(zt);return $t.some(t=>t.value===e)?e:`a4`}c(U,e=>{typeof window<`u`&&window.localStorage.setItem(zt,e)});function tn(e){$t.some(t=>t.value===e)&&W.bodyHtml&&(U.value=e,W.size=e,W.html=Vt(W.bodyHtml,W.title,e))}let W=r({show:!1,html:``,bodyHtml:``,title:``,size:U.value}),G=r({work_days:[`monday`,`tuesday`,`wednesday`,`thursday`],period_start_date:null,period_end_date:null});_(()=>w.moduleType===`personal`?`Personal`:`Employee`);let K=_(()=>Nn.value.filter(e=>e.task_name).length),nn=_(()=>K.value===5),rn=_(()=>P.value.every(e=>!fr(e))),an=_(()=>w.canManage&&N.value&&!w.isSavingTasks&&!w.isSavingReport),on=_(()=>!!w.subject&&w.canManage&&nn.value),sn=_(()=>F.value.length>0),q=_(()=>sn.value&&I.value.length>0),J=_(()=>L.value!==null),Y=_(()=>w.officeHeads??[]),X=_(()=>H.value?.head??null);c(Yt,()=>{!O.value||V.value||(B.value=Yt.value??null)});let cn=_(()=>J.value&&R.value.length?R.value:Nn.value),ln=_(()=>cn.value.filter(e=>e.task_name).length===5),un=_(()=>!!X.value&&G.work_days.length>0&&G.period_start_date&&G.period_end_date&&!(0,C.default)(G.period_end_date).isBefore((0,C.default)(G.period_start_date),`day`)),dn=_(()=>w.canManage&&ln.value&&un.value),fn=_(()=>dn.value&&(J.value||rn.value)),pn=_(()=>!w.canManage||w.isSavingTasks||w.isSavingReport?!1:q.value||J.value?dn.value:fn.value),mn=_(()=>w.canManage&&N.value?`Edit mode`:`Read only`),hn=_(()=>J.value?`Update Generated SWA`:`Generate SWA`),gn=_(()=>q.value?J.value?`Update SWA`:`Save SWA`:J.value?`Edit Daily Values`:`Prepare Daily Values`),Z=_(()=>q.value?J.value?w.updateAction:w.saveAction:null),_n=_(()=>q.value?J.value?`Save`:`Check`:J.value?`Pencil`:`Table`),vn=_(()=>Y.value.length?X.value?!J.value&&!rn.value?`Each countable task needs a valid min and max range before the daily values can be prepared.`:q.value?J.value?`The saved daily values are editable below. Rebuild them only when you want a fresh randomized table.`:`The generated daily values are editable below. Save when everything looks correct.`:J.value?`Open the daily values table first. Existing values stay in place unless you rebuild them.`:`Prepare the daily values table first, then review and save the SWA.`:`No signatory is available for this report.`:`Add at least one Part A office head signatory before generating SWA.`),yn=_(()=>sr(G.period_start_date,G.period_end_date)),bn=_(()=>new Set(yn.value.map(e=>e.event_date))),xn=_(()=>$(w.subject?.office)),Sn=_(()=>$(w.subject?.display_name)||`______________________________`),Cn=_(()=>$(w.subject?.designation||w.subject?.secondary_label)||`______________________________`),wn=_(()=>$(X.value?.name||E.props.auth?.user?.name)||`______________________________`),Tn=_(()=>X.value?vr(H.value?.titles??[]):[$(E.props.auth?.user?.designation||E.props.auth?.user?.office_designation)||`PROGRAM MANAGER`]),En=_(()=>$(X.value?.office||E.props.auth?.user?.office)),Dn=_(()=>H.value?.underline??!0),On=_(()=>H.value?.showDesignation??!0),kn=_(()=>H.value?.showOffice??!0),An=_(()=>H.value?.infoOrder??`designation_first`);_(()=>tr(Tn.value,En.value,On.value,kn.value,An.value)),_(()=>_r(G.period_start_date,G.period_end_date));let jn=_(()=>de(H.value)),Mn=_(()=>I.value.map(e=>({work_date:e,task_values:F.value.map(t=>({sort_order:t.sort_order,task_type:t.task_type,cell:Xn(t,e)}))}))),Nn=_(()=>P.value.map(e=>({sort_order:e.sort_order,task_name:String(e.task_name??``).trim(),task_type:e.task_type,auto_min:Number.isFinite(e.auto_min)?e.auto_min:Lt,auto_max:Number.isFinite(e.auto_max)?e.auto_max:Rt}))),Pn=_(()=>w.subject?[w.subject.employee_no,w.subject.office,w.subject.designation||w.subject.secondary_label].filter(Boolean).join(` · `)||`SWA subject ready.`:`Select a subject to encode tasks and generate SWA.`),Fn=_(()=>w.subject?w.canManage?nn.value?`Open task encoding or generate SWA from the actions on the right.`:`Complete the five-task encoding to enable SWA generation.`:`Review task encoding from the dialog and monitor the generated SWA records here.`:`Select a subject to open task encoding and SWA generation.`);n(Zt),c(()=>w.tasks,e=>{let t=or();P.value=Zn(t),(e??[]).forEach(e=>{let n=Math.max(0,Math.min(4,Number(e.sort_order??1)-1));P.value[n]={...ar(n+1,t[n+1]),task_name:e.task_name??``,task_type:e.task_type??`countable`}})},{immediate:!0,deep:!0}),c(P,()=>{lr()},{deep:!0}),c([P,()=>G.work_days.slice(),()=>G.period_start_date,()=>G.period_end_date],()=>{Qt.value||!sn.value||!dn.value||Kn()},{deep:!0});function In(){w.subject&&(N.value=w.canManage&&!nn.value,D.value=!0)}function Ln(){on.value&&(Zt(),$n(),B.value=Yt.value??null,V.value=!1,Qn(),O.value=!0)}async function Rn(e){if(!(!w.canManage||w.isSavingReport||w.isDeletingReport)){A.value=e.id;try{let{data:n}=await t.get(dr(e.id)),r=n.data,i=rr(r.draft_rows??[]);Qt.value=!0,L.value=e.id,R.value=i.map(e=>({sort_order:e.sort_order,task_name:e.task_name,task_type:e.task_type})),G.work_days=[...r.work_days??[]],G.period_start_date=ir(r.period_start_date),G.period_end_date=ir(r.period_end_date);let a=r.office_head_signatory_id;B.value=Y.value.some(e=>e.id===a)?a:Yt.value??null,V.value=!0,F.value=i,I.value=i[0]?.daily_values?.map(e=>e.work_date)??[],O.value=!0}catch(e){$n(),Qn(),Bt.add({severity:`error`,summary:`Error`,detail:e.response?.data?.message??`Could not load the saved SWA for editing.`,life:4e3})}finally{Qt.value=!1,A.value=null}}}function zn(e){!w.canManage||w.isSavingReport||w.isDeletingReport||window.confirm(`Delete the SWA record for ${br(e)}?`)&&(j.value=e.id,T(`delete-report`,{report_id:e.id},{onSuccess:()=>{L.value===e.id&&er(),j.value=null},onError:()=>{j.value=null}}))}async function Bn(e){k.value=e.id;try{let{data:n}=await t.get(dr(e.id)),r=n.data,i=me(w.officeHeads,r.office_head_signatory_id,z.value,r.signatory_show_office!==!1),a=r.draft_rows??[],o=sr(r.period_start_date,r.period_end_date),s=_e(ve,{draftRows:a,documentRows:cr(r.period_start_date,r.period_end_date,r.work_days??[],a,o),preparedByOffice:xn.value,preparedByName:Sn.value,preparedByTitle:Cn.value,reviewerName:$(i.head?.name)||$(r.signatory_name)||wn.value,reviewerTitles:r.office_head_signatory_id?vr(i.head?i.titles:r.signatory_titles):Tn.value,reviewerOffice:$(i.head?.office)||$(r.signatory_office)||En.value,reviewerNameUnderline:!0,reviewerShowDesignation:r.signatory_show_designation!==!1,reviewerShowOffice:i.showOffice,reviewerInfoOrder:r.signatory_info_order===`office_first`?`office_first`:`designation_first`,documentPeriodLabel:_r(r.period_start_date,r.period_end_date),editable:!1,canManage:!1,isSavingReport:!0}),c=`SWA-${String(w.subject?.display_name??`SWA_${e.id}`).replace(/\s+/g,`_`)}-${(0,C.default)(r.period_start_date).format(`YYYYMMDD`)}`,l=`<style>@page { margin: 8mm 8mm; } @media screen { body { padding: 8mm 8mm; min-width: 0; font-family: Arial, Helvetica, sans-serif; } } @media print { body { padding: 0; min-width: 0; font-family: Arial, Helvetica, sans-serif; } } ${ye}</style>${s}`;W.title=c,W.bodyHtml=l,W.size=U.value,W.html=Vt(l,c,U.value),W.show=!0}catch(e){Bt.add({severity:`error`,summary:`Error`,detail:e.response?.data?.message??`Could not open the saved SWA preview.`,life:4e3})}finally{k.value=null}}function Vn(){if(pn.value){if(!q.value){if(J.value){Kn();return}Gn();return}Un()}}function Hn(){T(`save-tasks`,Nn.value)}function Un(){let e={tasks:Nn.value,period_start_date:mr(G.period_start_date),period_end_date:mr(G.period_end_date),work_days:[...G.work_days],office_head_signatory_id:B.value,draft_rows:F.value.map(e=>({sort_order:e.sort_order,daily_values:e.daily_values.map(t=>({work_date:t.work_date,numeric_value:e.task_type===`countable`?Number(t.numeric_value??0):null,mark_value:e.task_type===`check_blank`?t.mark_value:null}))}))};if(J.value){T(`update-report`,{report_id:L.value,...e,tasks:void 0},{onSuccess:()=>{er()}});return}T(`save-report`,e,{onSuccess:()=>{er()}})}function Wn(e){if(!(!w.canManage||w.isSavingTasks||w.isSavingReport)){if(G.work_days.includes(e)){G.work_days=G.work_days.filter(t=>t!==e);return}G.work_days=Ht.map(e=>e.value).filter(t=>t===e||G.work_days.includes(t))}}function Gn(){if(!fn.value)return;let e=Jn(),t=cn.value;I.value=e,F.value=t.map(t=>({sort_order:t.sort_order,task_name:String(t.task_name??``).trim(),task_type:t.task_type,daily_values:e.map(e=>({work_date:e,numeric_value:t.task_type===`countable`?Sr(t):null,mark_value:t.task_type===`check_blank`?wr():null}))}))}function Kn(){if(!dn.value)return;let e=Jn(),t=cn.value,n=new Map(F.value.map(e=>[e.sort_order,e]));I.value=e,F.value=t.map(t=>{let r=n.get(t.sort_order),i=r?.task_type===t.task_type,a=new Map((i?r?.daily_values:[]).map(e=>[e.work_date,e]));return{sort_order:t.sort_order,task_name:String(t.task_name??``).trim(),task_type:t.task_type,daily_values:e.map(e=>{let n=a.get(e);return{work_date:e,numeric_value:t.task_type===`countable`?Number(n?.numeric_value??0):null,mark_value:t.task_type===`check_blank`?n?.mark_value===`check`?`check`:`dash`:null}})}})}function qn(){fn.value&&Gn()}function Jn(){let e=(0,C.default)(G.period_start_date),t=(0,C.default)(G.period_end_date),n=new Set(G.work_days),r=[],i=e.startOf(`day`);for(;!i.isAfter(t,`day`);){let e=i.format(`YYYY-MM-DD`);n.has(i.format(`dddd`).toLowerCase())&&!bn.value.has(e)&&r.push(e),i=i.add(1,`day`)}return r}function Yn(e){!w.canManage||w.isSavingReport||(e.mark_value=e.mark_value===`check`?`dash`:`check`)}function Xn(e,t){return e.daily_values.find(e=>e.work_date===t)??{work_date:t,numeric_value:e.task_type===`countable`?0:null,mark_value:e.task_type===`check_blank`?`dash`:null}}function Zn(e={}){return Array.from({length:5},(t,n)=>ar(n+1,e[n+1]))}function Qn(){F.value=[],I.value=[]}function $n(){L.value=null,R.value=[]}function er(){O.value=!1,$n(),Qn()}function tr(e,t,n=!0,r=!0,i=`designation_first`){let a=n?vr(e):[],o=r&&$(t)?[$(t)]:[];return nr(i===`office_first`?[...o,...a]:[...a,...o])}function nr(e){let t=new Set;return(e??[]).map(e=>String(e??``).trim()).filter(e=>{if(!e)return!1;let n=e.toLowerCase();return t.has(n)?!1:(t.add(n),!0)})}function rr(e){return(e??[]).map(e=>({sort_order:e.sort_order,task_name:e.task_name,task_type:e.task_type,daily_values:(e.daily_values??[]).map(e=>({work_date:e.work_date,numeric_value:e.numeric_value,mark_value:e.mark_value}))}))}function ir(e){if(!e)return null;let t=(0,C.default)(e);return t.isValid()?t.toDate():null}function ar(e,t={}){return{sort_order:e,task_name:``,task_type:`countable`,auto_min:Q(t.min,Lt),auto_max:Q(t.max,Rt)}}function Q(e,t){let n=Number(e);return Number.isFinite(n)?Math.max(0,Math.trunc(n)):t}function or(){let e=ur();if(!e||typeof window>`u`)return{};try{return JSON.parse(window.localStorage.getItem(e)??`{}`)}catch{return{}}}function sr(e,t){if(!e||!t)return[];let n=(0,C.default)(e).startOf(`day`),r=(0,C.default)(t).endOf(`day`);return(w.calendarEvents??[]).filter(e=>{let t=(0,C.default)(e.event_date);return t.isValid()&&!t.isBefore(n,`day`)&&!t.isAfter(r,`day`)}).sort((e,t)=>e.event_date.localeCompare(t.event_date))}function cr(e,t,n,r,i=[]){if(!e||!t||!r.length)return[];let a=new Set((n??[]).map(e=>String(e).toLowerCase())),o=new Map(i.map(e=>[e.event_date,e])),s=[],c=(0,C.default)(e).startOf(`day`),l=(0,C.default)(t).startOf(`day`);for(;!c.isAfter(l,`day`);){let e=c.format(`YYYY-MM-DD`),t=c.format(`dddd`).toLowerCase(),n=o.get(e);n?s.push({key:`special-${e}`,kind:n.event_type===`work_suspension`?`work_suspension`:`special`,day_number:c.date(),label:n.event_type===`work_suspension`?`WORK SUSPENSION`:`HOLIDAY`}):a.has(t)?s.push({key:`work-${e}`,kind:`work`,day_number:c.date(),task_values:r.map(t=>({sort_order:t.sort_order,task_type:t.task_type,cell:t.daily_values.find(t=>t.work_date===e)??{work_date:e,numeric_value:0,mark_value:`dash`}}))}):s.push({key:`special-${e}`,kind:`offday`,day_number:c.date(),label:c.format(`dddd`).toUpperCase()}),c=c.add(1,`day`)}return s}function lr(){let e=ur();if(!e||typeof window>`u`)return;let t=P.value.reduce((e,t)=>(e[t.sort_order]={min:t.auto_min,max:t.auto_max},e),{});window.localStorage.setItem(e,JSON.stringify(t))}function ur(){if(!w.subject)return null;let e=w.subject.id??w.subject.employee_id??w.subject.employee_no??w.subject.display_name??`subject`;return`swa:countable-range:${w.moduleType}:${e}`}function dr(e){return w.moduleType===`personal`?`/api/swa/personal/reports/${e}`:`/api/swa/employees/${w.subject?.id}/reports/${e}`}function fr(e){return e.task_type===`countable`?!Number.isFinite(e.auto_min)||!Number.isFinite(e.auto_max)||e.auto_min<0||e.auto_max<0||e.auto_max<e.auto_min:!1}function pr(e){let t=Q(e.auto_min,Lt),n=Q(e.auto_max,Rt);return{min:t,max:Math.max(t,n)}}function mr(e){return e?(0,C.default)(e).format(`YYYY-MM-DD`):``}function hr(e){return(0,C.default)(e).format(`MMM D`)}function gr(e){return(0,C.default)(e).format(`ddd`).toUpperCase()}function _r(e,t){if(!e||!t)return`—`;let n=(0,C.default)(e),r=(0,C.default)(t);return!n.isValid()||!r.isValid()?`—`:n.year()===r.year()?n.month()===r.month()?`${n.format(`MMMM`).toUpperCase()} ${n.date()}-${r.date()}, ${r.format(`YYYY`)}`:`${n.format(`MMMM`).toUpperCase()} ${n.date()}-${r.format(`MMMM`).toUpperCase()} ${r.date()}, ${r.format(`YYYY`)}`:`${n.format(`MMMM`).toUpperCase()} ${n.date()}, ${n.format(`YYYY`)} - ${r.format(`MMMM`).toUpperCase()} ${r.date()}, ${r.format(`YYYY`)}`}function $(e){let t=String(e??``).trim();return t?t.toUpperCase():``}function vr(e){return(Array.isArray(e)?e:[]).map(e=>$(e)).filter(Boolean)}function yr(e){return Ht.find(t=>t.value===e)?.label??e}function br(e){return`${(0,C.default)(e.period_start_date).format(`MMM D, YYYY`)} - ${(0,C.default)(e.period_end_date).format(`MMM D, YYYY`)}`}function xr(e){return e?(0,C.default)(e).format(`MMM D, YYYY h:mm A`):`Saved`}function Sr(e){let{min:t,max:n}=pr(e);return Math.floor(Math.random()*(n-t+1))+t}function Cr(e){let t=Number(e);return!Number.isFinite(t)||t<0?0:t}function wr(){return Math.random()>=.35?`check`:`dash`}return(t,n)=>{let r=a(`Tag`),c=a(`AppIcon`),_=a(`Button`),v=a(`ToggleSwitch`),ae=a(`InputText`),oe=a(`Select`),S=a(`InputNumber`),ce=a(`Dialog`),le=a(`DatePicker`),ue=a(`FloatLabel`),de=o(`tooltip`),fe=o(`keyfilter`);return h(),x(`div`,be,[b(`div`,xe,[b(`div`,Se,[b(`div`,null,[b(`p`,Ce,p(e.subject?.display_name||`No subject selected`),1),b(`p`,we,p(Pn.value),1),b(`div`,Te,[b(`p`,Ee,p(Fn.value),1),f(r,{value:`${K.value}/5 tasks`,severity:K.value===5?`success`:`warning`},null,8,[`value`,`severity`])])]),b(`div`,De,[f(_,{label:`Task Encoding`,severity:`success`,outlined:``,class:`rounded`,size:`small`,disabled:!e.subject,onClick:In},{icon:i(()=>[f(c,{name:`ListChecks`})]),_:1},8,[`disabled`]),f(_,{label:`Generate SWA`,severity:`info`,outlined:``,class:`rounded`,size:`small`,disabled:!on.value,onClick:Ln},{icon:i(()=>[f(c,{name:`FilePen`})]),_:1},8,[`disabled`])])])]),b(`div`,Oe,[n[11]||=b(`p`,{class:`ios-section-label`},`Generated SWA Records`,-1),b(`div`,ke,[n[10]||=b(`p`,{class:`text-xs text-surface-400 mb-3`},` Task encoding and SWA generation open in dialogs so this workspace stays focused on saved records. `,-1),e.reports.length?(h(),x(`div`,Ae,[(h(!0),x(y,null,m(e.reports,e=>(h(),x(`div`,{key:e.id,class:`rounded-2xl border border-surface-200 dark:border-surface-800 px-4 py-3 flex items-start justify-between gap-3 flex-wrap`},[b(`div`,je,[b(`p`,Me,p(br(e)),1),b(`p`,Ne,[te(p((e.work_days||[]).map(yr).join(`, `))+` `,1),e.generated_by_name?(h(),x(`span`,Pe,`· Generated by `+p(e.generated_by_name),1)):g(``,!0)])]),b(`div`,Fe,[f(r,{value:`${e.task_count} tasks`,severity:`secondary`},null,8,[`value`]),f(r,{value:xr(e.created_at),severity:`info`},null,8,[`value`])]),b(`div`,Ie,[f(_,{label:`Actions`,severity:`secondary`,text:``,rounded:``,size:`small`,onClick:t=>Kt(t,e)},{icon:i(()=>[f(c,{name:`Settings2`})]),_:1},8,[`onClick`])])]))),128))])):(h(),x(`div`,Le,[f(c,{name:`CalendarClock`,size:36,class:`block mb-3`}),n[9]||=b(`p`,{class:`text-sm`},`No SWA records generated yet.`,-1)]))])]),f(l(se),{ref_key:`rowMenuRef`,ref:M,model:Wt.value},{item:i(({item:e,label:t,props:n})=>[b(`a`,re(ee(n.action)),[e.iconName?(h(),u(c,{key:0,name:e.iconName,size:16,class:`mr-2 shrink-0`},null,8,[`name`])):g(``,!0),b(`span`,re(ee(n.label)),p(t),17)],16)]),_:1},8,[`model`]),f(ce,{visible:D.value,"onUpdate:visible":n[2]||=e=>D.value=e,modal:``,header:`Task Encoding`,draggable:!1,style:{width:`min(920px, 96vw)`}},{footer:i(()=>[b(`div`,$e,[b(`p`,et,p(K.value)+`/5 tasks ready`,1),b(`div`,tt,[f(_,{label:`Close`,severity:`secondary`,text:``,onClick:n[1]||=e=>D.value=!1}),e.canManage?(h(),u(_,{key:0,label:e.tasksAction.label,class:d([`rounded`,e.tasksAction.morphClass]),size:`small`,loading:e.tasksAction.loading,disabled:!N.value||!nn.value||e.isSavingReport||e.tasksAction.disabled,onClick:Hn},{icon:i(()=>[e.tasksAction.state===`success`?(h(),u(c,{key:0,name:`Check`})):(h(),u(c,{key:1,name:`Save`}))]),_:1},8,[`label`,`loading`,`disabled`,`class`])):g(``,!0)])])]),default:i(()=>[b(`div`,Re,[b(`div`,ze,[b(`p`,Be,p(e.subject?.display_name),1),b(`p`,Ve,p(Pn.value),1)]),b(`div`,He,[n[12]||=b(`div`,null,[b(`p`,{class:`text-sm font-medium text-surface-800 dark:text-surface-100`},`Five active tasks`),b(`p`,{class:`text-xs text-surface-400 mt-1`},` Exactly 5 tasks are required for each subject. Task type can be countable or check/blank (-). Min and max values for countable auto-generation are stored on this device only. `)],-1),b(`div`,Ue,[b(`span`,We,p(mn.value),1),f(v,{modelValue:N.value,"onUpdate:modelValue":n[0]||=e=>N.value=e,disabled:!e.canManage||e.isSavingTasks||e.isSavingReport},null,8,[`modelValue`,`disabled`])])]),e.canManage?N.value?g(``,!0):(h(),x(`div`,Ke,` Switch to edit mode to update task names and task types. `)):(h(),x(`div`,Ge,` You have read-only access to task encoding for this subject. `)),b(`div`,qe,[(h(!0),x(y,null,m(P.value,e=>(h(),x(`div`,{key:e.sort_order,class:`grid gap-3 md:grid-cols-[auto_minmax(0,1fr)_220px] items-start`},[f(r,{value:`Task ${e.sort_order}`,severity:`secondary`},null,8,[`value`]),b(`div`,Je,[f(ae,{modelValue:e.task_name,"onUpdate:modelValue":t=>e.task_name=t,class:`w-full`,placeholder:`Enter task description`,disabled:!an.value},null,8,[`modelValue`,`onUpdate:modelValue`,`disabled`])]),b(`div`,Ye,[f(oe,{modelValue:e.task_type,"onUpdate:modelValue":t=>e.task_type=t,options:Ut,optionLabel:`label`,optionValue:`value`,class:`w-full`,disabled:!an.value},null,8,[`modelValue`,`onUpdate:modelValue`,`disabled`])]),e.task_type===`countable`?(h(),x(`div`,Xe,[b(`div`,Ze,[n[13]||=b(`label`,{class:`ios-label`},`Auto Min Value`,-1),f(S,{modelValue:e.auto_min,"onUpdate:modelValue":t=>e.auto_min=t,class:`xs:w-full w-1/8`,inputClass:`w-full text-right`,placeholder:`Minimum`,useGrouping:!1,min:0,minFractionDigits:0,maxFractionDigits:0,disabled:!an.value},null,8,[`modelValue`,`onUpdate:modelValue`,`disabled`])]),b(`div`,Qe,[n[14]||=b(`label`,{class:`ios-label`},`Auto Max Value`,-1),f(S,{modelValue:e.auto_max,"onUpdate:modelValue":t=>e.auto_max=t,class:`xs:w-full w-1/8`,inputClass:`w-full text-right`,placeholder:`Maximum`,useGrouping:!1,min:0,minFractionDigits:0,maxFractionDigits:0,disabled:!an.value},null,8,[`modelValue`,`onUpdate:modelValue`,`disabled`])]),b(`p`,{class:d([`md:col-span-2 text-xs`,fr(e)?`text-rose-500`:`text-surface-400`])},p(fr(e)?`Enter a valid range where max is greater than or equal to min.`:`These bounds are used only when the draft preview auto-generates countable values.`),3)])):g(``,!0)]))),128))])])]),_:1},8,[`visible`]),f(ce,{visible:O.value,"onUpdate:visible":n[7]||=e=>O.value=e,modal:``,header:hn.value,draggable:!1,style:{width:`min(auto,96vw)`}},{footer:i(()=>[b(`div`,Pt,[b(`p`,Ft,p(vn.value),1),b(`div`,It,[f(_,{label:`Close`,severity:`secondary`,text:``,onClick:er}),f(_,{label:Z.value?Z.value.label:gn.value,class:d([`rounded`,Z.value?Z.value.morphClass:``]),size:`small`,loading:Z.value?Z.value.loading:!1,disabled:!pn.value||(Z.value?Z.value.disabled:!1),onClick:Vn},{icon:i(()=>[Z.value&&Z.value.state===`success`?(h(),u(c,{key:0,name:`Check`})):(h(),u(c,{key:1,name:_n.value},null,8,[`name`]))]),_:1},8,[`label`,`loading`,`disabled`,`class`])])])]),default:i(()=>[b(`div`,nt,[b(`div`,rt,[b(`div`,it,[b(`div`,null,[b(`p`,at,p(e.subject?.display_name),1),b(`p`,ot,p(Pn.value),1)]),f(r,{value:`${K.value}/5 tasks ready`,severity:K.value===5?`success`:`warning`},null,8,[`value`,`severity`])])]),Y.value.length?(h(),x(`div`,ct,[b(`div`,lt,[n[16]||=b(`label`,{class:`ios-label`},`Office Head Signatory`,-1),f(oe,{modelValue:B.value,"onUpdate:modelValue":n[3]||=e=>B.value=e,options:Y.value,optionLabel:`name`,optionValue:`id`,placeholder:`Select office head signatory`,class:`w-full`,disabled:!Y.value.length,onChange:n[4]||=e=>V.value=!0},null,8,[`modelValue`,`options`,`disabled`])]),b(`div`,ut,[b(`p`,{class:`font-medium text-surface-800 dark:text-surface-100`,style:ne(Dn.value?`display:inline-block;padding-bottom:2px;border-bottom:1px solid currentColor;`:``)},p(X.value?.name||`No signatory selected`),5),X.value?(h(),x(y,{key:0},[(h(!0),x(y,null,m(jn.value,e=>(h(),x(`p`,{key:e,class:`text-surface-500`},p(e),1))),128)),jn.value.length?g(``,!0):(h(),x(`p`,dt,` Only the signatory name will appear under Verified and Approved. `))],64)):g(``,!0),n[17]||=b(`p`,{class:`text-xs text-surface-400 mt-2`},` Signatory from the Offices module: the office head, else its main office head, else the first office head. You may choose another office head. `,-1)])])):(h(),x(`div`,st,[...n[15]||=[b(`p`,{class:`text-sm font-medium text-amber-900 dark:text-amber-100`},`No signatory configured`,-1),b(`p`,{class:`text-sm text-amber-800/80 dark:text-amber-100/80 mt-1`},` Add at least one Part A office head in Signatories before generating SWA. `,-1)]])),b(`div`,ft,[n[20]||=b(`p`,{class:`text-xs uppercase tracking-[0.2em] text-surface-400 mb-2`},`Work Schedule`,-1),b(`div`,pt,[(h(),x(y,null,m(Ht,t=>b(`button`,{key:t.value,type:`button`,class:d([`rounded-2xl px-3 py-2 text-sm border transition`,G.work_days.includes(t.value)?`border-sky-500 bg-sky-500 text-white`:`border-surface-200 bg-white text-surface-600 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-300`]),disabled:!e.canManage||e.isSavingReport||e.isSavingTasks,onClick:e=>Wn(t.value)},p(t.label),11,mt)),64))]),b(`div`,ht,[f(ue,{variant:`on`},{default:i(()=>[n[18]||=b(`label`,{class:`ios-label`},`Start Date`,-1),f(le,{modelValue:G.period_start_date,"onUpdate:modelValue":n[5]||=e=>G.period_start_date=e,class:`w-full`,showIcon:``,fluid:``,dateFormat:`MM d, yy`,disabled:!e.canManage||e.isSavingReport||e.isSavingTasks},null,8,[`modelValue`,`disabled`])]),_:1}),f(ue,{variant:`on`},{default:i(()=>[n[19]||=b(`label`,{class:`ios-label`},`End Date`,-1),f(le,{modelValue:G.period_end_date,"onUpdate:modelValue":n[6]||=e=>G.period_end_date=e,class:`w-full`,showIcon:``,fluid:``,dateFormat:`MM d, yy`,disabled:!e.canManage||e.isSavingReport||e.isSavingTasks},null,8,[`modelValue`,`disabled`])]),_:1})])]),yn.value.length?(h(),x(`div`,gt,[n[21]||=b(`p`,{class:`text-sm font-medium text-amber-900 dark:text-amber-100`},`Excluded Calendar Dates`,-1),n[22]||=b(`p`,{class:`text-sm text-amber-800/80 dark:text-amber-100/80 mt-1`},` These holiday or suspension dates will be skipped from the SWA draft. `,-1),b(`div`,_t,[(h(!0),x(y,null,m(yn.value,e=>(h(),u(r,{key:`${e.event_date}-${e.title}`,value:`${hr(e.event_date)} · ${e.title}`,severity:`warn`},null,8,[`value`]))),128))])])):g(``,!0),F.value.length?g(``,!0):(h(),x(`div`,vt,` Select the schedule range, then use the primary action below to edit daily values. `)),F.value.length?(h(),x(`div`,yt,[b(`div`,bt,[b(`div`,null,[b(`p`,xt,p(J.value?`Edit Saved Daily Values`:`Edit Generated Daily Values`),1),n[23]||=b(`p`,{class:`text-xs text-surface-400 mt-1`},` Tasks are columns and dates are rows. Use the Preview action on saved records when you need the printable SWA layout. `,-1)]),b(`div`,St,[e.canManage?s((h(),u(_,{key:0,label:`Rebuild Daily Values`,severity:`info`,size:`small`,disabled:!fn.value||e.isSavingReport||e.isSavingTasks,onClick:qn},{icon:i(()=>[f(c,{name:`RefreshCw`})]),_:1},8,[`disabled`])),[[de,`Click to Randomized Daily Values`,void 0,{bottom:!0}]]):g(``,!0),f(r,{value:`${I.value.length} work day${I.value.length===1?``:`s`}`,severity:`secondary`},null,8,[`value`])])]),Mn.value.length?(h(),x(`div`,Ct,[b(`table`,wt,[b(`thead`,null,[b(`tr`,Tt,[n[24]||=b(`th`,{class:`min-w-[110px] border border-surface-200 dark:border-surface-700 px-3 py-2 text-left font-semibold text-surface-700 dark:text-surface-100`},` Date `,-1),(h(!0),x(y,null,m(F.value,e=>(h(),x(`th`,{key:e.sort_order,class:`min-w-[140px] border border-surface-200 dark:border-surface-700 px-3 py-4 text-left align-top`},[b(`p`,Et,` Task `+p(e.sort_order),1),b(`p`,Dt,p(e.task_name),1)]))),128))])]),b(`tbody`,null,[(h(!0),x(y,null,m(Mn.value,t=>(h(),x(`tr`,{key:t.work_date},[b(`td`,Ot,[b(`p`,kt,p(hr(t.work_date)),1),b(`p`,At,p(gr(t.work_date)),1)]),(h(!0),x(y,null,m(t.task_values,n=>(h(),x(`td`,{key:`${t.work_date}-${n.sort_order}`,class:`border border-surface-200 dark:border-surface-700 px-3 py-2 align-middle items-center justify-center`},[n.task_type===`countable`?s((h(),x(`input`,{key:0,"onUpdate:modelValue":e=>n.cell.numeric_value=e,type:`text`,class:`w-1/3 justify-center rounded border border-surface-300 bg-white px-3 py-2 text-right text-sm text-surface-800 outline-none transition focus:border-sky-500 dark:border-surface-700 dark:bg-surface-950 dark:text-surface-100 cursor-pointer`,disabled:!e.canManage||e.isSavingReport,onBlur:e=>n.cell.numeric_value=Cr(n.cell.numeric_value)},null,40,jt)),[[ie,n.cell.numeric_value,void 0,{number:!0}],[fe,void 0,void 0,{int:!0}]]):(h(),x(`button`,{key:1,type:`button`,class:d([`w-1/3 justify-center rounded border px-3 py-2 text-sm font-semibold transition cursor-pointer`,n.cell.mark_value===`check`?`border-emerald-500 text-emerald-600`:`border-surface-300 bg-white text-surface-500 dark:border-surface-700 dark:bg-surface-950 dark:text-surface-300`]),disabled:!e.canManage||e.isSavingReport,onClick:e=>Yn(n.cell)},p(n.cell.mark_value===`check`?`✓`:`-`),11,Mt))]))),128))]))),128))])])])):(h(),x(`div`,Nt,` No work dates were generated for the current schedule. Adjust the date range or selected work days, then edit or rebuild the daily values. `))])):g(``,!0)])]),_:1},8,[`visible`,`header`]),f(he,{show:W.show,"onUpdate:show":n[8]||=e=>W.show=e,"html-doc":W.html,"paper-size":W.size,"paper-size-options":$t,"onUpdate:paperSize":tn,title:W.title},null,8,[`show`,`html-doc`,`paper-size`,`title`])])}}};export{w as default};