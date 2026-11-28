// ==================== SHARING & EXPORT ====================
function initSharingListeners() {
  el.btnCopySummary.addEventListener('click', () => copyTextSafe(state.compiledMarkdown));

  el.btnShareWhatsapp.addEventListener('click', () => {
    const waText = state.compiledMarkdown
      .replace(/^# (.*)$/gm, '*$1*')
      .replace(/^## (.*)$/gm, '\n*$1*');
    el.waPreviewBody.textContent = waText;
    el.waPreviewKb.textContent = `${getByteSizeKB(waText)} KB`;
    el.linkWaOpen.href = `https://wa.me/?text=${encodeURIComponent(waText)}`;
    el.modalWhatsapp.classList.remove('hidden');
  });

  el.btnWaCopy.addEventListener('click', () => copyTextSafe(el.waPreviewBody.textContent));
  el.btnCloseWaModal.addEventListener('click', () => el.modalWhatsapp.classList.add('hidden'));

  el.btnDownloadMd.addEventListener('click', () => {
    const blob = new Blob([state.compiledMarkdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ClassNote_${state.subject}_Class${state.grade}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Downloaded lightweight .md note!');
  });

  el.btnExportPdf.addEventListener('click', () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      showToast('Allow pop-ups to export this note as PDF.');
      return;
    }

    const note = el.compiledNoteRender.cloneNode(true);
    note.querySelectorAll('button').forEach(button => {
      button.replaceWith(document.createTextNode(button.textContent));
    });
    const title = escapeHtml(state.topic || 'Classroom Study Notes');
    printWindow.document.open();
    printWindow.document.write(`<!doctype html>
      <html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
      <title>${title}</title>
      <style>
        @page { size: A4; margin: 18mm; }
        * { box-sizing: border-box; }
        body { color: #1e293b; font: 11pt/1.55 Arial, "Noto Sans", sans-serif; }
        h1, h2 { color: #0f172a; font-size: 19pt; margin: 0 0 12pt; }
        h3 { color: #3730a3; font-size: 12pt; margin: 16pt 0 6pt; }
        p { margin: 0 0 7pt; }
        .flex { display: flex; gap: 8px; }
        .items-start { align-items: flex-start; }
        .gap-2 { gap: 8px; }
        .pl-1 { padding-left: 4px; }
        .h-1 { height: 4px; }
        .text-emerald-600 { color: #059669; }
        .text-slate-800 { color: #1e293b; }
        .text-slate-500 { color: #64748b; }
        .text-indigo-700 { color: #4338ca; }
        .text-xs { font-size: 9pt; }
        @media print { body { print-color-adjust: exact; } }
      </style></head><body><main><h1>${title}</h1><div class="note-body">${note.innerHTML}</div></main></body></html>`);
    printWindow.document.close();
    showToast('In the print dialog, choose Save as PDF.');
    setTimeout(() => {
      printWindow.focus();
      printWindow.print();
    }, 350);
  });

  el.btnExportDocx.addEventListener('click', async () => {
    el.btnExportDocx.disabled = true;
    try {
      const response = await fetch('/api/export/docx', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          markdown: state.compiledMarkdown,
          filename: `ClassNote_${state.subject}_Class${state.grade}`
        })
      });
      if (!response.ok) {
        let message = 'Could not export the Word document.';
        try {
          const data = await response.json();
          message = data.error || message;
        } catch (_) {}
        throw new Error(message);
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `ClassNote_${state.subject}_Class${state.grade}.docx`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      showToast('Downloaded .docx note.');
    } catch (error) {
      showToast(error.message || 'Could not export the Word document.');
    } finally {
      el.btnExportDocx.disabled = false;
    }
  });
}

