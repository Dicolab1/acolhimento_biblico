const themes = require('../data/themes');

const normalize = (value = '') => value
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase();

function classifyTheme(message) {
  const normalizedMessage = normalize(message);

  const ranked = themes
    .map((theme) => {
      const score = theme.keywords.reduce((total, keyword) => {
        return total + (normalizedMessage.includes(normalize(keyword)) ? 1 : 0);
      }, 0);
      return { ...theme, score };
    })
    .sort((a, b) => b.score - a.score);

  if (ranked[0].score > 0) return ranked[0];

  return {
    ...themes.find((theme) => theme.id === 'esperanca'),
    label: 'Acolhimento e esperança',
    score: 0
  };
}

module.exports = { classifyTheme };
