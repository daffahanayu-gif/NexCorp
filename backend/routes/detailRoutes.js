const express = require("express");
const router = express.Router();
const detailController = require("../controllers/detailController");

router.get("/departemen", detailController.getDepartemen);
router.get("/milestone", detailController.getMilestone);
router.get("/laporan", detailController.getLaporan);
router.get("/aset", detailController.getAset);

module.exports = router;
