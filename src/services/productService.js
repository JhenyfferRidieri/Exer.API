const products = [
  {
    id: 1,
    name: 'Teclado',
    price: 120
  },
  {
    id: 2,
    name: 'Mouse',
    price: 80
  }
];

let nextId = 3;

function listProducts() {
  return products;
}

function getProductById(id) {
  const numericId = Number(id);
  return products.find((product) => product.id === numericId);
}

function validatePrice(price) {
  if (price === undefined) {
    return null;
  }

  if (typeof price !== 'number' || Number.isNaN(price)) {
    return 'O preco deve ser um numero.';
  }

  if (price <= 0) {
    return 'O preco deve ser maior que zero.';
  }

  return null;
}

function createProduct(data) {
  const priceError = validatePrice(data.price);

  if (priceError) {
    return { status: 400, error: priceError };
  }

  if (!data.name) {
    return { status: 400, error: 'O nome do produto e obrigatorio.' };
  }

  const product = {
    id: nextId,
    name: data.name,
    price: data.price
  };

  products.push(product);
  nextId += 1;

  return { product };
}

function updateProduct(id, data) {
  const product = getProductById(id);

  if (!product) {
    return { status: 404, error: 'Produto nao encontrado.' };
  }

  const priceError = validatePrice(data.price);

  if (priceError) {
    return { status: 400, error: priceError };
  }

  if (data.name !== undefined) {
    product.name = data.name;
  }

  if (data.price !== undefined) {
    product.price = data.price;
  }

  return { product };
}

function deleteProduct(id) {
  const numericId = Number(id);
  const productIndex = products.findIndex((product) => product.id === numericId);

  if (productIndex === -1) {
    return false;
  }

  products.splice(productIndex, 1);
  return true;
}

module.exports = {
  listProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};
