import express from "express";

import {
  create,
  getAllUsers,
  getUserById,
  update,
  deleteUser
} from "../model/usercontroller.js";

const route = express.Router();

route.post("/users", create);
route.get("/users", getAllUsers);
route.get("/users/:id", getUserById);
route.put("/users/:id", update);
route.delete("/users/:id", deleteUser);

export default route;