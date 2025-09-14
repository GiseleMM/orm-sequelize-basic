import {Router  } from "express";
import {setUpRouterMascota  } from "./mascota.router";
import {setUpRouterUser  } from "./user.router";
const router=Router();

export function setUpRouter():Router{

    setUpRouterMascota(router);
    setUpRouterUser(router);
    return router;
}