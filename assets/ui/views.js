(function(){"use strict";const t=e=>String(e??"").replace(/[&<>"']/g,r=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[r]),n=e=>`<i data-lucide="${e}" aria-hidden="true"></i>`,f=e=>typeof window.folioPaper=="function"?window.folioPaper(e):"",i=e=>{const r=[];for(let o=0;o<e.length;o+=1){const p=e[o];let s=p;for(;o+1<e.length&&e[o+1]===s+1;)s=e[++o];r.push(p===s?String(p):`${p}–${s}`)}return r.join(", ")};window.folioFlowEmpty=function(){return`<div class="flow-entry">
      <div class="flow-drop-zone" data-dropzone="files">
        <div class="flow-entry-art" aria-hidden="true">
          <span class="flow-art-floor"></span>
          <span class="flow-art-paper flow-art-back"><img class="folio-sheet" src="../assets/ui/upload-back.webp" alt="" draggable="false"></span>
          <span class="flow-art-paper flow-art-front"><img class="folio-sheet" src="../assets/ui/upload-front.webp" alt="" draggable="false"></span>
        </div>
        <div class="flow-entry-content">
          <h1>Merge PDF files</h1>
          <p class="flow-entry-description">Combine documents into one PDF.<br>Choose the order, down to the page.</p>
          <button type="button" class="primary-button flow-add-primary" data-act="add-file">${n("plus")}Add PDF files</button>
          <p class="flow-drop-caption">or drop your PDFs here</p>
        </div>
      </div>
    </div>`},window.folioFlowFiles=function({sources:e=[],pages:r=[],customOrder:o=!1,canUndo:p=!1,busy:s=!1}={}){const w=e.map((a,u)=>{const d=[];r.forEach((F,D)=>{F.sourceId===a.id&&d.push(D+1)});const c=Number.isFinite(a.remaining)?a.remaining:d.length,l=Number.isFinite(a.total)?a.total:c,g=a.status==="checking",$=a.status==="error",h=a.status==="password",v=a.status==="compatibility",m=a.status==="form-copy",y=c===l?`${l} ${l===1?"page":"pages"}`:`${c} of ${l} pages included`,k=d.length?`${d.length===1?"Page":"Pages"} ${i(d)} in your PDF`:"No pages in your PDF",P=s||a.status!=="ready"||o||e.length<2,b=[];return a.canRestorePages&&b.push(`<button type="button" data-act="restore-source-pages" data-id="${t(a.id)}" aria-label="Restore all pages in ${t(a.file)}" ${s?"disabled":""}>${n("rotate-ccw")}Restore all pages</button>`),a.canRestoreOrder&&b.push(`<button type="button" data-act="restore-source-order" data-id="${t(a.id)}" aria-label="Restore original page order in ${t(a.file)}" ${s?"disabled":""}>${n("list-restart")}Restore page order</button>`),`<div class="file-card flow-file-row" data-id="${t(a.id)}">
        <button type="button" class="drag-handle flow-file-grip" data-act="move-file-dialog" data-id="${t(a.id)}" aria-label="Move ${t(a.file)}" ${P?"disabled":""}>${n("grip-vertical")}</button>
        <span class="flow-file-cover" aria-hidden="true">${f(a.art)}</span>
        <div class="flow-file-details">
          <span class="flow-file-number">${o?"SOURCE":"FILE"} ${String(u+1).padStart(2,"0")}</span>
          <strong class="flow-file-name">${t(a.file)}</strong>
          <span class="flow-file-count">${g?t(a.processing||"Checking PDF…"):$?"Could not open this PDF":h?"Password protected":v||m?"Choose how to import this file":y}</span>
          <span class="flow-file-position${$?" pick-file-error":""}">${$||h||v||m?t(a.error):g?"":t(k)}</span>
        </div>
        <button type="button" class="icon-button flow-file-remove" data-act="delete-file" data-id="${t(a.id)}" aria-label="Remove ${t(a.file)}" ${s?"disabled":""}>${n("trash-2")}</button>
        ${h?`<form class="import-choice" data-unlock="${t(a.id)}"><label for="pass-${t(a.id)}">Document password</label><div class="unlock-controls"><input type="password" id="pass-${t(a.id)}" data-focus="pass-${t(a.id)}" autocomplete="off" spellcheck="false" required><button class="secondary-button" type="submit">Unlock PDF</button></div></form>`:""}
        ${m?`<div class="import-choice"><p>Keep the displayed form values as fixed page content. The downloaded copy will have read-only values.</p><button type="button" class="secondary-button" data-act="fix-form" data-id="${t(a.id)}">Use fixed values</button></div>`:""}
        ${v?`<div class="import-choice"><p>Import the visible pages as images. Text selection, interactive fields, links, attachments and digital signatures are omitted from this copy.</p><button type="button" class="secondary-button" data-act="visual-copy" data-id="${t(a.id)}">Use page images</button></div>`:""}
        ${b.length?`<div class="next-file-repair" aria-label="Restore pages in ${t(a.file)}">${b.join("")}</div>`:""}
      </div>`}).join("");return`<section class="flow-files" aria-label="PDF files in this collection">
      ${o?`<div class="flow-files-intro is-custom-order"><span>Pages are in a custom order. Group them by file to move whole PDFs.</span><button type="button" class="flow-order-reset" data-act="reset-order" ${s?"disabled":""}>Group by file</button></div>`:""}
      <div class="files-list flow-file-list" aria-label="Ordered source files">${w}</div>
    </section>`}})(),(()=>{const t=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),n=i=>'<i data-lucide="'+i+'" aria-hidden="true"></i>',f=(i,e)=>i+" "+e+(i===1?"":"s");window.folioFlowReady=({filename:i,count:e,kind:r,items:o,returnView:p,assemblyCount:s=e})=>{const w=new Set(o.filter(l=>!l.generated).map(l=>l.sourceId)).size,a=r==="selection"?"Selected pages are ready":"Your page is ready",u=o[0],d=p==="files"?"files":"pages",c=o.slice(0,8);return`<div class="flow-result">
      <button class="text-button flow-back" data-act="back-${d}" type="button">${n("arrow-left")}${d==="files"?"Back to "+d:"Back to all "+f(s,"page")}</button>
      <div class="flow-ready-hero">
        <div class="flow-ready-art" aria-hidden="true"><div class="flow-bound-book">${window.folioPaper(u.art)}<span class="flow-book-edge"></span></div><span class="flow-ready-mark">${n("check")}</span></div>
        <div class="flow-ready-copy">
          <h1>${a}</h1><p class="flow-ready-meta"><strong>${t(i)}</strong><span>·</span>${f(e,"page")}${w?`<span>·</span>${f(w,"source file")}`:""}</p>
          <button type="button" class="primary-button flow-download" data-act="download">${n("download")}Download PDF</button>
        </div>
      </div>
      <div class="flow-output-order"><h2>Page order</h2><ol>${c.map((l,g)=>`<li><span class="flow-proof-sheet" aria-hidden="true">${window.folioPaper(l.art)}</span><span class="flow-proof-meta"><b>${String(g+1).padStart(2,"0")}</b><small>${l.generated?"Blank page":`${t(l.file.replace(/\.pdf$/i,""))} · ${Number(l.original)}`}</small></span></li>`).join("")}${o.length>c.length?`<li class="flow-overflow">+${o.length-c.length}</li>`:""}</ol></div>
    </div>`}})();
