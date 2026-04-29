import fs from "node:fs";
import path from "node:path"
import multer from "multer";


export const fileValidation = {
    image:["image/jpeg", "image/gif"],
    video: ["video/mp4"]
}
export const localFileUpload = ({customPath = "general", validation = [],folder}={})=>{
     const storage = multer.diskStorage({
        destination: function (req, file, cb) {
            let fullPath = `src/uploads/${customPath}/${req.user?.id}/${folder}`

            if (!fs.existsSync(fullPath)) {
                fs.mkdirSync(fullPath, {recursive:true})
            }
            cb(null, path.resolve(fullPath))
        },
        filename:function (req, file, cb) {
            console.log({file});
            cb(null, Date.now() + "__" + Math.random() + "__" + file.originalname)
        }
     })

    const fileFilter = function (req, file, cb) {
        if (validation.includes(file.mimetype)) {
            return cb(null, true)
        }
        return cb("In-valid file format", false)
    }


     return multer({
        dest:"./temp",
        fileFilter,
        storage,
        limits: {
            fileSize: 100 * 1024 * 1024 // 100MB
          }
     })

}