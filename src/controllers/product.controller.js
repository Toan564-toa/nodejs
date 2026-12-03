const Product = require("../models/product.model");

const listProducts = async (req, res) => {
    const product = await Product.find().sort({ createAt: -1 });
    res.status(200).json({ data: product });
}

const createProducts = async (req, res) => {
    const { name, price, quantity, category, description } = req.body;
    const product = await Product.create({name, price, quantity, category, description});
    res.status(201).json({ data: product });
}

const getProductById = async (req, res) => {
    const product = await Product.findById(req.params.id);
    if (!product) return res.json({ message: "Khong tim thay san pham co id " + req.params.id });
    res.status(200).json({ data: product });
}

const updateProductById = async (req, res) => {
    const id = req.params.id;
    const { name, price, quantity, category, description } = req.body;
    const product = await Product.findByIdAndUpdate(id, {
        name, price, quantity, category, description
    });
    if (!product) return res.status(404).json({ message: "Khong tim thay thong tin san pham" });
    res.status(200).json({ message: "Cap nhat san pham thanh cong!" });
}

const delteteProductById = async (req, res) => {
    const id = req.params.id;
    const product = await Product.findByIdAndDelete(id);
    if (!product) return res.status(404).json({ message: "Khong tim thay thong tin san pham" });
    res.status(200).json({ message: "Da xoa thanh cong!"});
}

module.exports = {
    listProducts,
    createProducts,
    getProductById,
    updateProductById,
    delteteProductById
}