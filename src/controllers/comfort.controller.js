const { buildComfortResponse } = require('../services/comfort.service');

async function createComfort(req, res, next) {
  try {
    const message = String(req.body?.message || '').trim();

    if (message.length < 10) {
      return res.status(400).json({
        error: 'Conte um pouco mais sobre o que está acontecendo (mínimo de 10 caracteres).'
      });
    }

    if (message.length > 2000) {
      return res.status(400).json({
        error: 'A mensagem deve ter no máximo 2.000 caracteres.'
      });
    }

    const response = await buildComfortResponse(message);
    return res.json(response);
  } catch (error) {
    return next(error);
  }
}

module.exports = { createComfort };
