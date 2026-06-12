const cacheService = require('../services/cacheService');
const User = require("../models/User");


// GET DATA
const getData = async (req, res) => {

    try {

        const id = req.params.id;
        const key = "user:" + id;

        const cachedData = cacheService.get(key);

        if (cachedData) {
            return res.json({
                source: "cache",
                data: cachedData
            });
        }

        const user = await User.findOne({ id });

        if (user) {

            cacheService.set(key, user);

            return res.json({
                source: "db",
                data: user
            });
        }

        return res.status(404).json({
            message: "Data not found"
        });

    } catch (err) {

        return res.status(500).json({
            error: err.message
        });
    }
};


// SET DATA
const setData = async (req, res) => {

    try {

        const { id, name } = req.body;

        if (!id || !name) {

            return res.status(400).json({
                message: "id and name required"
            });
        }

        const key = "user:" + id;

        // update if exists, create if not
        const user = await User.findOneAndUpdate(
            { id },
            { id, name },
            {
                upsert: true,
                new: true
            }
        );

        cacheService.set(key, user);

        res.json({
            message: "Stored",
            data: user
        });

    } catch (err) {

        return res.status(500).json({
            error: err.message
        });
    }
};


// STATS
const getStats = (req, res) => {

    const stats = cacheService.getStats();

    res.json(stats);
};


// GET ALL USERS
const getAllUsers = async (req, res) => {

    try {

        const users = await User.find();

        res.json(users);

    } catch (err) {

        return res.status(500).json({
            error: err.message
        });
    }
};


// CACHE STATE
const getCacheState = (req, res) => {

    const state = cacheService.getCacheState();

    res.json(state);
};


const os = require("os");

const getSystemLoad = (req, res) => {
    const stats = cacheService.getStats();
    const total = stats.hits + stats.misses;
    const hitRatio = total > 0 ? (stats.hits / total) * 100 : 0;

    res.json({
        uptime: process.uptime(),
        memoryUsage: process.memoryUsage(),
        loadAvg: os.loadavg(),
        cacheSize: cacheService.getCacheState().length,
        cacheLimit: process.env.CACHE_LIMIT || 3,
        hitRatio: hitRatio.toFixed(2),
        hits: stats.hits,
        misses: stats.misses
    });
};



// DELETE USER
const deleteData = async (req, res) => {

    try {

        const id = req.params.id;

        const key = "user:" + id;

        await User.deleteOne({ id });

        cacheService.invalidate(key);

        res.json({
            message: "Deleted successfully"
        });

    } catch (err) {

        return res.status(500).json({
            error: err.message
        });
    }
};


module.exports = {
    getData,
    setData,
    getStats,
    getAllUsers,
    getCacheState,
    deleteData,
    getSystemLoad
};