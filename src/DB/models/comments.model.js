import { DataTypes, Model } from "sequelize";
import { sequelize } from "../connection.db.js";

export class commentModel extends Model { }

commentModel.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
        field: "C_id"
    },
    content: {
        type: DataTypes.TEXT,
        allowNull: false,
        field: "C_content"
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
    postId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: "P_ID",
        references: {
            model: "Posts",
            key: "P_id"
        }
    },
},
    {
        sequelize,
        modelName: "Comment",
        tableName: "Comments"
    }
)