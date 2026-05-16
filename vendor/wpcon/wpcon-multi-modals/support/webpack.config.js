/* eslint-disable */
const path = require('path');
const TerserPlugin = require('terser-webpack-plugin');
const fs = require('fs');

const jsDirectory = path.resolve(__dirname, '../js/.');

// Dynamically get all JavaScript files from the directory, excluding .min.js files and webpack config files
const entryFiles = fs
  .readdirSync(jsDirectory)
  .filter((file) => file.endsWith('.js') && !file.endsWith('.min.js') && !file.endsWith('.config.js'))
  .reduce((entries, file) => {
    // Use the file name without extension as the key for each entry point
    const name = path.basename(file, '.js');
    entries[name] = path.resolve(jsDirectory, file);
    return entries;
  }, {});

module.exports = {
  mode: 'production', // Sets Webpack to production mode, which automatically enables minification.
  entry: entryFiles, // Use each file as its own entry point
  output: {
    path: jsDirectory,
    filename: '[name].min.js', // Output filename for each file separately
  },
  optimization: {
    minimize: true,
    minimizer: [
      new TerserPlugin({
        extractComments: false, // Set to false if you don't want separate license comments files
      }),
    ],
  },
};
