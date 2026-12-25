import { DataTypes } from "sequelize";
import { sequelize } from "../connection.db.js";

export const userModel = sequelize.define("User", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
        field: "U_id"
    },
    firstName: {
        type: DataTypes.STRING,
        allowNull: false,
        field: "U_firstName"
    },
    lastName: {
        type: DataTypes.STRING,
        allowNull: false,
        field: "U_lastName"
    },
    fullName: {
        type: DataTypes.VIRTUAL,
        get() {
            return `${this.getDataValue("firstName")} ${this.getDataValue("lastName")}`
        },
        set(value) {
            const [firstName, lastName] = value.split(" ");
            this.getDataValue("firstName", firstName);
            this.getDataValue("lastName", lastName);
        }
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        field: "U_email",
        validate: {
            isEmail: true
        }
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
        field: "U_password",
        validate: {
            chechPasswordLength(value) {
                if (value.length <= 6) {
                    throw new Error("Password must be greater than 6 characters");
                }
            }
        }
    },
    role: {
        type: DataTypes.ENUM("admin", "user"),
        defaultValue: "user",
        allowNull: false,
        field: "U_role",
        validate: {
            isIn: {
                args: [["admin", "user"]],
                msg: "must be admin or user"
            }
        }
    }
},
    {
        hooks: {
            beforeCreate(user) {
                if (user.firstName.length <= 2 || user.lastName.length <= 2) {
                    throw new Error("Name must be greater than 2 characters");
                }
            }
        }
    }
)