import chokidar from 'chokidar';
import path from 'path';
import fs from 'fs';
import {fileURLToPath} from 'url';
import { io } from 'socket.io-client';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const watchFolder = path.join(__dirname, "BackupFolder");
if(!fs.existsSync(watchFolder)){
  fs.mkdirSync(watchFolder);
  console.log('created uploads directory')
}

const watcher = chokidar.watch(watchFolder, {
    ignored: /(^|[\/\\])\../,
    persistent: true,
    ignoreInitial: true,
})

watcher.on("add", filePath => {

  const fileName = path.basename(filePath);

  try {
    const fileBuffer = fs.readFileSync(filePath);

    console.log(" sending file to server");

    socket.emit("fileUpload",{
      fileName,
      buffer: fileBuffer
    })

  } catch (error) {
    console.error("error processing file", error.message)
  }

})

watcher.on("change", filePath => {
  const fileName = path.basename(filePath);
  
  try {
    const fileBuffer = fs.readFileSync(filePath);

    console.log(" sending file to server");

    socket.emit("fileUpload",{
      fileName,
      buffer: fileBuffer
    })

  } catch (error) {
    console.error("error processing file", error.message)
  }
})

watcher.on("unlink", filePath => {
    console.log(`file removed : ${filePath}`);
    socket.emit("fileRemoved", {
        fileName: path.basename(filePath)
    });
})

// connecting to the socket server
const socket = io("http://localhost:3000");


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
