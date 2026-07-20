const form = document.querySelector('#comfort-form');
const messageInput = document.querySelector('#message');
const counter = document.querySelector('#counter');
const result = document.querySelector('#result');
const submitButton = document.querySelector('#submit-button');

messageInput.addEventListener('input', () => {
  counter.textContent = `${messageInput.value.length} / 2000`;
});

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function renderResponse(data) {
  if (data.isCrisis) {
    result.className = 'card result-card crisis';
    result.innerHTML = `
      <span class="eyebrow">Apoio imediato</span>
      <h2>${escapeHtml(data.title)}</h2>
      <p>${escapeHtml(data.message)}</p>
      <ul>${data.actions.map((action) => `<li>${escapeHtml(action)}</li>`).join('')}</ul>
      <p class="disclaimer">${escapeHtml(data.disclaimer)}</p>
    `;
    return;
  }

  const versesHtml = data.verses?.length
      ? data.verses.map((verse) => `
        <blockquote>
          <div>${escapeHtml(verse.content)}</div>
          <cite>${escapeHtml(verse.reference)}</cite>
        </blockquote>
      `).join('')
    : `
      <div class="references">
        <h3>Referências sugeridas</h3>
        <div class="chips">${data.references.map((ref) => `<span>${escapeHtml(ref)}</span>`).join('')}</div>
      </div>
    `;

  result.className = 'card result-card';
  result.innerHTML = `
    <span class="eyebrow">${escapeHtml(data.theme.label)}</span>
    <h2>${escapeHtml(data.title)}</h2>
    <p class="lead">${escapeHtml(data.message)}</p>
    ${versesHtml}
    ${data.apiWarning ? `<p class="warning">${escapeHtml(data.apiWarning)}</p>` : ''}
    <p>${escapeHtml(data.suggestion)}</p>
    <p class="disclaimer">${escapeHtml(data.disclaimer)}</p>
  `;
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  result.className = 'card result-card';
  result.innerHTML = '<p>Preparando uma resposta acolhedora...</p>';
  submitButton.disabled = true;
  submitButton.textContent = 'Consultando...';

  try {
    const response = await fetch('/api/comfort', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: messageInput.value })
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Não foi possível processar a mensagem.');
    renderResponse(data);
  } catch (error) {
    result.className = 'card result-card error';
    result.innerHTML = `<h2>Não foi possível continuar</h2><p>${escapeHtml(error.message)}</p>`;
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = 'Buscar acolhimento';
    result.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});
