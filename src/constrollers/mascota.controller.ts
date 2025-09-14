import { Request, Response } from "express";
import { Mascota } from "../database/schemas";

export class MascotaController {
  static async getAll(req: Request, res: Response) {
    try {
      const users = await Mascota.findAll();
      res.json({ data: users });
    } catch (error) {
      console.log(error);
      res.status(500).json({ error });
    }
  }
  static async createMascota(req:Request,res:Response)
  {
    const {nombre,peso,userId}=req.body;
    if(!nombre) return res.status(400).json({error:"Whithout data"});

    try {
       const newUser= await Mascota.create({peso,nombre,userId});
       return res.status(201).json({data:newUser});
        
    } catch (error) {
        console.log(error);
        return res.status(500).json({error})
    }
  }
  static async deleteMascota(req:Request,res:Response){
    const id=req.params.id;
    if(!id) return res.status(400).json({error:"without id"});
    try {
        const rowDelete=await Mascota.destroy({where:{id:Number(id)}});
        res.json({data:rowDelete})

    } catch (error) {
        console.log(error);
        return res.status(500).json({error})
    }
  }
}
