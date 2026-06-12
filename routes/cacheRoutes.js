const express = require('express');
const router = express.Router();


const {
    getData,
    setData,
    getStats,
    getAllUsers,
    getCacheState,
    deleteData,
     getSystemLoad
} = require('../controllers/cacheController');


router.get('/get/:id', getData);
router.post('/set', setData);
router.get("/all", getAllUsers);
router.get('/test', (req, res) => {
    res.send("Route working ✅");
});

router.get('/stats', getStats);
router.get('/state', getCacheState);
router.delete('/:id', deleteData);
router.get('/system', getSystemLoad);
module.exports = router;