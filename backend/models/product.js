import { DataTypes, Sequelize } from "sequelize";
import { sequelize } from "../config/database.js";

const Product=sequelize.define("Product",{
    id:{type:DataTypes.INTEGER,primaryKey:true,autoIncrement:true},
    name:{type:DataTypes.STRING,allowNull:false},
    price:{type:DataTypes.FLOAT,allowNull:false},
    category:{type:DataTypes.STRING,allowNull:false},
    imageUrl:{type:DataTypes.TEXT,allowNull:false},
    createdAt:{type:DataTypes.DATE,allowNull: false,defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
    },
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
    },
},{
    freezeTableName:true,
    timestamps:true,
}
);

export default Product;
