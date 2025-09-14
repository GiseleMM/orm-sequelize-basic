import { Router } from "express";
import { UserController } from "../constrollers/user.controller";

export function setUpRouterUser(router:Router)
{
    router.get("/user",UserController.getAll);
    router.post("/user",UserController.createUser);
    router.delete("/user/:id",UserController.deleteUser);


}