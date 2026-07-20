const themes = require('../data/themes');

const normalize = (value = '') => value
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase();

function containsKeyword(message, keyword) {
  const normalizedKeyword = normalize(keyword).trim();
  const escapedKeyword = normalizedKeyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const boundaryPattern = new RegExp(`(^|[^a-z0-9])${escapedKeyword}(?=$|[^a-z0-9])`);
  return boundaryPattern.test(message);
}

function classifyTheme(message) {
  const normalizedMessage = normalize(message);

  const ranked = themes
    .map((theme) => {
      const score = theme.keywords.reduce((total, keyword) => {
        if (!containsKeyword(normalizedMessage, keyword)) return total;

        // Expressões completas são sinais mais específicos do que palavras isoladas.
        return total + (normalize(keyword).includes(' ') ? 2 : 1);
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
