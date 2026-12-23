const StatusCodes = require("http-status-codes");
const { AirplaneRepository } = require("../repositories");
const AppError = require("../utils/errors/app-errors");

const airplaneRepository = new AirplaneRepository();

async function createAirplane(data) {
  try {
    const airplane = await airplaneRepository.create(data);
    return airplane;
  } catch (error) {
    console.log(error);
    if (error.name == "SequelizeValidationError") {
      let explanation = [];
      error.errors.forEach((err) => {
        explanation.push(err.message);
      });
      throw new AppError(explanation, StatusCodes.BAD_REQUEST);
    }
    throw new AppError('Cannot create a airplane object',StatusCodes.INTERNAL_SERVER_ERROR);
  }
}

async function getAirplanes() {
  try {
    const airplanes = await airplaneRepository.getAll();
    return airplanes;
  } catch(error) {
       throw new AppError('Cannot fetch data of all airplane ',StatusCodes.INTERNAL_SERVER_ERROR);
  }
}
async function getAirplane(id) {
  try {
    const airplane = await airplaneRepository.get(id);
  
    return airplane;
  } catch(error) {
    if(error.statusCode == StatusCodes.NOT_FOUND)
    {
             throw new AppError('Cannot fetch data of all dsreairplane ',error.statusCode);

    }
       throw new AppError('Cannot fetch data of all airplane ',StatusCodes.INTERNAL_SERVER_ERROR);
  }
}


async function destroyAirplane(id) {
  try {
    const response = await airplaneRepository.destroy(id);
    return response;
  } catch(error) {
     if(error.statusCode == StatusCodes.NOT_FOUND)
    {
             throw new AppError('the requested airplane is not present',error.statusCode);

    }
       throw new AppError('Cannot fetch data of all airplane ',StatusCodes.INTERNAL_SERVER_ERROR);
  }
}

module.exports = {
  createAirplane,
  getAirplanes,
  getAirplane,
  destroyAirplane
};
