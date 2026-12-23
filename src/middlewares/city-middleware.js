const { StatusCodes } = require("http-status-codes");
const AppError = require('../utils/errors/app-errors')

const {ErrorResponse} = require('../utils/common')

function validateCreateRequest(req, res, next) {
  if (!req.body.name) {
    ErrorResponse.message="Something went wrong while creating the city",
    ErrorResponse.error=new AppError(["City Name  not found"])
    
    return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
  }
  next();
}

module.exports = {
  validateCreateRequest,
};
