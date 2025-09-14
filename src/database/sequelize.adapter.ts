import { Dialect } from "sequelize";
import { Sequelize } from "sequelize-typescript";
import { Mascota, User } from "./schemas";
type configConect = {
  database: string;
  dialect: Dialect;
  username: string;
  password: string;
  host: string;
};

export class SequelizeAdapter {
  private sequelizeConnection: Sequelize | null = null;

  private static sequelize: SequelizeAdapter;

  private constructor() {}
  static getInstance() {
    if (!SequelizeAdapter.sequelize)
      SequelizeAdapter.sequelize = new SequelizeAdapter();
    return SequelizeAdapter.sequelize;
  }
  connect(config: configConect) {
    if (this.sequelizeConnection) return this.sequelizeConnection;
    try {
      this.sequelizeConnection = new Sequelize({
        ...config,//dialec host database
        pool: {
          max: 5,
          min: 0,
          acquire: 30000,
          idle: 10000,
        },
        models:[User,Mascota]
      });
      this.sequelizeConnection.authenticate();
      console.log("connected to database");
    } catch (error) {
      console.log(error);
      console.log("failed  database connection");

    }
    return this.sequelizeConnection;
  }
  close() {
    this.sequelizeConnection
      ?.close()
      .then(() => console.log("connect database exist"));
  }
}
export const sequelize = new Sequelize({
  dialect: "mysql",
  // database:"xx",
  // username:"root",
  // password:"",
});
