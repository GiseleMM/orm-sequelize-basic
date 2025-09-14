import express from "express";
import { SequelizeAdapter} from "./database/sequelize.adapter";
import { setUpRouter } from "./routes";

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 8888;
app.get("/", (req, res) => {
  res.send("Express ORM ");
});

app.use("/api",setUpRouter());
const main = async () => {
  try {
    const sequelizeAdapter=SequelizeAdapter.getInstance();
    const connection=sequelizeAdapter.connect({dialect:"mysql",database:"cursada",password:"",username:"root",host:"localhost"})
    if(!connection) throw new Error("failed connection");
    await connection?.sync({alter:true}); // para sincronizar con la base de datos SI hay dif la modifica 
    app.listen(PORT, () => console.log("http://localhost:" + PORT));
  } catch (error) {
    console.log(error);
  }
};
main();