// @ts-ignore
const router = require('express').Router();
const pisoController = require('../controllers/PisoController'); 
const pisoMiddleware = require('../middlewares/PisoMiddleware');
const userMiddleware = require('../middlewares/UserMiddlewares');
const pisoMediaController = require('../controllers/PisoMediaController');

router.post('/piso', userMiddleware.checkAdmin, pisoMiddleware.checkPisoCreation , pisoController.createPiso);
router.post('/upload/:pisoId',
    userMiddleware.checkAdmin, 
    pisoMediaController.upload('imagenes').single('file'), // Para imágenes
    pisoMediaController.uploadPhoto
);
router.get('/piso/:pisoId', pisoController.getPisoById);
router.get('/piso', pisoController.getPisos);
router.get('/pisoMedia/:pisoId', pisoMediaController.getMediaForPiso);
router.get('/pisoFavourite/:pisoId', pisoController.makeFavourite);
router.get('/pisoFavourite', pisoController.getUserFavourites);
router.get('/pisoFavourite/boolean/:pisoId', pisoController.isPisoFavorite);
router.get('/visible/:pisoId', pisoController.isPisoVisible);
router.delete('/pisoFavourite/:pisoId', pisoController.removeFavourite);
router.delete('/piso', userMiddleware.checkAdmin, pisoController.deleteAllPiso);
router.delete('/piso/:pisoId', userMiddleware.checkAdmin, pisoController.deletePisoById);
router.get('/piso/hide/:pisoId', userMiddleware.checkAdmin, pisoController.hidePiso);
router.put('/piso/price/:pisoId', userMiddleware.checkAdmin, pisoController.modifyPisoPrice);
router.put('/piso/name/:pisoId', userMiddleware.checkAdmin, pisoController.modifyPisoNameDescription);

module.exports = router;