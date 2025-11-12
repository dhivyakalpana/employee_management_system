export default function authorize (roles = []) {
    if (typeof roles === 'string') {
        roles = [roles];
    }
    return (req,res,next) => {
        if(!req.user){
            return res.status(401).json({ msg : 'Unauthorized'});
        }

        if(!roles.length){
            return next();
        }

        if(!roles.includes(req.user.role)){
            return res.status(403).json ({ msg : 'Forbidden'});
        }

        next();
    }
}