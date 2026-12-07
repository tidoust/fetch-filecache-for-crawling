/**
 * Binary example
 *
 * Run with `node example-binary.js`. This example shows how to use the library
 * to fetch binary content.
 */
import fetch from '../fetch-filecache.js';

fetch('https://en.wikipedia.org/wiki/Binary_file#/media/File:Wikipedia-favicon.png', { logToConsole: true })
  .then(response => response.arrayBuffer())
  .then(buffer => console.log(`Fetched ${buffer.byteLength} bytes`))
  .catch(err => console.error(err));