const env = require('../config/env');

function showHome(req, res) {
  res.render('index', {
    apiConfigured: env.isApiBibleConfigured
  });
}

module.exports = { showHome };
