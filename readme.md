# ORM Sequelize 
ponen una capa entre la aplicacion node.js y la base de datos

mysql12 para manejar la base de datos
-D typecript  tsx
npm install --save-dev @types/node @types/validator
npm install sequelize reflect-metadata sequelize-typescript
Your tsconfig.json needs the following flags:

"target": "es6", // or a more recent ecmascript version
"experimentalDecorators": true,
"emitDecoratorMetadata": true
database/schemas.ts son la estructura de las tables de la base de datos


schemas 
import { AllowNull, BelongsTo, Column, DataType, Default, ForeignKey, HasMany, IsUUID, Model,PrimaryKey,Table, Unique } from "sequelize-typescript";

@Table({tableName:"mascotas"})
export class Mascota extends Model{
    @PrimaryKey
    @IsUUID(4)
    @Default(DataType.UUIDV4)
    @Column(DataType.UUID)
    declare id:string;// el id ya viene declarado en el modelo

    @AllowNull(false)// sin numero
    @Column(DataType.STRING)
    nombre!:string;

    @Column(DataType.FLOAT)
    peso!:number;

    @ForeignKey(()=>User)
    @Column(DataType.UUID)
    userId!:string

    @BelongsTo(()=>User)
    titular!:User

}
{}
@Table
export class User extends Model{
    @IsUUID(4)
    @PrimaryKey
    @Default(DataType.UUIDV4)
    @Column(DataType.UUID)
    declare id:string;

    @AllowNull(false)
    @Unique
    @Column(DataType.STRING)
    email!:string;

    @AllowNull(false)
    @Column(DataType.STRING)
    nombre!:string

    @HasMany(()=>Mascota)
    mascotas!:Mascota[]
}

tenemos las estructuras de la tablas de las base de datoshacemos las asociaciones 



Claro, aquí tienes un ejemplo de `README.md` que explica cómo usar **TypeScript + Sequelize** con dos entidades (`User` y `Mascota`), base de datos **MySQL2** y **Express**. Este README cubre desde la configuración hasta ejemplos básicos de uso:

---

# 🐶🐱 TypeScript + Sequelize + Express + MySQL2 Example

Este proyecto es un ejemplo básico de cómo configurar y usar **Sequelize** con **TypeScript** en un servidor **Express**, utilizando una base de datos **MySQL2** y dos entidades: `User` y `Mascota`.

## 🧰 Tecnologías utilizadas

* Node.js
* TypeScript
* Express
* Sequelize
* MySQL2


 Crea un archivo `.env` con la siguiente configuración:

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_contraseña
DB_NAME=mi_base_de_datos
DB_PORT=3306
PORT=3000

## 🛠️ Configuración de Sequelize

### 🔗 src/models/index.ts

Este archivo se encarga de la conexión y la carga de los modelos.

```ts
import { Sequelize } from 'sequelize-typescript';
import { User } from './user.model';
import { Mascota } from './mascota.model';
import dotenv from 'dotenv';

dotenv.config();

export const sequelize = new Sequelize({
  dialect: 'mysql',
  host: process.env.DB_HOST,
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT),
  models: [User, Mascota],
  logging: false
});

// Relaciones
User.hasMany(Mascota);
Mascota.belongsTo(User);
```

---

## 👥 Modelo User

### 📄 src/models/user.model.ts

```ts
import { Table, Column, Model, PrimaryKey, AutoIncrement, HasMany } from 'sequelize-typescript';
import { Mascota } from './mascota.model';

@Table
export class User extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column
  id!: number;

  @Column
  nombre!: string;

  @Column
  email!: string;

  @HasMany(() => Mascota)
  mascotas!: Mascota[];
}
```

---

## 🐾 Modelo Mascota

### 📄 src/models/mascota.model.ts

```ts
import { Table, Column, Model, PrimaryKey, AutoIncrement, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { User } from './user.model';

@Table
export class Mascota extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column
  id!: number;

  @Column
  nombre!: string;

  @Column
  tipo!: string;

  @ForeignKey(() => User)
  @Column
  userId!: number;

  @BelongsTo(() => User)
  user!: User;
}
```

---

## 🚀 Express App

### 📄 src/app.ts

```ts
import express from 'express';
import userRoutes from './routes/user.routes';
import mascotaRoutes from './routes/mascota.routes';

const app = express();

app.use(express.json());

app.use('/api/users', userRoutes);
app.use('/api/mascotas', mascotaRoutes);

export default app;
```

---

## 🌐 Iniciar Servidor

### 📄 src/server.ts

```ts
import app from './app';
import { sequelize } from './models';

const PORT = process.env.PORT || 3000;

async function main() {
  try {
    await sequelize.sync({ alter: true }); // o { force: true } para resetear la DB
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Error al iniciar la aplicación:', error);
  }
}

main();
```

---

## 🔁 Ejemplos de Rutas

### POST /api/users

```json
{
  "nombre": "Juan",
  "email": "juan@mail.com"
}
```

### POST /api/mascotas

```json
{
  "nombre": "Firulais",
  "tipo": "Perro",
  "userId": 1
}
```

## 🧪 Tips de desarrollo

* Usa `sequelize.sync({ force: true })` solo en desarrollo, ya que borra las tablas.
* Asegúrate de que MySQL esté corriendo y la base de datos exista.
* Puedes extender con autenticación JWT, validaciones con Zod, middlewares, etc.

