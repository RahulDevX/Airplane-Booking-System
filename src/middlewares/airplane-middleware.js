const { StatusCodes } = require("http-status-codes");
const AppError = require('../utils/errors/app-errors')

const {ErrorResponse} = require('../utils/common')

function validateCreateRequest(req, res, next) {
  if (!req.body.modelNumber) {
    ErrorResponse.message="Something went wrong while creating the aeroplane",
    ErrorResponse.error=new AppError(["Model Number not found"])
    
    return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
  }
  next();
}

module.exports = {
  validateCreateRequest,
};
