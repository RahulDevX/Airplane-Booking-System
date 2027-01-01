const { StatusCodes } = require("http-status-codes");
const AppError = require('../utils/errors/app-errors')

const {ErrorResponse} = require('../utils/common')

function validateCreateRequest(req, res, next) {
  if (!req.body.name) {
    ErrorResponse.message="Something went wrong while creating the airport",
    ErrorResponse.error=new AppError(["Name not found"])
    
    return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
  }
    if (!req.body.code) {
    ErrorResponse.message="Something went wrong while creating the airport",
    ErrorResponse.error=new AppError(["Code not found"])
    
    return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
  }
    if (!req.body.cityId) {
    ErrorResponse.message="Something went wrong while creating the airport",
    ErrorResponse.error=new AppError(["City ID not found"])
    
    return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
  }
  next();
}

module.exports = {
  validateCreateRequest,
};
