import { v2 as cloudinary } from "cloudinary";

const uploadfiles = async (files) => {
  if (!files || files.length === 0) return [];

  const uploadedfiles = [];

  for (const file of files) {
    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream({ folder: "products" }, (error, data) => {
          if (error) return reject(error);
          resolve(data);
        })
        .end(file.buffer); // pass the file buffer from multer
    });

    uploadedfiles.push(result);
  }

  return uploadedfiles;
};

export default uploadfiles;
