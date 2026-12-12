(function(){"use strict";const t=e=>String(e??"").replace(/[&<>"']/g,d=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[d]),s=e=>`<i data-lucide="${e}" aria-hidden="true"></i>`,g=e=>typeof window.folioPaper=="function"?window.folioPaper(e):"",n=e=>{const d=[];for(let l=0;l<e.length;l+=1){const f=e[l];let o=f;for(;l+1<e.length&&e[l+1]===o+1;)o=e[++l];d.push(f===o?String(f):`${f}–${o}`)}return d.join(", ")};window.folioFlowEmpty=function(){return`<div class="flow-entry">
      <div class="flow-drop-zone" data-dropzone="files">
        <div class="flow-entry-art" aria-hidden="true">
          <span class="flow-art-floor"></span>
          <span class="flow-art-paper flow-art-back"><img class="folio-sheet" src="../assets/ui/upload-back.webp" alt="" draggable="false"></span>
          <span class="flow-art-paper flow-art-front"><img class="folio-sheet" src="../assets/ui/upload-front.webp" alt="" draggable="false"></span>
        </div>
        <div class="flow-entry-content">
          <h1>Merge PDF files</h1>
          <p class="flow-entry-description">Put files and pages in order.<br>Download them as one PDF.</p>
          <button type="button" class="primary-button flow-add-primary" data-act="add-file">${s("plus")}Add PDF files</button>
          ${document.getElementById("folio-merge").dataset.task?"":'<button type="button" class="try-sample">Try sample PDFs</button>'}
          <p class="flow-drop-caption">or drop your PDFs here</p>
        </div>
      </div>
    </div>`},window.folioFlowFiles=function({sources:e=[],pages:d=[],customOrder:l=!1,canUndo:f=!1,busy:o=!1,navigable:u=!1}={}){const h=e.map((a,y)=>{const r=[];d.forEach((I,N)=>{I.sourceId===a.id&&r.push(N+1)});const p=Number.isFinite(a.remaining)?a.remaining:r.length,c=Number.isFinite(a.total)?a.total:p,i=a.status==="checking",b=a.status==="error",v=a.status==="password",P=a.status==="compatibility",k=a.status==="form-copy",R=p===c?`${c} ${c===1?"page":"pages"}`:`${p} of ${c} pages included`,w=r.length?`${r.length===1?"Page":"Pages"} ${n(r)}`:"No pages included",F=u&&p>0&&a.status==="ready",m=F&&e.length>1&&!l&&w.length<=18,D=i?a.processing||"Checking PDF…":b?"Could not open this PDF":v?"Password protected":P||k?"Choose how to import this file":"",x=w.length>64?`<details class="file-ranges"><summary>Show positions in PDF</summary>${t(w)}</details>`:`<span class="flow-file-position">${t(w)}</span>`,S=o||a.status!=="ready"||l||e.length<2,$=[];return a.canRestorePages&&$.push(`<button type="button" data-act="restore-source-pages" data-id="${t(a.id)}" aria-label="Restore all pages in ${t(a.file)}" ${o?"disabled":""}>${s("rotate-ccw")}Restore all pages</button>`),a.canRestoreOrder&&$.push(`<button type="button" data-act="restore-source-order" data-id="${t(a.id)}" aria-label="Restore original page order in ${t(a.file)}" ${o?"disabled":""}>${s("list-restart")}Restore page order</button>`),`<div class="file-card flow-file-row" data-id="${t(a.id)}">
        <button type="button" class="drag-handle flow-file-grip" data-act="move-file-dialog" data-id="${t(a.id)}" aria-label="Move ${t(a.file)}" ${S?"disabled":""}>${s("grip-vertical")}</button>
        <span class="flow-file-cover" aria-hidden="true">${g(a.art)}</span>
        <div class="flow-file-details">
          <strong class="flow-file-name">${window.folioDocumentLibraryView.fileName(a.file)}</strong>
          <div class="flow-file-meta">
            ${D?`<span>${t(D)}</span>${!i&&a.error?`<span class="flow-file-note${b?" pick-file-error":""}">${t(a.error)}</span>`:""}`:`<span class="flow-file-count">${R}</span>${!m&&r.length&&(e.length>1||l)?x:""}`}
          </div>
        </div>
        ${F?`<button type="button" class="file-pages-link" data-act="source-pages" data-id="${t(a.id)}" aria-label="View pages in ${t(a.file)}${m?", "+t(w)+" in your PDF":""}" ${o?"disabled":""}>${m?t(w):"View pages"}${s("arrow-right")}</button>`:""}
        <button type="button" class="icon-button flow-file-remove" data-act="delete-file" data-id="${t(a.id)}" aria-label="Remove ${t(a.file)}" ${o?"disabled":""}>${s("trash-2")}</button>
        ${v?`<form class="import-choice" data-unlock="${t(a.id)}"><label for="pass-${t(a.id)}">Document password</label><p>Downloaded copies will open without a password.</p><div class="unlock-controls"><input type="password" id="pass-${t(a.id)}" data-focus="pass-${t(a.id)}" autocomplete="off" spellcheck="false" required><button class="secondary-button" type="submit">Unlock PDF</button></div></form>`:""}
        ${k?`<div class="import-choice"><p>Keep the displayed form values as fixed page content. The downloaded copy will have read-only values.</p><button type="button" class="secondary-button" data-act="fix-form" data-id="${t(a.id)}">Use fixed values</button></div>`:""}
        ${P?`<div class="import-choice"><p>Import the visible pages as images. Text selection, interactive fields, links, attachments and digital signatures are omitted from this copy.</p><button type="button" class="secondary-button" data-act="visual-copy" data-id="${t(a.id)}">Use page images</button></div>`:""}
        ${$.length?`<div class="next-file-repair" aria-label="Restore pages in ${t(a.file)}">${$.join("")}</div>`:""}
      </div>`}).join("");return`<section class="flow-files" aria-label="PDF files in this collection">
      ${l?`<div class="flow-files-intro is-custom-order"><span>Pages are in a custom order. Group them by file to move whole PDFs.</span><button type="button" class="flow-order-reset" data-act="reset-order" ${o?"disabled":""}>Group by file</button></div>`:""}
      <div class="files-list flow-file-list" aria-label="Ordered source files">${h}</div>
    </section>`}})(),(()=>{const t=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),s=n=>'<i data-lucide="'+n+'" aria-hidden="true"></i>',g=(n,e)=>n+" "+e+(n===1?"":"s");window.folioFlowReady=({filename:n,count:e,kind:d,items:l,returnView:f,assemblyCount:o=e,notice:u="",sample:h=!1})=>{const a=new Set(l.filter(i=>!i.generated).map(i=>i.sourceId)).size,y=d==="selection"?"Selected pages are ready":"Your page is ready",r=l[0],p=f==="files"?"files":"pages",c=l.slice(0,8);return`<div class="flow-result">
      <button class="text-button flow-back" data-act="back-${p}" type="button">${s("arrow-left")}${p==="files"?"Back to "+p:"Back to all "+g(o,"page")}</button>
      <div class="flow-ready-hero">
        <div class="flow-ready-art" aria-hidden="true"><div class="flow-bound-book">${window.folioPaper(r.art)}<span class="flow-book-edge"></span></div><span class="flow-ready-mark">${s("check")}</span></div>
        <div class="flow-ready-copy">
          <h1>${y}</h1>
          <p class="flow-ready-name"><bdi>${t(n)}</bdi></p>
          <p class="flow-ready-meta">${h?"Sample PDF · ":""}${g(e,"page")}${a?` · ${g(a,"source file")}`:""}</p>
          ${u}
          <button type="button" class="primary-button flow-download" data-act="download">${s("download")}Download PDF</button>
        </div>
      </div>
      <div class="flow-output-order"><h2>${e===1?"Source page":"Page order"}</h2><ol>${c.map((i,b)=>`<li><span class="flow-proof-sheet" aria-hidden="true">${window.folioPaper(i.art)}</span><span class="flow-proof-meta"><b>${i.generated?"Blank page":`<bdi>${t(i.file)}</bdi>`}</b><small>${e>1?"Page "+(b+1):""}${i.generated?"":(e>1?" · ":"")+"Original "+Number(i.original)}</small></span></li>`).join("")}${l.length>c.length?`<li class="flow-overflow">+${l.length-c.length} more</li>`:""}</ol></div>
    </div>`}})();
