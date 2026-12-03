const express = require("express");
const { listProducts,
    createProducts,
    getProductById,
    updateProductById,
    delteteProductById } = require("../controllers/product.controller")

const router = express.Router();

router.get("/", listProducts);
router.get("/:id", getProductById);
router.post("/", createProducts);
router.put("/:id", updateProductById);
router.delete("/:id", delteteProductById);

module.exports = router;