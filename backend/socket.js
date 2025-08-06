import path from 'path'
import fs from "fs"

const tempDir = path.join(process.cwd(), "temp");
if(!fs.existsSync(tempDir)){
    fs.mkdirSync(tempDir);
}


const socketHandler = (io) => {
    io.on("connection", (socket) => {
        
        socket.on("fileUpload", async (data) => {
            try {
                const {buffer, fileName} = data;

                if(!buffer || !fileName){
                    throw new Error("Missing file bugger or file name");
                }

                const ext = path.extname(fileName).toLowerCase();
                const tempPath = path.join(tempDir, fileName);

                if(fs.existsSync(tempPath)) {
                    fs.unlinkSync(tempPath);
                    console.log("old file deleted and updated with new one")
                }

                console.log(tempPath)
                fs.writeFileSync(tempPath, Buffer.from(buffer));
                console.log("file saved to temp" + fileName);


                if(['.jpg' , '.jpeg', ".png", '.webp'].includes(ext)){
                    console.log("its an image: " + fileName);
                    // add upload function here
                }else{
                    console.log(" its regular file: " + fileName);
                    // add upload function here
                }


                // fs.unlinkSync(tempPath);
                // console.log("temp file deleted");

                socket.emit("upload-success", {fileName});

            } catch (error) {
                console.error("upload failed")
                return socket.emit("upload-failed",{
                    fileName: data?.fileName || "unknown",
                    error: error.message
                })
            }
        })

    })
}


export default socketHandler;



