import { Router } from "express";
import { createUser, userController, updateUser, getUserById, deleteUser } from "../controller/userController";

const routesUser = Router()

routesUser.post("/create", createUser)
routesUser.get("/", userController)
routesUser.put("/:id", updateUser)
routesUser.get("/:id", getUserById)
routesUser.delete("/:id", deleteUser)


export default routesUser;