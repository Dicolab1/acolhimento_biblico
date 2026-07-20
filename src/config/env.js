const dotenv = require('dotenv');

dotenv.config();

const env = {
  port: Number(process.env.PORT || 3000),
  nodeEnv: process.env.NODE_ENV || 'development',
  apiBibleKey: process.env.API_BIBLE_KEY?.trim() || '',
  apiBibleId: process.env.API_BIBLE_ID?.trim() || '',
  apiBibleBaseUrl:
    process.env.API_BIBLE_BASE_URL?.trim() ||
    'https://api.scripture.api.bible/v1'
};

env.isApiBibleConfigured = Boolean(env.apiBibleKey && env.apiBibleId);

module.exports = env;
