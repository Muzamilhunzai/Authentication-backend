    const jwt = require('jsonwebtoken');

    
    const ensureauthenticated = (req, res, next) => {
    const authheader = req.headers.authorization ;
    if(!authheader){
        return res.status(401).send({message: 'Authorization header missing'});
    }
    const token = authheader.split(' ')[1];
    if(!token){
        return res.status(401).send({message: 'Token missing'});
    }
    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next(); 
    } catch (error) {
        return res.status(401).send({message: 'Invalid Token'});
    }
}
module.exports = {
    ensureauthenticated
};
