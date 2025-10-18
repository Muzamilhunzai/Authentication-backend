const { sinup,login  } = require('../controllers/authcontroller');
const { loginvalidation, sinupvalidation } = require('../middleware/authvalidation');

const router = require('express').Router();

router.post ('/sinup', sinupvalidation,sinup);
router.post('/login', loginvalidation,login);


module.exports = router;