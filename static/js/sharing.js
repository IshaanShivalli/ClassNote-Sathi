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
}

