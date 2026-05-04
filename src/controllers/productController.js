const productService = require('../services/productService');

function listProducts(req, res) {
  const products = productService.listProducts();
  return res.status(200).json(products);
}

function getProductById(req, res) {
  const product = productService.getProductById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: 'Produto nao encontrado.' });
  }

  return res.status(200).json(product);
}

function createProduct(req, res) {
  const result = productService.createProduct(req.body);

  if (result.error) {
    return res.status(result.status).json({ message: result.error });
  }

  return res.status(201).json(result.product);
}

function updateProduct(req, res) {
  const result = productService.updateProduct(req.params.id, req.body);

  if (result.error) {
    return res.status(result.status).json({ message: result.error });
  }

  return res.status(200).json(result.product);
}

function deleteProduct(req, res) {
  const deleted = productService.deleteProduct(req.params.id);

  if (!deleted) {
    return res.status(404).json({ message: 'Produto nao encontrado.' });
  }

  return res.status(204).send();
}

module.exports = {
  listProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};
