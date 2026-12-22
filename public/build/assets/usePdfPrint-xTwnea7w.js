import{r as e}from"./runtime-dom.esm-bundler-CHpC2xaF.js";import{t}from"./safeHtml-BofcksxU.js";import{r as n}from"./PdfPreviewModal-CwsKROHx.js";function r(n,r={}){let i=document.createElement(`div`),a=e(n,r);a.directive(`safe-html`,t),a.mount(i);let o=i.innerHTML;return a.unmount(),o}function i(){let e=(e,t=`Document`,r=`a4`)=>`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${t}</title>
  <style>${n(r)}</style>
</head>
<body>${e}</body>
</html>`;return{buildHtmlDoc:e,printHtml:(t,n=`Document`,r=`a4`)=>{let i=window.open(``,`_blank`);if(!i){alert(`Pop-up blocked. Please allow pop-ups for this site and try again.`);return}i.document.write(e(t,n,r)),i.document.close(),i.onload=()=>{i.focus(),i.print()},setTimeout(()=>{i&&!i.closed&&(i.focus(),i.print())},800)}}}export{i as n,r as t};