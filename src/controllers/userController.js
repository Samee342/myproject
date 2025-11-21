import userServices from "../services/userServices.js";

const createuser = async (req, res) => {
  try {
    const data = await userServices.createuser(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

const getuser = async (req, res) => {
  const data = await userServices.getuser(req.query);
  res.json(data);
};
const getuserById = async (req, res) => {
  const id = req.params.id;
  const data = await userServices.getuserById(id);
  res.json(data);
};

const updateuser = async (req, res) => {
  try {
    const id = req.params.id;
    const data = await userServices.updateuser(id, req.body, { new: true });
    res.staus(201).json(data);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

const deleteuser = async (req, res) => {
  const id = req.params.id;
  const data = await userServices.deleteuser(id);
  res.send("user is deleted");
};

export default { createuser, getuser, getuserById, updateuser, deleteuser };
