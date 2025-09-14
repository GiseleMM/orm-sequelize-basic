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
