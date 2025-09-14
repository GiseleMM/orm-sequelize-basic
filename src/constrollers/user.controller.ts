import { Request, Response } from "express";
import { User } from "../database/schemas";
import { userInfo } from "node:os";

export class UserController {
  static async getAll(req: Request, res: Response) {
    try {
      const users = await User.findAll();
      res.json({ data: users });
    } catch (error) {
      console.log(error);
      res.status(500).json({ error });
    }
  }
  static async createUser(req:Request,res:Response)
  {
    const {email,nombre}=req.body;
    if(!email) return res.status(400).json({error:"Without data"});
    if(!nombre) return res.status(400).json({error:"Whithout data"});

    try {
       const newUser= await User.create({email,nombre});
       return res.status(201).json({data:newUser});
        
    } catch (error) {
        console.log(error);
        return res.status(500).json({error})
    }
  }
  static async deleteUser(req:Request,res:Response){
    const id=req.params.id;
    if(!id) return res.status(400).json({error:"without id"});
    try {
        const rowDelete=User.destroy({where:{id:Number(id)}});
        res.json({data:rowDelete})

    } catch (error) {
        console.log(error);
        return res.status(500).json({error})
    }
  }
}
