const env = require('../config/env');
const { assessRisk, getCrisisResponse } = require('./safety.service');
const { classifyTheme } = require('./theme.service');
const { getPassages } = require('./apiBible.service');

async function buildComfortResponse(message) {
  const risk = assessRisk(message);
  if (risk.level === 'high') return getCrisisResponse();

  const theme = classifyTheme(message);
  let verses = [];
  let apiWarning = null;

  if (env.isApiBibleConfigured) {
    try {
      verses = await getPassages(theme.passages);
      if (!verses.length) {
        apiWarning = 'A API.Bible não retornou os textos para esta tradução. As referências continuam disponíveis.';
      }
    } catch (error) {
      apiWarning = 'Não foi possível consultar a API.Bible agora. As referências bíblicas continuam disponíveis.';
    }
  }

  return {
    isCrisis: false,
    theme: { id: theme.id, label: theme.label },
    title: 'Uma palavra para este momento',
    message: theme.comfort,
    references: theme.passages,
    verses,
    apiConfigured: env.isApiBibleConfigured,
    apiWarning,
    suggestion:
      'Considere também conversar com alguém de confiança, um líder espiritual responsável ou um profissional de saúde.',
    disclaimer:
      'Este conteúdo oferece acolhimento espiritual. Não realiza diagnóstico e não substitui acompanhamento médico, psicológico ou pastoral.'
  };
}

module.exports = { buildComfortResponse };
