(function(){"use strict";const n=t=>String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),i=t=>`<i data-lucide="${t}" aria-hidden="true"></i>`,o=new Intl.NumberFormat("en",{maximumFractionDigits:1}),r=new Intl.DateTimeFormat("en",{month:"short",day:"numeric",year:"numeric"}),l=new Intl.DateTimeFormat("en",{hour:"numeric",minute:"2-digit"});function u(t){return!Number.isFinite(t)||t<0?"":t>=1e9?`${o.format(t/1e9)} GB`:t>=1e6?`${o.format(t/1e6)} MB`:t>=1e3?`${o.format(t/1e3)} KB`:`${t} B`}function m(t){const e=new Date(t);if(!Number.isFinite(e.getTime()))return"";const a=e.toDateString()===new Date().toDateString()?"Today":r.format(e);return`<time datetime="${e.toISOString()}">${a}, ${l.format(e)}</time>`}function s(t){const e=n(t.id),a=n(t.name),b=/^data:image\/(png|jpeg|webp);base64,/i.test(t.thumbnail??"")?`<img src="${n(t.thumbnail)}" loading="lazy" decoding="async" alt="">`:i("file-text"),p=[Number.isInteger(t.pageCount)?`${t.pageCount} ${t.pageCount===1?"page":"pages"}`:"",u(t.size),m(t.createdAt),t.sessionOnly?"This tab only":""].filter(Boolean);return`<li class="document-library-row" data-document-id="${e}">
      <span class="document-library-cover" aria-hidden="true">${b}</span>
      <div class="document-library-info">
        <h3><bdi>${a}</bdi></h3>
        <p class="document-library-meta">${p.map(f=>`<span>${f}</span>`).join('<span aria-hidden="true">·</span>')}</p>
      </div>
      <div class="document-library-actions">
        <button type="button" class="document-download" data-act="download-document" data-id="${e}" aria-label="Download ${a}">${i("download")}Download</button>
        <button type="button" data-act="edit-document" data-id="${e}" aria-label="Edit ${a}">Edit</button>
      </div>
      <button class="icon-button document-remove" type="button" data-act="remove-document" data-id="${e}" aria-label="Remove ${a} from this browser" title="Remove from this browser">${i("trash-2")}</button>
    </li>`}function d(t){return t.length?`<section class="document-library" aria-labelledby="document-library-title">
      <header class="document-library-heading">
        <h2 id="document-library-title" tabindex="-1">Your documents</h2>
        <span>In this browser</span>
      </header>
      <ul class="document-library-list">${t.map(s).join("")}</ul>
    </section>`:""}function c(t){return`<div class="document-name-control">
      <label class="document-name-field">
        <span class="document-name-label">File name</span>
        <input type="text" data-output-name data-focus="output-name" aria-label="PDF file name" value="${n(t)}" placeholder="Document" autocomplete="off" spellcheck="false" autocapitalize="off">
        <span class="document-name-suffix" aria-hidden="true">.pdf</span>
      </label>
      <button type="button" class="document-name-clear" data-act="clear-output-name" aria-label="Clear file name">${i("x")}</button>
    </div>`}window.folioDocumentLibraryView={list:d,nameField:c}})();
