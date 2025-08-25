import fs from "fs";
const rawdata = fs.readFileSync("./src/data/product.json", "utf-8");
const products = JSON.parse(rawdata);

const getproducts = (query) => {
  const filteredproduct = products.filter(
    (product) => product.brand == query.brand
  );
  return filteredproduct;
};

const getproductsById = (id) => {
  const findproducts = products.find((product) => product._id == id);

  return findproducts;
};
const postproducts = (data) => {
  //create product
  products.push(data);
  fs.writeFileSync("./src/data/product.json", JSON.stringify(products));
};

export default { getproducts, getproductsById, postproducts };
