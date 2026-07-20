function notFound(req, res) {
  res.status(404).json({ error: 'Rota não encontrada.' });
}

function errorHandler(error, req, res, next) {
  console.error(error);

  if (res.headersSent) return next(error);

  res.status(error.status || 500).json({
    error: error.message || 'Ocorreu um erro inesperado.'
  });
}

module.exports = { notFound, errorHandler };
