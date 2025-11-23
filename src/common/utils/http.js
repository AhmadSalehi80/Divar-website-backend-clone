const axios = require("axios");
require("dotenv").config();
const createHttpError = require("http-errors");

const getAddressDetails = async (lat, lng) => {
  try {
    // Validate coordinates first
    if (!lat || !lng || isNaN(lat) || isNaN(lng)) {
      throw new createHttpError.BadRequest("Invalid coordinates provided");
    }

    const result = await axios.get(
      `${process.env.MAP_IR_URL}?lat=${lat}&lon=${lng}`,
      {
        headers: {
          "x-api-key": process.env.MAP_API_KEY,
        },
      }
    );

    return {
      province: result.data.province,
      city: result.data.city,
      district: result.data.region,
      address: result.data.address,
    };
  } catch (error) {
    console.error("Map API error:", {
      status: error.response?.status,
      data: error.response?.data,
      message: error.message,
    });
    throw new createHttpError.BadRequest(
      "Invalid coordinates or Map API error"
    );
  }
};

module.exports = {
  getAddressDetails,
};