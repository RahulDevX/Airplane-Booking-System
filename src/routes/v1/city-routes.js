const express =require('express')

const {CityController} = require('../../controllers')
const {CityMiddlewares} = require('./../../middlewares/index')

const router = express.Router();

router.post('/',CityMiddlewares.validateCreateRequest, CityController.createCity);

module.exports= router;
