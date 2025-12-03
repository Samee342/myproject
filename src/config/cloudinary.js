import { v2 as cloudianry } from "cloudinary";
function connectcloudinary() {
  cloudianry.config({
    cloud_name: "dfoxll4hp",
    api_key: "569735852758454",
    api_secret: "**********",
  });
}

export default connectcloudinary;
