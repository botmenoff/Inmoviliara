// @ts-ignore
const router = require('express').Router();
const userController = require('../controllers/UserController'); 
const userMiddlewares = require('../middlewares/UserMiddlewares');

router.post('/register', userMiddlewares.checkUserRegister, userController.register);
router.post('/login', userController.login);
router.get('/users/:token', userController.getUserByToken)
router.get('/users/verify-email', userController.verifyEmail);
router.get('/users', userController.getAllUsers);
router.get('/admin', userMiddlewares.checkAdmin, userController.grantAdmin)
router.delete('/users', userMiddlewares.checkAdmin,userController.deleteAllUsers);
module.exports = router;