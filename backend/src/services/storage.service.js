const ImageKit = require("@imagekit/nodejs");

const imagekit = new ImageKit({
  privateKey: "private_+FzClbe9rwgLvSGU8O6CrEkNR3I="
});

async function uploadFile(file , fileName){
  const result = await imagekit.files.upload({
    file: file,
    fileName: fileName,
  })

  return result;
}

module.exports = {
  uploadFile
}