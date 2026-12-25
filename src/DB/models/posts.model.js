import { DataTypes, Model } from "sequelize";
import { sequelize } from "../connection.db.js";

export class postModel extends Model { }

postModel.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
        field: "P_id"
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
        field: "P_title"
    },
    content: {
        type: DataTypes.TEXT,
        allowNull: false,
        field: "P_content"
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: "U_ID",
        references: {
            model: "Users",
            key: "U_id"
        }
    },
},
    {
        sequelize,
        modelName: "Post",
        tableName: "Posts",
        paranoid: true
    }
)