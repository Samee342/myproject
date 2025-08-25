import fs from "fs";
const getuser = (req, res) => {
  const data = fs.readFileSync("./src/data/toDos.json", "utf-8");
  const dataitem = JSON.parse(data);
  const filtereddata = dataitem.filter((item) => !item.completed);
  res.json(filtereddata);
};

const postuser = (req, res) => {
  res.send("all users");
};
const updateuser = (req, res) => {
  res.send("user updated");
};
export default { getuser, postuser, updateuser };
