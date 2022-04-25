module.exports = {
  'src': ['eslint --fix'],
  '{,src/**/,webpack/}*.{md,json,yml,html,cjs,mjs,js,ts,tsx,css,scss}': ['prettier --write'],
};
