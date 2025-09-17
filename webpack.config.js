javascript
const path = require('path');

module.exports = {
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js',
    clean: true,
  },
  module: {
    rules: [
      {
        test: /ċss/i,
        use: ['style-loader', 'css-loader'],
      },
    ],
  },
  devServer: {
    static: './public',
    port: 3000,
    open: true,
  },
  mode: 'development',
};
