import productServices from "../services/productServices.js";

const getproducts = async (req, res) => {
  const products = await productServices.getproducts(req.query);
  res.status(200).json(products);
};
const getproductsById = async (req, res) => {
  const id = req.params.id;
  const product = await productServices.getproductsById(id);
  res.json(product);
};

const postproducts = async (req, res) => {
  const data = await productServices.postproducts(req.body);
  res.json(data);
};

const updateproducts = async (req, res) => {
  const id = req.params.id;
  try {
    const updateddata = await productServices.updateproducts(
      id,
      req.body,
      req.user._id
    );
    res.status(201).json(updateddata);
  } catch (error) {
    res.status(error.statusCode || 500).send(error.message);
  }
};

const deleteproducts = async (req, res) => {
  const id = req.params.id;
  await productServices.deleteproducts(id, req.user._id);
  res.send(`product deleted succesfully with id:${id}`);
};
export default {
  getproducts,
  getproductsById,
  postproducts,
  updateproducts,
  deleteproducts,
};
