import {body,validationResult} from 'express-validator';

const validateProduct =[
    body('name').notEmpty().withMessage('Name is required'),
    body('price').isFloat({gt:0}).withMessage('Price can never be negative'),
    body('category').notEmpty().withMessage('Category is required'),

    // return function if any error occurs
    (req,res,next)=>{
        const errors = validationResult(req);
        if(!errors.isEmpty()){
            return res.status(400).json({errors:errors.array()})
        }
        next();
    }

];
export default validateProduct;