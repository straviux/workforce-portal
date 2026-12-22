import{r as e}from"./chunk-7ZXdHUL4.js";import{t}from"./axios-CXpDOz9f.js";import{E as n,G as r,H as i,N as a,P as o,U as s,V as c,X as l,b as ee,c as u,ft as d,g as f,h as te,ht as p,j as m,k as h,l as g,mt as ne,o as _,pt as re,q as v,r as y,s as b,u as x}from"./runtime-core.esm-bundler-7RipM9Q3.js";import{a as ie}from"./runtime-dom.esm-bundler-CHpC2xaF.js";import{a as ae}from"./dist-BO9zXGmV.js";import{n as oe}from"./usetoast-QNkLEtka.js";import{t as S}from"./dayjs.min-BWiVzJcI.js";import{t as se}from"./contextmenu-D_C6EqU6.js";import{n as ce,o as le,r as ue,s as de}from"./officeSignatory-DaN31KFN.js";import{n as fe}from"./PdfPreviewModal-hpank8WF.js";import{n as pe,t as me}from"./usePdfPrint-CZJyGr9Y.js";import{t as he}from"./SwaReportTemplate-Dh2mgBur.js";var C=e(S()),ge=`.swa-sheet {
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
`,_e={class:`space-y-4`},ve={class:`ios-section pb-4`},ye={class:`ios-card p-4 flex items-start justify-between gap-4 flex-wrap`},be={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},xe={class:`text-sm text-surface-500 mt-1`},Se={class:`flex justify-between items-center gap-4 mt-2`},Ce={class:`text-xs text-surface-400 mt-2`},we={class:`flex flex-wrap items-center justify-end gap-2`},Te={class:`ios-section pb-4`},Ee={class:`ios-card p-4`},De={key:0,class:`space-y-3`},Oe={class:`flex-1 min-w-0`},ke={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},Ae={class:`text-xs text-surface-400 mt-1`},je={key:0},Me={class:`flex items-center gap-2 flex-wrap flex-shrink-0`},Ne={class:`flex-1 flex justify-end`},Pe={key:1,class:`text-center py-8 text-surface-400`},Fe={class:`space-y-4`},Ie={class:`rounded-2xl border border-surface-200 dark:border-surface-800 px-4 py-3`},Le={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},Re={class:`text-xs text-surface-400 mt-1`},ze={class:`flex items-center justify-between gap-3 flex-wrap`},Be={class:`flex items-center gap-3`},Ve={class:`text-sm text-surface-500`},He={key:0,class:`rounded-2xl border border-surface-200 dark:border-surface-800 bg-surface-50 dark:bg-surface-900/80 p-4 text-sm text-surface-500`},Ue={key:1,class:`rounded-2xl border border-sky-200 bg-sky-50 dark:border-sky-400/20 dark:bg-sky-950/20 p-4 text-sm text-sky-900 dark:text-sky-100`},We={class:`space-y-3`},Ge={class:`ios-form-group`},Ke={class:`ios-form-group`},qe={key:0,class:`md:col-start-2 md:col-span-2 grid gap-3 md:grid-cols-2`},Je={class:`ios-form-group`},Ye={class:`ios-form-group`},Xe={class:`flex w-full items-center justify-between gap-3 flex-wrap`},Ze={class:`text-xs text-surface-400`},Qe={class:`flex items-center gap-2`},$e={class:`space-y-4`},et={class:`rounded-2xl border border-surface-200 dark:border-surface-800 px-4 py-3`},tt={class:`flex items-start justify-between gap-3 flex-wrap`},nt={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},rt={class:`text-xs text-surface-400 mt-1`},it={key:0,class:`rounded-2xl border border-amber-200 bg-amber-50 dark:border-amber-400/20 dark:bg-amber-950/20 p-4`},at={key:1,class:`ios-card p-4`},ot={class:`space-y-1 text-sm`},st={key:0,class:`text-surface-400`},ct={class:`ios-card p-4 flex items-start justify-between gap-4 flex-wrap`},lt={class:`flex flex-wrap gap-2`},ut=[`disabled`,`onClick`],dt={class:`flex flex-wrap gap-4`},ft={key:2,class:`rounded-2xl border border-amber-200 bg-amber-50 dark:border-amber-400/20 dark:bg-amber-950/20 p-4`},pt={class:`mt-3 flex flex-wrap gap-2`},mt={key:3,class:`rounded-2xl border border-dashed border-surface-300 dark:border-surface-700 p-5 text-sm text-surface-500`},ht={key:4,class:`ios-card p-4`},gt={class:`flex items-start justify-between gap-3 flex-wrap mb-3`},_t={class:`text-sm font-medium text-surface-800 dark:text-surface-100`},vt={class:`flex items-center gap-2 flex-wrap`},yt={key:0,class:`overflow-auto`},bt={class:`min-w-full border-collapse text-xs striped-table`},xt={class:`bg-surface-50 dark:bg-surface-900/60`},St={class:`font-semibold text-surface-800 dark:text-surface-100 text-[10px]`},Ct={class:`mt-1 text-surface-600 dark:text-surface-300 whitespace-normal break-words text-[11px]`},wt={class:`border border-surface-200 dark:border-surface-700 px-3 py-2 align-top text-surface-700 dark:text-surface-200`},Tt={class:`font-semibold`},Et={class:`mt-1 text-[11px] uppercase tracking-[0.14em] text-surface-400`},Dt=[`onUpdate:modelValue`,`disabled`,`onBlur`],Ot=[`disabled`,`onClick`],kt={key:1,class:`rounded-2xl border border-dashed border-surface-300 dark:border-surface-700 p-5 text-sm text-surface-500`},At={class:`flex w-full items-center justify-between gap-3 flex-wrap`},jt={class:`text-xs text-surface-400`},Mt={class:`flex items-center gap-2 flex-wrap`},Nt=1,Pt=9,Ft=`swa:paper-size`,w={__name:`SwaWorkspace`,props:{moduleType:{type:String,required:!0},subject:{type:Object,default:null},tasks:{type:Array,default:()=>[]},reports:{type:Array,default:()=>[]},calendarEvents:{type:Array,default:()=>[]},officeHeads:{type:Array,default:()=>[]},canManage:{type:Boolean,default:!1},isSavingTasks:{type:Boolean,default:!1},isSavingReport:{type:Boolean,default:!1},isDeletingReport:{type:Boolean,default:!1},tasksAction:{type:Object,default:()=>({state:`idle`,label:`Save Tasks`,loading:!1,disabled:!1,morphClass:``})},saveAction:{type:Object,default:()=>({state:`idle`,label:`Save SWA`,loading:!1,disabled:!1,morphClass:``})},updateAction:{type:Object,default:()=>({state:`idle`,label:`Update SWA`,loading:!1,disabled:!1,morphClass:``})}},emits:[`save-tasks`,`save-report`,`update-report`,`delete-report`],setup(e,{emit:S}){let w=e,T=S,E=ae(),It=oe(),{buildHtmlDoc:Lt}=pe(),Rt=[{label:`Mon`,value:`monday`},{label:`Tue`,value:`tuesday`},{label:`Wed`,value:`wednesday`},{label:`Thu`,value:`thursday`},{label:`Fri`,value:`friday`},{label:`Sat`,value:`saturday`},{label:`Sun`,value:`sunday`}],zt=[{label:`Countable`,value:`countable`},{label:`Check / Blank (-)`,value:`check_blank`}],D=v(!1),O=v(!1),k=v(null),A=v(null),j=v(null),M=v(null),Bt=v([]);function Vt(e){let t=[{label:`Preview`,iconName:`Eye`,disabled:k.value===e.id||A.value===e.id||j.value===e.id,command:()=>jn(e)}];w.canManage&&t.push({label:`Edit`,iconName:`Pencil`,disabled:w.isSavingReport||w.isDeletingReport||k.value===e.id||j.value===e.id||A.value===e.id,command:()=>kn(e)},{label:`Delete`,iconName:`Trash2`,class:`text-red-500`,disabled:w.isSavingReport||w.isDeletingReport||A.value===e.id||k.value===e.id||j.value===e.id,command:()=>An(e)}),Bt.value=t}function Ht(e,t){if(Vt(t),typeof M.value?.show==`function`){M.value.show(e);return}M.value?.toggle(e)}let N=v(!1),P=v(Hn()),F=v([]),I=v([]),L=v(null),R=v([]),Ut=v([]),Wt=_(()=>w.moduleType===`employee`?`employee_swa`:`personal_swa`),z=_(()=>le($t.value,Ut.value,w.subject?.office_of_assignment||w.subject?.office||null,Wt.value));async function Gt(){try{Ut.value=await ue()}catch{Ut.value=[]}}let Kt=v(!1),qt=[{label:`A4 — 210 × 297 mm`,value:`a4`},{label:`Long — 8.5 × 13 in`,value:`long`}],B=v(Jt());function Jt(){if(typeof window>`u`)return`a4`;let e=window.localStorage.getItem(Ft);return qt.some(t=>t.value===e)?e:`a4`}c(B,e=>{typeof window<`u`&&window.localStorage.setItem(Ft,e)});function Yt(e){qt.some(t=>t.value===e)&&V.bodyHtml&&(B.value=e,V.size=e,V.html=Lt(V.bodyHtml,V.title,e))}let V=r({show:!1,html:``,bodyHtml:``,title:``,size:B.value}),H=r({work_days:[`monday`,`tuesday`,`wednesday`,`thursday`],period_start_date:null,period_end_date:null});_(()=>w.moduleType===`personal`?`Personal`:`Employee`);let U=_(()=>wn.value.filter(e=>e.task_name).length),W=_(()=>U.value===5),Xt=_(()=>P.value.every(e=>!rr(e))),G=_(()=>w.canManage&&N.value&&!w.isSavingTasks&&!w.isSavingReport),Zt=_(()=>!!w.subject&&w.canManage&&W.value),Qt=_(()=>F.value.length>0),K=_(()=>Qt.value&&I.value.length>0),q=_(()=>L.value!==null),$t=_(()=>w.officeHeads??[]),J=_(()=>z.value?.head??null),en=_(()=>q.value&&R.value.length?R.value:wn.value),tn=_(()=>en.value.filter(e=>e.task_name).length===5),nn=_(()=>!!J.value&&H.work_days.length>0&&H.period_start_date&&H.period_end_date&&!(0,C.default)(H.period_end_date).isBefore((0,C.default)(H.period_start_date),`day`)),Y=_(()=>w.canManage&&tn.value&&nn.value),X=_(()=>Y.value&&(q.value||Xt.value)),rn=_(()=>!w.canManage||w.isSavingTasks||w.isSavingReport?!1:K.value||q.value?Y.value:X.value),an=_(()=>w.canManage&&N.value?`Edit mode`:`Read only`),on=_(()=>q.value?`Update Generated SWA`:`Generate SWA`),sn=_(()=>K.value?q.value?`Update SWA`:`Save SWA`:q.value?`Edit Daily Values`:`Prepare Daily Values`),Z=_(()=>K.value?q.value?w.updateAction:w.saveAction:null),cn=_(()=>K.value?q.value?`Save`:`Check`:q.value?`Pencil`:`Table`),ln=_(()=>$t.value.length?J.value?!q.value&&!Xt.value?`Each countable task needs a valid min and max range before the daily values can be prepared.`:K.value?q.value?`The saved daily values are editable below. Rebuild them only when you want a fresh randomized table.`:`The generated daily values are editable below. Save when everything looks correct.`:q.value?`Open the daily values table first. Existing values stay in place unless you rebuild them.`:`Prepare the daily values table first, then review and save the SWA.`:`No signatory is available for this report.`:`Add at least one Part A office head signatory before generating SWA.`),un=_(()=>Qn(H.period_start_date,H.period_end_date)),dn=_(()=>new Set(un.value.map(e=>e.event_date))),fn=_(()=>$(w.subject?.office)),pn=_(()=>$(w.subject?.display_name)||`______________________________`),mn=_(()=>$(w.subject?.designation||w.subject?.secondary_label)||`______________________________`),hn=_(()=>$(J.value?.name||E.props.auth?.user?.name)||`______________________________`),gn=_(()=>J.value?lr(z.value?.titles??[]):[$(E.props.auth?.user?.designation||E.props.auth?.user?.office_designation)||`PROGRAM MANAGER`]),_n=_(()=>$(J.value?.office||E.props.auth?.user?.office)),vn=_(()=>z.value?.underline??!0),yn=_(()=>z.value?.showDesignation??!0),bn=_(()=>z.value?.showOffice??!0),xn=_(()=>z.value?.infoOrder??`designation_first`);_(()=>Kn(gn.value,_n.value,yn.value,bn.value,xn.value)),_(()=>cr(H.period_start_date,H.period_end_date));let Sn=_(()=>ce(z.value)),Cn=_(()=>I.value.map(e=>({work_date:e,task_values:F.value.map(t=>({sort_order:t.sort_order,task_type:t.task_type,cell:Vn(t,e)}))}))),wn=_(()=>P.value.map(e=>({sort_order:e.sort_order,task_name:String(e.task_name??``).trim(),task_type:e.task_type,auto_min:Number.isFinite(e.auto_min)?e.auto_min:Nt,auto_max:Number.isFinite(e.auto_max)?e.auto_max:Pt}))),Tn=_(()=>w.subject?[w.subject.employee_no,w.subject.office,w.subject.designation||w.subject.secondary_label].filter(Boolean).join(` · `)||`SWA subject ready.`:`Select a subject to encode tasks and generate SWA.`),En=_(()=>w.subject?w.canManage?W.value?`Open task encoding or generate SWA from the actions on the right.`:`Complete the five-task encoding to enable SWA generation.`:`Review task encoding from the dialog and monitor the generated SWA records here.`:`Select a subject to open task encoding and SWA generation.`);n(Gt),c(()=>w.tasks,e=>{let t=Zn();P.value=Hn(t),(e??[]).forEach(e=>{let n=Math.max(0,Math.min(4,Number(e.sort_order??1)-1));P.value[n]={...Xn(n+1,t[n+1]),task_name:e.task_name??``,task_type:e.task_type??`countable`}})},{immediate:!0,deep:!0}),c(P,()=>{er()},{deep:!0}),c([P,()=>H.work_days.slice(),()=>H.period_start_date,()=>H.period_end_date],()=>{Kt.value||!Qt.value||!Y.value||Ln()},{deep:!0});function Dn(){w.subject&&(N.value=w.canManage&&!W.value,D.value=!0)}function On(){Zt.value&&(Gt(),Wn(),Un(),O.value=!0)}async function kn(e){if(!(!w.canManage||w.isSavingReport||w.isDeletingReport)){A.value=e.id;try{let{data:n}=await t.get(nr(e.id)),r=n.data,i=Jn(r.draft_rows??[]);Kt.value=!0,L.value=e.id,R.value=i.map(e=>({sort_order:e.sort_order,task_name:e.task_name,task_type:e.task_type})),H.work_days=[...r.work_days??[]],H.period_start_date=Yn(r.period_start_date),H.period_end_date=Yn(r.period_end_date),F.value=i,I.value=i[0]?.daily_values?.map(e=>e.work_date)??[],O.value=!0}catch(e){Wn(),Un(),It.add({severity:`error`,summary:`Error`,detail:e.response?.data?.message??`Could not load the saved SWA for editing.`,life:4e3})}finally{Kt.value=!1,A.value=null}}}function An(e){!w.canManage||w.isSavingReport||w.isDeletingReport||window.confirm(`Delete the SWA record for ${dr(e)}?`)&&(j.value=e.id,T(`delete-report`,{report_id:e.id},{onSuccess:()=>{L.value===e.id&&Gn(),j.value=null},onError:()=>{j.value=null}}))}async function jn(e){k.value=e.id;try{let{data:n}=await t.get(nr(e.id)),r=n.data,i=de(w.officeHeads,r.office_head_signatory_id,Wt.value,r.signatory_show_office!==!1),a=r.draft_rows??[],o=Qn(r.period_start_date,r.period_end_date),s=me(he,{draftRows:a,documentRows:$n(r.period_start_date,r.period_end_date,r.work_days??[],a,o),preparedByOffice:fn.value,preparedByName:pn.value,preparedByTitle:mn.value,reviewerName:$(i.head?.name)||$(r.signatory_name)||hn.value,reviewerTitles:r.office_head_signatory_id?lr(i.head?i.titles:r.signatory_titles):gn.value,reviewerOffice:$(i.head?.office)||$(r.signatory_office)||_n.value,reviewerNameUnderline:!0,reviewerShowDesignation:r.signatory_show_designation!==!1,reviewerShowOffice:i.showOffice,reviewerInfoOrder:r.signatory_info_order===`office_first`?`office_first`:`designation_first`,documentPeriodLabel:cr(r.period_start_date,r.period_end_date),editable:!1,canManage:!1,isSavingReport:!0}),c=`SWA-${String(w.subject?.display_name??`SWA_${e.id}`).replace(/\s+/g,`_`)}-${(0,C.default)(r.period_start_date).format(`YYYYMMDD`)}`,l=`<style>@page { margin: 8mm 8mm; } @media screen { body { padding: 8mm 8mm; min-width: 0; font-family: Arial, Helvetica, sans-serif; } } @media print { body { padding: 0; min-width: 0; font-family: Arial, Helvetica, sans-serif; } } ${ge}</style>${s}`;V.title=c,V.bodyHtml=l,V.size=B.value,V.html=Lt(l,c,B.value),V.show=!0}catch(e){It.add({severity:`error`,summary:`Error`,detail:e.response?.data?.message??`Could not open the saved SWA preview.`,life:4e3})}finally{k.value=null}}function Mn(){if(rn.value){if(!K.value){if(q.value){Ln();return}In();return}Pn()}}function Nn(){T(`save-tasks`,wn.value)}function Pn(){let e={tasks:wn.value,period_start_date:ar(H.period_start_date),period_end_date:ar(H.period_end_date),work_days:[...H.work_days],draft_rows:F.value.map(e=>({sort_order:e.sort_order,daily_values:e.daily_values.map(t=>({work_date:t.work_date,numeric_value:e.task_type===`countable`?Number(t.numeric_value??0):null,mark_value:e.task_type===`check_blank`?t.mark_value:null}))}))};if(q.value){T(`update-report`,{report_id:L.value,...e,tasks:void 0},{onSuccess:()=>{Gn()}});return}T(`save-report`,e,{onSuccess:()=>{Gn()}})}function Fn(e){if(!(!w.canManage||w.isSavingTasks||w.isSavingReport)){if(H.work_days.includes(e)){H.work_days=H.work_days.filter(t=>t!==e);return}H.work_days=Rt.map(e=>e.value).filter(t=>t===e||H.work_days.includes(t))}}function In(){if(!X.value)return;let e=zn(),t=en.value;I.value=e,F.value=t.map(t=>({sort_order:t.sort_order,task_name:String(t.task_name??``).trim(),task_type:t.task_type,daily_values:e.map(e=>({work_date:e,numeric_value:t.task_type===`countable`?pr(t):null,mark_value:t.task_type===`check_blank`?hr():null}))}))}function Ln(){if(!Y.value)return;let e=zn(),t=en.value,n=new Map(F.value.map(e=>[e.sort_order,e]));I.value=e,F.value=t.map(t=>{let r=n.get(t.sort_order),i=r?.task_type===t.task_type,a=new Map((i?r?.daily_values:[]).map(e=>[e.work_date,e]));return{sort_order:t.sort_order,task_name:String(t.task_name??``).trim(),task_type:t.task_type,daily_values:e.map(e=>{let n=a.get(e);return{work_date:e,numeric_value:t.task_type===`countable`?Number(n?.numeric_value??0):null,mark_value:t.task_type===`check_blank`?n?.mark_value===`check`?`check`:`dash`:null}})}})}function Rn(){X.value&&In()}function zn(){let e=(0,C.default)(H.period_start_date),t=(0,C.default)(H.period_end_date),n=new Set(H.work_days),r=[],i=e.startOf(`day`);for(;!i.isAfter(t,`day`);){let e=i.format(`YYYY-MM-DD`);n.has(i.format(`dddd`).toLowerCase())&&!dn.value.has(e)&&r.push(e),i=i.add(1,`day`)}return r}function Bn(e){!w.canManage||w.isSavingReport||(e.mark_value=e.mark_value===`check`?`dash`:`check`)}function Vn(e,t){return e.daily_values.find(e=>e.work_date===t)??{work_date:t,numeric_value:e.task_type===`countable`?0:null,mark_value:e.task_type===`check_blank`?`dash`:null}}function Hn(e={}){return Array.from({length:5},(t,n)=>Xn(n+1,e[n+1]))}function Un(){F.value=[],I.value=[]}function Wn(){L.value=null,R.value=[]}function Gn(){O.value=!1,Wn(),Un()}function Kn(e,t,n=!0,r=!0,i=`designation_first`){let a=n?lr(e):[],o=r&&$(t)?[$(t)]:[];return qn(i===`office_first`?[...o,...a]:[...a,...o])}function qn(e){let t=new Set;return(e??[]).map(e=>String(e??``).trim()).filter(e=>{if(!e)return!1;let n=e.toLowerCase();return t.has(n)?!1:(t.add(n),!0)})}function Jn(e){return(e??[]).map(e=>({sort_order:e.sort_order,task_name:e.task_name,task_type:e.task_type,daily_values:(e.daily_values??[]).map(e=>({work_date:e.work_date,numeric_value:e.numeric_value,mark_value:e.mark_value}))}))}function Yn(e){if(!e)return null;let t=(0,C.default)(e);return t.isValid()?t.toDate():null}function Xn(e,t={}){return{sort_order:e,task_name:``,task_type:`countable`,auto_min:Q(t.min,Nt),auto_max:Q(t.max,Pt)}}function Q(e,t){let n=Number(e);return Number.isFinite(n)?Math.max(0,Math.trunc(n)):t}function Zn(){let e=tr();if(!e||typeof window>`u`)return{};try{return JSON.parse(window.localStorage.getItem(e)??`{}`)}catch{return{}}}function Qn(e,t){if(!e||!t)return[];let n=(0,C.default)(e).startOf(`day`),r=(0,C.default)(t).endOf(`day`);return(w.calendarEvents??[]).filter(e=>{let t=(0,C.default)(e.event_date);return t.isValid()&&!t.isBefore(n,`day`)&&!t.isAfter(r,`day`)}).sort((e,t)=>e.event_date.localeCompare(t.event_date))}function $n(e,t,n,r,i=[]){if(!e||!t||!r.length)return[];let a=new Set((n??[]).map(e=>String(e).toLowerCase())),o=new Map(i.map(e=>[e.event_date,e])),s=[],c=(0,C.default)(e).startOf(`day`),l=(0,C.default)(t).startOf(`day`);for(;!c.isAfter(l,`day`);){let e=c.format(`YYYY-MM-DD`),t=c.format(`dddd`).toLowerCase(),n=o.get(e);n?s.push({key:`special-${e}`,kind:n.event_type===`work_suspension`?`work_suspension`:`special`,day_number:c.date(),label:n.event_type===`work_suspension`?`WORK SUSPENSION`:`HOLIDAY`}):a.has(t)?s.push({key:`work-${e}`,kind:`work`,day_number:c.date(),task_values:r.map(t=>({sort_order:t.sort_order,task_type:t.task_type,cell:t.daily_values.find(t=>t.work_date===e)??{work_date:e,numeric_value:0,mark_value:`dash`}}))}):s.push({key:`special-${e}`,kind:`offday`,day_number:c.date(),label:c.format(`dddd`).toUpperCase()}),c=c.add(1,`day`)}return s}function er(){let e=tr();if(!e||typeof window>`u`)return;let t=P.value.reduce((e,t)=>(e[t.sort_order]={min:t.auto_min,max:t.auto_max},e),{});window.localStorage.setItem(e,JSON.stringify(t))}function tr(){if(!w.subject)return null;let e=w.subject.id??w.subject.employee_id??w.subject.employee_no??w.subject.display_name??`subject`;return`swa:countable-range:${w.moduleType}:${e}`}function nr(e){return w.moduleType===`personal`?`/api/swa/personal/reports/${e}`:`/api/swa/employees/${w.subject?.id}/reports/${e}`}function rr(e){return e.task_type===`countable`?!Number.isFinite(e.auto_min)||!Number.isFinite(e.auto_max)||e.auto_min<0||e.auto_max<0||e.auto_max<e.auto_min:!1}function ir(e){let t=Q(e.auto_min,Nt),n=Q(e.auto_max,Pt);return{min:t,max:Math.max(t,n)}}function ar(e){return e?(0,C.default)(e).format(`YYYY-MM-DD`):``}function or(e){return(0,C.default)(e).format(`MMM D`)}function sr(e){return(0,C.default)(e).format(`ddd`).toUpperCase()}function cr(e,t){if(!e||!t)return`—`;let n=(0,C.default)(e),r=(0,C.default)(t);return!n.isValid()||!r.isValid()?`—`:n.year()===r.year()?n.month()===r.month()?`${n.format(`MMMM`).toUpperCase()} ${n.date()}-${r.date()}, ${r.format(`YYYY`)}`:`${n.format(`MMMM`).toUpperCase()} ${n.date()}-${r.format(`MMMM`).toUpperCase()} ${r.date()}, ${r.format(`YYYY`)}`:`${n.format(`MMMM`).toUpperCase()} ${n.date()}, ${n.format(`YYYY`)} - ${r.format(`MMMM`).toUpperCase()} ${r.date()}, ${r.format(`YYYY`)}`}function $(e){let t=String(e??``).trim();return t?t.toUpperCase():``}function lr(e){return(Array.isArray(e)?e:[]).map(e=>$(e)).filter(Boolean)}function ur(e){return Rt.find(t=>t.value===e)?.label??e}function dr(e){return`${(0,C.default)(e.period_start_date).format(`MMM D, YYYY`)} - ${(0,C.default)(e.period_end_date).format(`MMM D, YYYY`)}`}function fr(e){return e?(0,C.default)(e).format(`MMM D, YYYY h:mm A`):`Saved`}function pr(e){let{min:t,max:n}=ir(e);return Math.floor(Math.random()*(n-t+1))+t}function mr(e){let t=Number(e);return!Number.isFinite(t)||t<0?0:t}function hr(){return Math.random()>=.35?`check`:`dash`}return(t,n)=>{let r=a(`Tag`),c=a(`AppIcon`),_=a(`Button`),v=a(`ToggleSwitch`),ae=a(`InputText`),oe=a(`Select`),S=a(`InputNumber`),ce=a(`Dialog`),le=a(`DatePicker`),ue=a(`FloatLabel`),de=o(`tooltip`),pe=o(`keyfilter`);return h(),x(`div`,_e,[b(`div`,ve,[b(`div`,ye,[b(`div`,null,[b(`p`,be,p(e.subject?.display_name||`No subject selected`),1),b(`p`,xe,p(Tn.value),1),b(`div`,Se,[b(`p`,Ce,p(En.value),1),f(r,{value:`${U.value}/5 tasks`,severity:U.value===5?`success`:`warning`},null,8,[`value`,`severity`])])]),b(`div`,we,[f(_,{label:`Task Encoding`,severity:`success`,outlined:``,class:`rounded`,size:`small`,disabled:!e.subject,onClick:Dn},{icon:i(()=>[f(c,{name:`ListChecks`})]),_:1},8,[`disabled`]),f(_,{label:`Generate SWA`,severity:`info`,outlined:``,class:`rounded`,size:`small`,disabled:!Zt.value,onClick:On},{icon:i(()=>[f(c,{name:`FilePen`})]),_:1},8,[`disabled`])])])]),b(`div`,Te,[n[9]||=b(`p`,{class:`ios-section-label`},`Generated SWA Records`,-1),b(`div`,Ee,[n[8]||=b(`p`,{class:`text-xs text-surface-400 mb-3`},` Task encoding and SWA generation open in dialogs so this workspace stays focused on saved records. `,-1),e.reports.length?(h(),x(`div`,De,[(h(!0),x(y,null,m(e.reports,e=>(h(),x(`div`,{key:e.id,class:`rounded-2xl border border-surface-200 dark:border-surface-800 px-4 py-3 flex items-start justify-between gap-3 flex-wrap`},[b(`div`,Oe,[b(`p`,ke,p(dr(e)),1),b(`p`,Ae,[te(p((e.work_days||[]).map(ur).join(`, `))+` `,1),e.generated_by_name?(h(),x(`span`,je,`· Generated by `+p(e.generated_by_name),1)):g(``,!0)])]),b(`div`,Me,[f(r,{value:`${e.task_count} tasks`,severity:`secondary`},null,8,[`value`]),f(r,{value:fr(e.created_at),severity:`info`},null,8,[`value`])]),b(`div`,Ne,[f(_,{label:`Actions`,severity:`secondary`,text:``,rounded:``,size:`small`,onClick:t=>Ht(t,e)},{icon:i(()=>[f(c,{name:`Settings2`})]),_:1},8,[`onClick`])])]))),128))])):(h(),x(`div`,Pe,[f(c,{name:`CalendarClock`,size:36,class:`block mb-3`}),n[7]||=b(`p`,{class:`text-sm`},`No SWA records generated yet.`,-1)]))])]),f(l(se),{ref_key:`rowMenuRef`,ref:M,model:Bt.value},{item:i(({item:e,label:t,props:n})=>[b(`a`,re(ee(n.action)),[e.iconName?(h(),u(c,{key:0,name:e.iconName,size:16,class:`mr-2 shrink-0`},null,8,[`name`])):g(``,!0),b(`span`,re(ee(n.label)),p(t),17)],16)]),_:1},8,[`model`]),f(ce,{visible:D.value,"onUpdate:visible":n[2]||=e=>D.value=e,modal:``,header:`Task Encoding`,draggable:!1,style:{width:`min(920px, 96vw)`}},{footer:i(()=>[b(`div`,Xe,[b(`p`,Ze,p(U.value)+`/5 tasks ready`,1),b(`div`,Qe,[f(_,{label:`Close`,severity:`secondary`,text:``,onClick:n[1]||=e=>D.value=!1}),e.canManage?(h(),u(_,{key:0,label:e.tasksAction.label,class:d([`rounded`,e.tasksAction.morphClass]),size:`small`,loading:e.tasksAction.loading,disabled:!N.value||!W.value||e.isSavingReport||e.tasksAction.disabled,onClick:Nn},{icon:i(()=>[e.tasksAction.state===`success`?(h(),u(c,{key:0,name:`Check`})):(h(),u(c,{key:1,name:`Save`}))]),_:1},8,[`label`,`loading`,`disabled`,`class`])):g(``,!0)])])]),default:i(()=>[b(`div`,Fe,[b(`div`,Ie,[b(`p`,Le,p(e.subject?.display_name),1),b(`p`,Re,p(Tn.value),1)]),b(`div`,ze,[n[10]||=b(`div`,null,[b(`p`,{class:`text-sm font-medium text-surface-800 dark:text-surface-100`},`Five active tasks`),b(`p`,{class:`text-xs text-surface-400 mt-1`},` Exactly 5 tasks are required for each subject. Task type can be countable or check/blank (-). Min and max values for countable auto-generation are stored on this device only. `)],-1),b(`div`,Be,[b(`span`,Ve,p(an.value),1),f(v,{modelValue:N.value,"onUpdate:modelValue":n[0]||=e=>N.value=e,disabled:!e.canManage||e.isSavingTasks||e.isSavingReport},null,8,[`modelValue`,`disabled`])])]),e.canManage?N.value?g(``,!0):(h(),x(`div`,Ue,` Switch to edit mode to update task names and task types. `)):(h(),x(`div`,He,` You have read-only access to task encoding for this subject. `)),b(`div`,We,[(h(!0),x(y,null,m(P.value,e=>(h(),x(`div`,{key:e.sort_order,class:`grid gap-3 md:grid-cols-[auto_minmax(0,1fr)_220px] items-start`},[f(r,{value:`Task ${e.sort_order}`,severity:`secondary`},null,8,[`value`]),b(`div`,Ge,[f(ae,{modelValue:e.task_name,"onUpdate:modelValue":t=>e.task_name=t,class:`w-full`,placeholder:`Enter task description`,disabled:!G.value},null,8,[`modelValue`,`onUpdate:modelValue`,`disabled`])]),b(`div`,Ke,[f(oe,{modelValue:e.task_type,"onUpdate:modelValue":t=>e.task_type=t,options:zt,optionLabel:`label`,optionValue:`value`,class:`w-full`,disabled:!G.value},null,8,[`modelValue`,`onUpdate:modelValue`,`disabled`])]),e.task_type===`countable`?(h(),x(`div`,qe,[b(`div`,Je,[n[11]||=b(`label`,{class:`ios-label`},`Auto Min Value`,-1),f(S,{modelValue:e.auto_min,"onUpdate:modelValue":t=>e.auto_min=t,class:`xs:w-full w-1/8`,inputClass:`w-full text-right`,placeholder:`Minimum`,useGrouping:!1,min:0,minFractionDigits:0,maxFractionDigits:0,disabled:!G.value},null,8,[`modelValue`,`onUpdate:modelValue`,`disabled`])]),b(`div`,Ye,[n[12]||=b(`label`,{class:`ios-label`},`Auto Max Value`,-1),f(S,{modelValue:e.auto_max,"onUpdate:modelValue":t=>e.auto_max=t,class:`xs:w-full w-1/8`,inputClass:`w-full text-right`,placeholder:`Maximum`,useGrouping:!1,min:0,minFractionDigits:0,maxFractionDigits:0,disabled:!G.value},null,8,[`modelValue`,`onUpdate:modelValue`,`disabled`])]),b(`p`,{class:d([`md:col-span-2 text-xs`,rr(e)?`text-rose-500`:`text-surface-400`])},p(rr(e)?`Enter a valid range where max is greater than or equal to min.`:`These bounds are used only when the draft preview auto-generates countable values.`),3)])):g(``,!0)]))),128))])])]),_:1},8,[`visible`]),f(ce,{visible:O.value,"onUpdate:visible":n[5]||=e=>O.value=e,modal:``,header:on.value,draggable:!1,style:{width:`min(auto,96vw)`}},{footer:i(()=>[b(`div`,At,[b(`p`,jt,p(ln.value),1),b(`div`,Mt,[f(_,{label:`Close`,severity:`secondary`,text:``,onClick:Gn}),f(_,{label:Z.value?Z.value.label:sn.value,class:d([`rounded`,Z.value?Z.value.morphClass:``]),size:`small`,loading:Z.value?Z.value.loading:!1,disabled:!rn.value||(Z.value?Z.value.disabled:!1),onClick:Mn},{icon:i(()=>[Z.value&&Z.value.state===`success`?(h(),u(c,{key:0,name:`Check`})):(h(),u(c,{key:1,name:cn.value},null,8,[`name`]))]),_:1},8,[`label`,`loading`,`disabled`,`class`])])])]),default:i(()=>[b(`div`,$e,[b(`div`,et,[b(`div`,tt,[b(`div`,null,[b(`p`,nt,p(e.subject?.display_name),1),b(`p`,rt,p(Tn.value),1)]),f(r,{value:`${U.value}/5 tasks ready`,severity:U.value===5?`success`:`warning`},null,8,[`value`,`severity`])])]),$t.value.length?(h(),x(`div`,at,[b(`div`,ot,[b(`p`,{class:`font-medium text-surface-800 dark:text-surface-100`,style:ne(vn.value?`display:inline-block;padding-bottom:2px;border-bottom:1px solid currentColor;`:``)},p(J.value?.name||`No signatory selected`),5),J.value?(h(),x(y,{key:0},[(h(!0),x(y,null,m(Sn.value,e=>(h(),x(`p`,{key:e,class:`text-surface-500`},p(e),1))),128)),Sn.value.length?g(``,!0):(h(),x(`p`,st,` Only the signatory name will appear under Verified and Approved. `))],64)):g(``,!0),n[14]||=b(`p`,{class:`text-xs text-surface-400 mt-2`},` Signatory from the Offices module: the office head, else its main office head, else the first office head. `,-1)])])):(h(),x(`div`,it,[...n[13]||=[b(`p`,{class:`text-sm font-medium text-amber-900 dark:text-amber-100`},`No signatory configured`,-1),b(`p`,{class:`text-sm text-amber-800/80 dark:text-amber-100/80 mt-1`},` Add at least one Part A office head in Signatories before generating SWA. `,-1)]])),b(`div`,ct,[n[17]||=b(`p`,{class:`text-xs uppercase tracking-[0.2em] text-surface-400 mb-2`},`Work Schedule`,-1),b(`div`,lt,[(h(),x(y,null,m(Rt,t=>b(`button`,{key:t.value,type:`button`,class:d([`rounded-2xl px-3 py-2 text-sm border transition`,H.work_days.includes(t.value)?`border-sky-500 bg-sky-500 text-white`:`border-surface-200 bg-white text-surface-600 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-300`]),disabled:!e.canManage||e.isSavingReport||e.isSavingTasks,onClick:e=>Fn(t.value)},p(t.label),11,ut)),64))]),b(`div`,dt,[f(ue,{variant:`on`},{default:i(()=>[n[15]||=b(`label`,{class:`ios-label`},`Start Date`,-1),f(le,{modelValue:H.period_start_date,"onUpdate:modelValue":n[3]||=e=>H.period_start_date=e,class:`w-full`,showIcon:``,fluid:``,dateFormat:`MM d, yy`,disabled:!e.canManage||e.isSavingReport||e.isSavingTasks},null,8,[`modelValue`,`disabled`])]),_:1}),f(ue,{variant:`on`},{default:i(()=>[n[16]||=b(`label`,{class:`ios-label`},`End Date`,-1),f(le,{modelValue:H.period_end_date,"onUpdate:modelValue":n[4]||=e=>H.period_end_date=e,class:`w-full`,showIcon:``,fluid:``,dateFormat:`MM d, yy`,disabled:!e.canManage||e.isSavingReport||e.isSavingTasks},null,8,[`modelValue`,`disabled`])]),_:1})])]),un.value.length?(h(),x(`div`,ft,[n[18]||=b(`p`,{class:`text-sm font-medium text-amber-900 dark:text-amber-100`},`Excluded Calendar Dates`,-1),n[19]||=b(`p`,{class:`text-sm text-amber-800/80 dark:text-amber-100/80 mt-1`},` These holiday or suspension dates will be skipped from the SWA draft. `,-1),b(`div`,pt,[(h(!0),x(y,null,m(un.value,e=>(h(),u(r,{key:`${e.event_date}-${e.title}`,value:`${or(e.event_date)} · ${e.title}`,severity:`warn`},null,8,[`value`]))),128))])])):g(``,!0),F.value.length?g(``,!0):(h(),x(`div`,mt,` Select the schedule range, then use the primary action below to edit daily values. `)),F.value.length?(h(),x(`div`,ht,[b(`div`,gt,[b(`div`,null,[b(`p`,_t,p(q.value?`Edit Saved Daily Values`:`Edit Generated Daily Values`),1),n[20]||=b(`p`,{class:`text-xs text-surface-400 mt-1`},` Tasks are columns and dates are rows. Use the Preview action on saved records when you need the printable SWA layout. `,-1)]),b(`div`,vt,[e.canManage?s((h(),u(_,{key:0,label:`Rebuild Daily Values`,severity:`info`,size:`small`,disabled:!X.value||e.isSavingReport||e.isSavingTasks,onClick:Rn},{icon:i(()=>[f(c,{name:`RefreshCw`})]),_:1},8,[`disabled`])),[[de,`Click to Randomized Daily Values`,void 0,{bottom:!0}]]):g(``,!0),f(r,{value:`${I.value.length} work day${I.value.length===1?``:`s`}`,severity:`secondary`},null,8,[`value`])])]),Cn.value.length?(h(),x(`div`,yt,[b(`table`,bt,[b(`thead`,null,[b(`tr`,xt,[n[21]||=b(`th`,{class:`min-w-[110px] border border-surface-200 dark:border-surface-700 px-3 py-2 text-left font-semibold text-surface-700 dark:text-surface-100`},` Date `,-1),(h(!0),x(y,null,m(F.value,e=>(h(),x(`th`,{key:e.sort_order,class:`min-w-[140px] border border-surface-200 dark:border-surface-700 px-3 py-4 text-left align-top`},[b(`p`,St,` Task `+p(e.sort_order),1),b(`p`,Ct,p(e.task_name),1)]))),128))])]),b(`tbody`,null,[(h(!0),x(y,null,m(Cn.value,t=>(h(),x(`tr`,{key:t.work_date},[b(`td`,wt,[b(`p`,Tt,p(or(t.work_date)),1),b(`p`,Et,p(sr(t.work_date)),1)]),(h(!0),x(y,null,m(t.task_values,n=>(h(),x(`td`,{key:`${t.work_date}-${n.sort_order}`,class:`border border-surface-200 dark:border-surface-700 px-3 py-2 align-middle items-center justify-center`},[n.task_type===`countable`?s((h(),x(`input`,{key:0,"onUpdate:modelValue":e=>n.cell.numeric_value=e,type:`text`,class:`w-1/3 justify-center rounded border border-surface-300 bg-white px-3 py-2 text-right text-sm text-surface-800 outline-none transition focus:border-sky-500 dark:border-surface-700 dark:bg-surface-950 dark:text-surface-100 cursor-pointer`,disabled:!e.canManage||e.isSavingReport,onBlur:e=>n.cell.numeric_value=mr(n.cell.numeric_value)},null,40,Dt)),[[ie,n.cell.numeric_value,void 0,{number:!0}],[pe,void 0,void 0,{int:!0}]]):(h(),x(`button`,{key:1,type:`button`,class:d([`w-1/3 justify-center rounded border px-3 py-2 text-sm font-semibold transition cursor-pointer`,n.cell.mark_value===`check`?`border-emerald-500 text-emerald-600`:`border-surface-300 bg-white text-surface-500 dark:border-surface-700 dark:bg-surface-950 dark:text-surface-300`]),disabled:!e.canManage||e.isSavingReport,onClick:e=>Bn(n.cell)},p(n.cell.mark_value===`check`?`✓`:`-`),11,Ot))]))),128))]))),128))])])])):(h(),x(`div`,kt,` No work dates were generated for the current schedule. Adjust the date range or selected work days, then edit or rebuild the daily values. `))])):g(``,!0)])]),_:1},8,[`visible`,`header`]),f(fe,{show:V.show,"onUpdate:show":n[6]||=e=>V.show=e,"html-doc":V.html,"paper-size":V.size,"paper-size-options":qt,"onUpdate:paperSize":Yt,title:V.title},null,8,[`show`,`html-doc`,`paper-size`,`title`])])}}};export{w as default};