require("axios");
require("dotenv").config();
const createHttpError = require("http-errors");

const getAddressDetails = async (lat, lng) => {
  const result = await axios
    .get(`${process.env.MAP_IR_URL}?lat=${lat}&lon=${lng}`, {
      headers: {
        "x-api-key": process.env.MAP_API_KEY,
      },
    })
    .then((resp) => resp.data)
    .catch((error) => {
      console.error("Map API error:", error.response?.data || error.message);
      throw new createHttpError.BadRequest(
        "Invalid coordinates or Map API error"
      );
    });

  return {
      province: result.province,
      city: result.city,
      district: result.region,
      address: result.address,
  };
};

module.exports = {
  getAddressDetails,
};
