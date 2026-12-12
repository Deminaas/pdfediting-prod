(function(){"use strict";const n=t=>String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),i=t=>`<i data-lucide="${t}" aria-hidden="true"></i>`,o=new Intl.NumberFormat("en",{maximumFractionDigits:1}),l=new Intl.DateTimeFormat("en",{month:"short",day:"numeric",year:"numeric"}),u=new Intl.DateTimeFormat("en",{hour:"numeric",minute:"2-digit"});function r(t){const e="<bdi>"+n(t)+"</bdi>";return t.length<48||!matchMedia("(max-width:640px), (pointer:coarse) and (max-width:950px)").matches?e:'<button type="button" class="expand-name" data-act="toggle-filename" aria-expanded="false">'+e+i("chevron-down")+"</button>"}function m(t){return!Number.isFinite(t)||t<0?"":t>=1e9?`${o.format(t/1e9)} GB`:t>=1e6?`${o.format(t/1e6)} MB`:t>=1e3?`${o.format(t/1e3)} KB`:`${t} B`}function d(t){const e=new Date(t);if(!Number.isFinite(e.getTime()))return"";const a=e.toDateString()===new Date().toDateString()?"Today":l.format(e);return`<time datetime="${e.toISOString()}">${a}, ${u.format(e)}</time>`}function s(t){const e=n(t.id),a=n(t.name),p=/^data:image\/(png|jpeg|webp);base64,/i.test(t.thumbnail??"")?`<img src="${n(t.thumbnail)}" loading="lazy" decoding="async" alt="">`:i("file-text"),f=[[Number.isInteger(t.pageCount)?`${t.pageCount} ${t.pageCount===1?"page":"pages"}`:"",m(t.size)].filter(Boolean).join(" · "),d(t.createdAt),t.sessionOnly?"This tab only":""].filter(Boolean);return`<li class="document-library-row" data-document-id="${e}">
      <span class="document-library-cover" aria-hidden="true">${p}</span>
      <div class="document-library-info">
        <h3>${r(t.name)}</h3>
        <p class="document-library-meta">${f.map(h=>`<span>${h}</span>`).join("")}</p>
      </div>
      <div class="document-library-actions">
        <button type="button" class="document-download" data-act="download-document" data-id="${e}" aria-label="Download ${a}">${i("download")}Download</button>
        <button type="button" data-act="edit-document" data-id="${e}" aria-label="Edit ${a}">Edit</button>
        ${t.pageCount>1&&window.pdfHandoff?`<button type="button" data-split-document="${e}" data-name="${a}" aria-label="Split ${a} in a new tab" title="Split this PDF in a new tab">Split</button>`:""}
      </div>
      <button class="icon-button document-remove" type="button" data-act="remove-document" data-id="${e}" aria-label="Remove ${a} from this browser" title="Remove from this browser">${i("trash-2")}</button>
    </li>`}function c(t){return t.length?`<section class="document-library" aria-labelledby="document-library-title">
      <header class="document-library-heading">
        <h2 id="document-library-title" tabindex="-1">Your documents</h2>
        <span>In this browser</span>
      </header>
      <ul class="document-library-list">${t.map(s).join("")}</ul>
    </section>`:""}function b(t){return`<label class="document-name-label" for="output-name">File name</label>
    <div class="document-name-control">
      <label class="document-name-field">
        <input type="text" id="output-name" data-output-name data-focus="output-name" aria-label="PDF file name" value="${n(t)}" placeholder="Document" autocomplete="off" spellcheck="false" autocapitalize="off">
        <span class="document-name-suffix" aria-hidden="true">.pdf</span>
      </label>
      <button type="button" class="document-name-clear" data-act="clear-output-name" aria-label="Clear file name">${i("x")}</button>
    </div>`}window.folioDocumentLibraryView={list:c,nameField:b,fileName:r}})();
