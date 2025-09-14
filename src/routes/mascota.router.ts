import { Router } from "express";
import { MascotaController } from "../constrollers/mascota.controller";

export function setUpRouterMascota(router:Router)
{
    router.get("/mascota",MascotaController.getAll);
    router.post("/mascota",MascotaController.createMascota);
    router.delete("/mascota/:id",MascotaController.deleteMascota);


}