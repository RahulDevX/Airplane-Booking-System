const express =require('express')

const {AirplaneController} = require('../../controllers')
const {AirplaneMiddlewares} = require('./../../middlewares/index')

const router = express.Router();

router.post('/',AirplaneMiddlewares.validateCreateRequest, AirplaneController.createAirplane);
router.get('/',AirplaneController.getAirplanes);
router.get('/:id',AirplaneController.getAirplane);
router.delete('/:id',AirplaneController.destroyAirplane);

router.get('/test', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Test route is working',
    received: req.body
  });
});

module.exports= router;

