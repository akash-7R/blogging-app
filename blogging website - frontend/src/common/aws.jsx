import axios from "axios";

export const uploadImage = async (img) => {
  console.log("uploadimage funciton")
  let imgUrl = null;

  await axios
    .get(import.meta.env.VITE_SERVER_DOMAIN + "/get-upload-url")
    .then(async ({ data: { uploadURL } }) => {
      console.log('url :', uploadURL)
      console.log('img :', img)
      await axios({
        method: "PUT",
        url: uploadURL,
        headers: { "Content-Type": "multipart/form-data" },
        data: img,
      }).then(() => {
        console.log('img url :', imgUrl)
        imgUrl = uploadURL.split("?")[0];
      }).catch(err => console.log('upload error :', err))
    });

  return imgUrl;
};
