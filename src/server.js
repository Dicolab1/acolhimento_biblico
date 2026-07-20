const app = require('./app');
const env = require('./config/env');

app.listen(env.port, () => {
  console.log(`Acolhimento Bíblico disponível em http://localhost:${env.port}`);
  console.log(`API.Bible: ${env.isApiBibleConfigured ? 'configurada' : 'modo demonstrativo'}`);
});
