const jwt = require('jsonwebtoken')

const JWT_SECRET = process.env.JWT_SECRET;


function authenticateJWT(req,res, next) {
    const auth = req.headers.authorization;
    if (!auth?.startsWith('Bearer ')) {
        req.user = null;
        return next();

    }
    const token = auth.split(' ')[1];
    try {
        const payload = jwt.verify(token, JWT_SECRET);

        req.user = payload;
        return next();
    }
     catch (err) {
        req.user = null
        return next()
     }
}


function requireRole(allowedRoles=[]){
    return (req,res,next)=>{
        if (!allowedRoles || allowedRoles.length === 0) return next();
        const userRoles = req.user?.roles || [];
        const allowed = allowedRoles.some(r => userRoles.includes(r));
        if (!allowed) return res.status(403).json({ error: 'Forbidden' });
        next();
    }
}



module.exports = {authenticateJWT, requireRole}