import{n as e}from"./chunk-7ZXdHUL4.js";import{E as t,H as n,N as r,P as i,T as a,U as o,V as s,c,g as l,h as u,ht as d,j as f,k as p,l as m,mt as h,o as g,q as _,r as v,s as y,u as b,w as x}from"./runtime-core.esm-bundler-7RipM9Q3.js";var S=`
/* ── Reset ──────────────────────────────────── */
* { margin: 0; padding: 0; box-sizing: border-box; }

body {
  font-family: Arial, Helvetica, sans-serif;
  font-size: 10pt;
  color: #000;
  background: #fff;
  padding: 6mm 5mm;
  min-width: {{BODY_MIN_WIDTH}};
  --pdf-page-height: {{PAGE_HEIGHT}};
}

@page { size: {{PAGE_SIZE}}; margin: 6mm 5mm; }

p  { display: block !important; margin: 0 !important; padding: 0 !important; line-height: 1.5; }
ol, ul { padding-left: 14pt; margin: 0; }
strong { font-weight: bold; }
em     { font-style: italic; }

/* ── Typography ─────────────────────────────── */
.t-5   { font-size:  5pt; }
.t-6   { font-size:  6pt; }
.t-7   { font-size:  7pt; }
.t-8   { font-size:  8pt; }
.t-9   { font-size:  9pt; }
.t-10  { font-size: 10pt; }
.t-11  { font-size: 11pt; }
.t-12  { font-size: 12pt; }
.t-14  { font-size: 14pt; }

.bold      { font-weight: bold; }
.normal    { font-weight: normal; }
.italic    { font-style: italic; }
.underline { text-decoration: underline; }
.nowrap    { white-space: nowrap; }

.left   { text-align: left;   justify-content: flex-start; }
.center { text-align: center; justify-content: center; }
.right  { text-align: right;  justify-content: flex-end; }

/* ── Borders ─────────────────────────────────── */
.b-all    { border: 1pt solid #000; }
.b-t      { border-top:    1pt solid #000; }
.b-r      { border-right:  1pt solid #000; }
.b-b      { border-bottom: 1pt solid #000; }
.b-l      { border-left:   1pt solid #000; }

.b-none   { border:        none !important; }
.b-t-none { border-top:    none !important; }
.b-r-none { border-right:  none !important; }
.b-b-none { border-bottom: none !important; }
.b-l-none { border-left:   none !important; }

/* ── Spacing ─────────────────────────────────── */
.px-1 { padding-left: 2pt;  padding-right: 2pt;  }
.px-2 { padding-left: 4pt;  padding-right: 4pt;  }
.px-3 { padding-left: 6pt;  padding-right: 6pt;  }
.px-4 { padding-left: 8pt;  padding-right: 8pt;  }
.py-1 { padding-top:  2pt;  padding-bottom: 2pt; }
.py-2 { padding-top:  4pt;  padding-bottom: 4pt; }
.py-3 { padding-top:  6pt;  padding-bottom: 6pt; }
.pt-0  { padding-top: 0;    }
.pt-4  { padding-top: 4pt;  }
.pt-8  { padding-top: 8pt;  }
.pt-40 { padding-top: 40pt; }

/* ── Grid Table System ───────────────────────── */
.pdf-table { display: grid; width: 100%; }
.pdf-table > div {
  display: flex;
  align-items: center;
  padding: 2pt 4pt;
  min-height: 18pt;
  word-break: break-word;
  overflow: hidden;
  line-height: 1.4;
}
.pdf-table > div.blk { display: block; padding: 3pt 4pt; }
.pdf-table > div.col-dir { flex-direction: column; align-items: center; justify-content: center; }

/* ── Column Span Utilities ────────────────────── */
.cs-1 { grid-column: span 1; }
.cs-2 { grid-column: span 2; }
.cs-3 { grid-column: span 3; }
.cs-4 { grid-column: span 4; }
.cs-5 { grid-column: span 5; }
.cs-6 { grid-column: span 6; }
.cs-7 { grid-column: span 7; }
.cs-8 { grid-column: span 8; }

/* ── Absolute Column Start ───────────────────── */
.c1 { grid-column-start: 1; }
.c2 { grid-column-start: 2; }
.c3 { grid-column-start: 3; }
.c4 { grid-column-start: 4; }
.c5 { grid-column-start: 5; }
.c6 { grid-column-start: 6; }
.c7 { grid-column-start: 7; }
.c8 { grid-column-start: 8; }

/* ── Row Span ─────────────────────────────────── */
.rs-2 { grid-row: span 2; }
.rs-3 { grid-row: span 3; }
.rs-4 { grid-row: span 4; }

/* ── Grid Column Definitions ─────────────────── */
.pdf-grid-obr { grid-template-columns: 100pt 181pt 70pt 50pt 65pt 110pt; }
.pdf-g-2 { grid-template-columns: 1fr 1fr; }
.pdf-g-3 { grid-template-columns: 1fr 1fr 1fr; }
.pdf-g-4 { grid-template-columns: 1fr 1fr 1fr 1fr; }

/* ── OBR Semantic Column Shortcuts ───────────── */
.obr-label  { grid-column: 1;     }
.obr-main   { grid-column: 2;     }
.obr-wide   { grid-column: 2 / 4; }
.obr-year   { grid-column: 3;     }
.obr-fpp    { grid-column: 4;     }
.obr-code   { grid-column: 5;     }
.obr-amt    { grid-column: 6;     }
.obr-right  { grid-column: 4 / 7; }
.obr-title  { grid-column: 1 / 4; }
.obr-all    { grid-column: 1 / 7; }

/* ── Page Break ──────────────────────────────── */
.pdf-page {
  position: relative;
  min-height: var(--pdf-page-height);
}

.break-after  {
  break-after: page;
  page-break-after: always;
}
.break-before { page-break-before: always; }
.no-break     { page-break-inside: avoid;  }

@media screen {
  body {
    background: #fff;
  }

  .pdf-page {
    background: #fff;
  }

  .pdf-page.break-after {
    margin-bottom: 12mm;
  }
}

/* ── DV row system ────────────────────────────── */
.dv-row {
  display: flex;
  align-items: stretch;
  border-bottom: 1pt solid #000;
}
.blk { display: block; padding: 3pt 4pt; }

/* ── Print Overrides ────────────────────────── */
@media print {
  * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body { margin: 0; padding: 0; }
}
`,C={a4:{w:794,h:1123,cssSize:`A4`,label:`A4 — 210 × 297 mm`},long:{w:816,h:1248,cssSize:`8.5in 13in`,label:`Long — 8.5 × 13 in`},landscape:{w:1248,h:816,cssSize:`13in 8.5in`,label:`Long Landscape — 13 × 8.5 in`},dtr:{w:302,h:794,cssSize:`80mm 210mm`,label:`DTR Card — 8 × 21 cm`}},w={a4:`calc(210mm - 10mm)`,long:`calc(8.5in - 10mm)`,landscape:`calc(13in - 10mm)`,dtr:`calc(80mm - 10mm)`},T={a4:`calc(297mm - 12mm)`,long:`calc(13in - 12mm)`,landscape:`calc(8.5in - 12mm)`,dtr:`calc(210mm - 12mm)`},E=(e=`a4`)=>{let t=C[e]?.cssSize??C.a4.cssSize,n=w[e]??w.a4,r=T[e]??T.a4;return S.replace(`{{PAGE_SIZE}}`,t).replace(`{{BODY_MIN_WIDTH}}`,n).replace(`{{PAGE_HEIGHT}}`,r)};E(`a4`);var D=e({default:()=>I}),O={class:`ios-nav-title`},k={class:`flex items-center justify-between px-4 py-2 bg-[#f2f2f7] dark:bg-[#1e242b] border-b border-[#e5e5ea] dark:border-white/10`},A={class:`flex items-center gap-1.5`},ee=[`disabled`],te={class:`text-xs font-medium text-gray-600 dark:text-gray-400 w-12 text-center`},ne=[`disabled`],j={class:`flex items-center gap-2`},M=[`value`],N=[`value`],P={key:1,class:`text-xs text-gray-400 dark:text-gray-500 hidden sm:block`},F=[`srcdoc`],I={__name:`PdfPreviewModal`,props:{show:{type:Boolean,required:!0},htmlDoc:{type:String,default:``},paperSize:{type:String,default:`a4`,validator:e=>Object.keys(C).includes(e)},title:{type:String,default:`Document Preview`},paperSizeOptions:{type:Array,default:()=>[]},onExcel:{type:Function,default:null}},emits:[`update:show`,`update:paper-size`],setup(e,{emit:S}){let w=e,T=S,E=g(()=>C[w.paperSize]??C.a4),D=g(()=>E.value.w),I=g(()=>E.value.h),L=g(()=>E.value.label),R=g(()=>D.value+64+`px`),z=_(null),B=_(null),V=_(null),H=_(I.value);s(()=>[w.htmlDoc,w.paperSize],()=>{H.value=I.value});let U=_(100),W=g(()=>U.value/100),G=g(()=>({width:D.value+`px`,height:H.value+`px`,transformOrigin:`top left`,transform:`scale(${W.value})`,boxShadow:`0 4px 24px rgba(0,0,0,0.25)`,background:`#fff`})),K=g(()=>({width:Math.round(D.value*W.value)+`px`,height:Math.round(H.value*W.value)+`px`,position:`relative`})),q=()=>{U.value=Math.min(150,U.value+10)},J=()=>{U.value=Math.max(40,U.value-10)},Y=()=>{if(!B.value)return;let e=B.value.clientWidth-48,t=Math.floor(e/D.value*100);U.value=Math.max(40,Math.min(150,t))},X=_({x:0,y:0}),Z=_(null),re=g(()=>({transform:`translate(${X.value.x}px, ${X.value.y}px)`}));function ie(){X.value={x:0,y:0},Z.value=null}function ae(e){e.target.closest(`button`)||(Z.value={x:e.clientX-X.value.x,y:e.clientY-X.value.y},document.addEventListener(`pointermove`,Q),document.addEventListener(`pointerup`,$))}function Q(e){Z.value&&(X.value={x:e.clientX-Z.value.x,y:e.clientY-Z.value.y})}function $(){Z.value=null,document.removeEventListener(`pointermove`,Q),document.removeEventListener(`pointerup`,$)}s(()=>w.show,e=>{e&&(ie(),x(()=>Y()))}),t(()=>{window.addEventListener(`resize`,Y)}),a(()=>{window.removeEventListener(`resize`,Y),document.removeEventListener(`pointermove`,Q),document.removeEventListener(`pointerup`,$)});let oe=()=>{let e=V.value?.contentDocument;if(e){let t=e.documentElement?.scrollHeight||e.body?.scrollHeight;t&&t>0&&(H.value=t)}},se=()=>{let e=V.value?.contentWindow;e&&(e.focus(),e.print())};return(t,a)=>{let s=r(`AppIcon`),g=r(`Dialog`),_=i(`tooltip`);return p(),c(g,{visible:e.show,"onUpdate:visible":a[3]||=e=>T(`update:show`,e),modal:``,pt:{root:{class:`ios-dialog-root`},mask:{class:`ios-dialog-mask`}}},{container:n(()=>[y(`div`,{ref_key:`elModal`,ref:z,class:`ios-modal`,style:h([re.value,{width:`95vw`,maxWidth:R.value,maxHeight:`97vh`,display:`flex`,flexDirection:`column`}])},[y(`div`,{class:`ios-nav-bar`,onPointerdown:ae},[y(`button`,{class:`ios-nav-btn ios-nav-cancel`,onClick:a[0]||=e=>T(`update:show`,!1)},[l(s,{name:`X`})]),y(`span`,O,d(e.title),1),e.onExcel?o((p(),b(`button`,{key:0,onClick:a[1]||=(...t)=>e.onExcel&&e.onExcel(...t),class:`ios-nav-btn`,style:{right:`58px`}},[l(s,{name:`FileSpreadsheet`,size:20,class:`text-purple-400`})])),[[_,`Export Excel`,void 0,{bottom:!0}]]):m(``,!0),o((p(),b(`button`,{class:`ios-nav-btn ios-nav-action`,onClick:se},[l(s,{name:`Printer`,size:20,class:`text-emerald-400`})])),[[_,`Print or Save Document`,void 0,{right:!0}]])],32),y(`div`,k,[y(`div`,A,[y(`button`,{onClick:J,class:`w-7 h-7 rounded-xl flex items-center justify-center bg-white dark:bg-[#2a3040] border border-[#e5e5ea] dark:border-white/10 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-[#343d4e] transition-colors disabled:opacity-40`,disabled:U.value<=40},[l(s,{name:`Minus`,size:10})],8,ee),y(`span`,te,d(U.value)+`% `,1),y(`button`,{onClick:q,class:`w-7 h-7 rounded-xl flex items-center justify-center bg-white dark:bg-[#2a3040] border border-[#e5e5ea] dark:border-white/10 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-[#343d4e] transition-colors disabled:opacity-40`,disabled:U.value>=150},[l(s,{name:`Plus`,size:10})],8,ne),y(`button`,{onClick:Y,class:`ml-1 px-2 h-7 rounded-xl flex items-center justify-center gap-1 bg-white dark:bg-[#2a3040] border border-[#e5e5ea] dark:border-white/10 text-xs text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-[#343d4e] transition-colors`},[l(s,{name:`Expand`,size:10}),a[4]||=u(` Fit `,-1)])]),y(`div`,j,[e.paperSizeOptions.length?(p(),b(v,{key:0},[a[5]||=y(`label`,{class:`text-xs font-medium text-gray-600 dark:text-gray-400`},`Paper size`,-1),y(`select`,{value:e.paperSize,onChange:a[2]||=e=>T(`update:paper-size`,e.target.value),class:`h-7 px-2 rounded-xl bg-white dark:bg-[#2a3040] border border-[#e5e5ea] dark:border-white/10 text-xs text-gray-600 dark:text-gray-300`},[(p(!0),b(v,null,f(e.paperSizeOptions,e=>(p(),b(`option`,{key:e.value,value:e.value},d(e.label),9,N))),128))],40,M)],64)):(p(),b(`span`,P,d(L.value),1))])]),y(`div`,{ref_key:`scrollArea`,ref:B,class:`overflow-auto`,style:{flex:`1`,"min-height":`0`,padding:`16px 0`,background:`#fff`}},[y(`div`,{style:h(K.value),class:`mx-auto`},[y(`iframe`,{ref_key:`iframeEl`,ref:V,srcdoc:e.htmlDoc,scrolling:`no`,style:h([{border:`none`,display:`block`},G.value]),onLoad:oe},null,44,F)],4)],512)],4)]),_:1},8,[`visible`])}}};export{I as n,E as r,D as t};