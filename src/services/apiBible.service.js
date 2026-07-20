const env = require('../config/env');

class ApiBibleError extends Error {
  constructor(message, status = 500) {
    super(message);
    this.name = 'ApiBibleError';
    this.status = status;
  }
}

async function apiRequest(path, params = {}) {
  if (!env.apiBibleKey) {
    throw new ApiBibleError('A chave da API.Bible ainda não foi configurada.', 503);
  }

  const url = new URL(`${env.apiBibleBaseUrl}${path}`);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, String(value));
    }
  });

  const response = await fetch(url, {
    headers: {
      'api-key': env.apiBibleKey,
      Accept: 'application/json'
    },
    signal: AbortSignal.timeout(10000)
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    const apiMessage = payload?.message || payload?.error || 'Falha na consulta à API.Bible.';
    throw new ApiBibleError(apiMessage, response.status);
  }

  return payload;
}

async function listBibles() {
  return apiRequest('/bibles', { language: 'por' });
}

async function getPassage(passageId) {
  if (!env.apiBibleId) {
    throw new ApiBibleError('O ID da Bíblia ainda não foi configurado.', 503);
  }

  return apiRequest(`/bibles/${encodeURIComponent(env.apiBibleId)}/passages/${encodeURIComponent(passageId)}`, {
    'content-type': 'text',
    'include-notes': false,
    'include-titles': false,
    'include-chapter-numbers': false,
    'include-verse-numbers': true,
    'include-verse-spans': false
  });
}

async function getPassages(passageIds) {
  const results = await Promise.allSettled(passageIds.map(getPassage));

  return results
    .filter((result) => result.status === 'fulfilled')
    .map((result) => ({
      id: result.value.data.id,
      reference: result.value.data.reference,
      content: result.value.data.content
    }));
}

module.exports = { listBibles, getPassage, getPassages, ApiBibleError };
