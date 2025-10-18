const joi = require('joi');

const sinupvalidation = (req, res, next) => {
    const schema = joi.object({
        username: joi.string().alphanum().min(3).max(30).required(),
        email: joi.string().email().required(),
        password: joi.string().pattern(new RegExp('^[a-zA-Z0-9]{3,30}$')).required()
    });
    const {error} = schema.validate(req.body);
    if(error){
        return res.status(400).send({message: error.details[0].message});
    }
    next();
};

const loginvalidation = (req, res, next) => {
    const schema = joi.object({
        email: joi.string().email().required(),
        password: joi.string().pattern(new RegExp('^[a-zA-Z0-9]{3,30}$')).required()
    });
    const {error} = schema.validate(req.body);
    if(error){
        return res.status(400).send({message: error.details[0].message});
    }
    next();
};

module.exports = {
    sinupvalidation,
    loginvalidation
};