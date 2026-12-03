(function(){"use strict";const e=t=>String(t??"").replace(/[&<>"']/g,r=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[r]),l=t=>`<i data-lucide="${t}" aria-hidden="true"></i>`,f=t=>typeof window.folioPaper=="function"?window.folioPaper(t):"",n=t=>{const r=[];for(let o=0;o<t.length;o+=1){const p=t[o];let i=p;for(;o+1<t.length&&t[o+1]===i+1;)i=t[++o];r.push(p===i?String(p):`${p}–${i}`)}return r.join(", ")};window.folioFlowEmpty=function(t){return`<div class="flow-entry">
      ${t?`<p class="download-confirmation" id="download-confirmation" role="status">
        ${l("check")}<span>Download started for <a href="${e(t.url)}" download="${e(t.name)}" aria-label="Download ${e(t.name)} again">${e(t.name)}</a>.</span>
      </p>`:""}
      <div class="flow-drop-zone" data-dropzone="files">
        <div class="flow-entry-art" aria-hidden="true">
          <span class="flow-art-floor"></span>
          <span class="flow-art-paper flow-art-back"><img class="folio-sheet" src="../assets/ui/upload-back.webp" alt="" draggable="false"></span>
          <span class="flow-art-paper flow-art-front"><img class="folio-sheet" src="../assets/ui/upload-front.webp" alt="" draggable="false"></span>
        </div>
        <div class="flow-entry-content">
          <h1>Merge PDF files</h1>
          <p class="flow-entry-description">Combine documents into one PDF.<br>Choose the order, down to the page.</p>
          <button type="button" class="primary-button flow-add-primary" data-act="add-file"${t?' aria-describedby="download-confirmation"':""}>${l("plus")}Add PDF files</button>
          <p class="flow-drop-caption">or drop your PDFs here</p>
        </div>
      </div>
    </div>`},window.folioFlowFiles=function({sources:t=[],pages:r=[],customOrder:o=!1,canUndo:p=!1,busy:i=!1}={}){const w=t.map((a,u)=>{const d=[];r.forEach((F,D)=>{F.sourceId===a.id&&d.push(D+1)});const c=Number.isFinite(a.remaining)?a.remaining:d.length,s=Number.isFinite(a.total)?a.total:c,b=a.status==="checking",$=a.status==="error",h=a.status==="password",v=a.status==="compatibility",m=a.status==="form-copy",y=c===s?`${s} ${s===1?"page":"pages"}`:`${c} of ${s} pages included`,k=d.length?`${d.length===1?"Page":"Pages"} ${n(d)} in your PDF`:"No pages in your PDF",P=i||a.status!=="ready"||o||t.length<2,g=[];return a.canRestorePages&&g.push(`<button type="button" data-act="restore-source-pages" data-id="${e(a.id)}" aria-label="Restore all pages in ${e(a.file)}" ${i?"disabled":""}>${l("rotate-ccw")}Restore all pages</button>`),a.canRestoreOrder&&g.push(`<button type="button" data-act="restore-source-order" data-id="${e(a.id)}" aria-label="Restore original page order in ${e(a.file)}" ${i?"disabled":""}>${l("list-restart")}Restore page order</button>`),`<div class="file-card flow-file-row" data-id="${e(a.id)}">
        <button type="button" class="drag-handle flow-file-grip" data-act="move-file-dialog" data-id="${e(a.id)}" aria-label="Move ${e(a.file)}" ${P?"disabled":""}>${l("grip-vertical")}</button>
        <span class="flow-file-cover" aria-hidden="true">${f(a.art)}</span>
        <div class="flow-file-details">
          <span class="flow-file-number">${o?"SOURCE":"FILE"} ${String(u+1).padStart(2,"0")}</span>
          <strong class="flow-file-name">${e(a.file)}</strong>
          <span class="flow-file-count">${b?e(a.processing||"Checking PDF…"):$?"Could not open this PDF":h?"Password protected":v||m?"Choose how to import this file":y}</span>
          <span class="flow-file-position${$?" pick-file-error":""}">${$||h||v||m?e(a.error):b?"":e(k)}</span>
        </div>
        <button type="button" class="icon-button flow-file-remove" data-act="delete-file" data-id="${e(a.id)}" aria-label="Remove ${e(a.file)}" ${i?"disabled":""}>${l("trash-2")}</button>
        ${h?`<form class="import-choice" data-unlock="${e(a.id)}"><label for="pass-${e(a.id)}">Document password</label><div class="unlock-controls"><input type="password" id="pass-${e(a.id)}" data-focus="pass-${e(a.id)}" autocomplete="off" spellcheck="false" required><button class="secondary-button" type="submit">Unlock PDF</button></div></form>`:""}
        ${m?`<div class="import-choice"><p>Keep the displayed form values as fixed page content. The downloaded copy will have read-only values.</p><button type="button" class="secondary-button" data-act="fix-form" data-id="${e(a.id)}">Use fixed values</button></div>`:""}
        ${v?`<div class="import-choice"><p>Import the visible pages as images. Text selection, interactive fields, links, attachments and digital signatures are omitted from this copy.</p><button type="button" class="secondary-button" data-act="visual-copy" data-id="${e(a.id)}">Use page images</button></div>`:""}
        ${g.length?`<div class="next-file-repair" aria-label="Restore pages in ${e(a.file)}">${g.join("")}</div>`:""}
      </div>`}).join("");return`<section class="flow-files" aria-label="PDF files in this collection">
      ${o?`<div class="flow-files-intro is-custom-order"><span>Pages are in a custom order. Group them by file to move whole PDFs.</span><button type="button" class="flow-order-reset" data-act="reset-order" ${i?"disabled":""}>Group by file</button></div>`:""}
      <div class="files-list flow-file-list" aria-label="Ordered source files">${w}</div>
    </section>`}})(),(()=>{const e=n=>String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),l=n=>'<i data-lucide="'+n+'" aria-hidden="true"></i>',f=(n,t)=>n+" "+t+(n===1?"":"s");window.folioFlowReady=({filename:n,count:t,kind:r,items:o,returnView:p,assemblyCount:i=t})=>{const w=new Set(o.filter(s=>!s.generated).map(s=>s.sourceId)).size,a=r==="selection"?"Selected pages are ready":"Your page is ready",u=o[0],d=p==="files"?"files":"pages",c=o.slice(0,8);return`<div class="flow-result">
      <button class="text-button flow-back" data-act="back-${d}" type="button">${l("arrow-left")}${d==="files"?"Back to "+d:"Back to all "+f(i,"page")}</button>
      <div class="flow-ready-hero">
        <div class="flow-ready-art" aria-hidden="true"><div class="flow-bound-book">${window.folioPaper(u.art)}<span class="flow-book-edge"></span></div><span class="flow-ready-mark">${l("check")}</span></div>
        <div class="flow-ready-copy">
          <h1>${a}</h1><p class="flow-ready-meta"><strong>${e(n)}</strong><span>·</span>${f(t,"page")}${w?`<span>·</span>${f(w,"source file")}`:""}</p>
          <button type="button" class="primary-button flow-download" data-act="download">${l("download")}Download PDF</button>
        </div>
      </div>
      <div class="flow-output-order"><h2>Page order</h2><ol>${c.map((s,b)=>`<li><span class="flow-proof-sheet" aria-hidden="true">${window.folioPaper(s.art)}</span><span class="flow-proof-meta"><b>${String(b+1).padStart(2,"0")}</b><small>${s.generated?"Blank page":`${e(s.file.replace(/\.pdf$/i,""))} · ${Number(s.original)}`}</small></span></li>`).join("")}${o.length>c.length?`<li class="flow-overflow">+${o.length-c.length}</li>`:""}</ol></div>
    </div>`}})();
