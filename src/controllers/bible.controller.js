const { listBibles } = require('../services/apiBible.service');

async function getBibles(req, res, next) {
  try {
    const result = await listBibles();
    const bibles = (result.data || []).map((bible) => ({
      id: bible.id,
      name: bible.name,
      abbreviation: bible.abbreviation,
      language: bible.language?.name,
      description: bible.description
    }));
    res.json({ total: bibles.length, data: bibles });
  } catch (error) {
    next(error);
  }
}

module.exports = { getBibles };
