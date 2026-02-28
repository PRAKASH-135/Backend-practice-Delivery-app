const ImageKit = require("imagekit");

const imagekit = new ImageKit({
  publicKey:process.env.IMAGE_KIT_PUBLICKEY,
  privateKey:process.env.IMAGE_KIT_PRIVATEKEY,
  urlEndpoint:process.env.IMAGE_KIT_URL,
});

async function uploadFile(file, fileName) {
  try {
    const result = await imagekit.upload({
      file: file,
      fileName: fileName,
    });
    return result;
  } catch (error) {
    console.error("Image upload failed:", error);
    throw error;
  }
}

module.exports = {uploadFile};