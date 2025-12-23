import authServices from "../services/authServices.js";
import { createjwt } from "../utilis/jwt.js";

const login = async (req, res) => {
  const input = req.body;
  if (!input.email) {
    return res.status(400).send("email is required");
  }
  if (!input.password) {
    return res.status(400).send(" password is required");
  }
  try {
    const data = await authServices.login(input);

    //generating webtoken
    const authtoken = createjwt(data);
    res.cookie("authtoken", authtoken, { maxAge: 86400 * 1000 });

    res.status(201).json({ ...data, authtoken });
  } catch (error) {
    res.status(400).send(error.message);
  }
};

const register = async (req, res) => {
  const input = req.body;
  if (!input.password) {
    return res.status(400).send("password is required");
  }
  if (!input.confirmpassword) {
    return res.status(400).send("confirm password is required");
  }
  if (input.password !== input.confirmpassword) {
    return res.status(500).send("password do not match");
  }

  try {
    const data = await authServices.register(input);

    const authtoken = createjwt(data);
    res.cookie("authtoken", authtoken, { maxAge: 86400 * 1000 });

    res.status(201).json({ ...data, authtoken });
  } catch (error) {
    res.status(400).send(error.message);
  }
};

const forgotPassword = async (req, res) => {
  const input = req.body;
  if (!input.email) {
    return res.status(400).send("email is required");
  }

  try {
    const data = await authServices.forgotPassword(input.email);

    res.status(201).json(data);
  } catch (error) {
    res.status(error.statusCode || 500).send(error.message);
  }
};

const resetPassword = async (req, res) => {
  const input = req.body;
  const query = req.query;

  if (!query.token || query.userId) {
    return res.status(500).send("token and userid is required");
  }

  if (!input.password) {
    return res.status(400).send("password is required");
  }
  if (!input.confirmpassword) {
    return res.status(400).send("confirm password is required");
  }
  if (input.password !== input.confirmpassword) {
    return res.status(500).send("password do not match");
  }

  try {
    const data = await authServices.resetPassword(
      query.userId,
      query.token,
      input.password
    );

    res.status(201).json(data);
  } catch (error) {
    res.status(400).send(error.message);
  }
};

export default { register, login, forgotPassword, resetPassword };
