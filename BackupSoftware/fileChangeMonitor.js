import chokidar from 'chokidar';
import path from 'path';
import fs from 'fs/promises';
import {fileURLToPath} from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const watchFolder = path.join(__dirname, "BackupFolder");

const watcher = chokidar.watch(watchFolder, {
    ignored: /(^|[\/\\])\../,
    persistent: true,
    ingnoreInitial: true,
})

watcher.on("add", filepath => {
    console.log(`File added : ${filepath}`);
    // handle file
    handleFile(filepath);
})

watcher.on("change", filepath => {
    console.log(`file changed : ${filepath}`);
    // handle file
    handleFile(filepath);
})

watcher.on("unlink", filepath => {
    console.log(`file removed : ${filepath}`);
    // handle file
    handleFile(filepath);
})


// Async function to read and process a file (called on add/change)
async function handleFile(filePath) {
  console.log('Handling file:', filePath);

  try {
    // Read the whole file content into a Buffer asynchronously
    const data = await fs.readFile(filePath);

    // Log size of the file in bytes
    console.log(`Read ${data.length} bytes`);
    console.log(`File content: ${data.toString('utf8', 0, 100)}...`); // Log first 100 bytes
    // TODO: Add your upload or backup code here using 'data'
  } catch (err) {
    // If reading the file fails, log the error but keep watcher alive
    console.error('Error reading file:', err);
  }
}
