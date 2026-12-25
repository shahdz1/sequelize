import { userModel } from "../../DB/models/users.model.js";

export const signup = async (body) => {
    const { firstName, lastName, password, email, role } = body;
    const existUser = await userModel.findOne({ where: { email } });
    if (existUser) {
        throw new Error("email already exists", { cause: { status: 409 } })
    }
    const user = userModel.build({ firstName, lastName, password, email, role });
    await user.save()
    return user;
}

export const createOrUpdate = async (id, body) => {
    const { firstName, lastName, password, email, role } = body;
    const user = await userModel.upsert({ id, firstName, lastName, password, email, role }, {
        validate: false
    })
    return user;
}

export const getUserByEmail = async (email) => {
    const user = await userModel.findOne({ where: { email } })
    if (!user) {
        throw new Error("user not found", { cause: { status: 404 } })
    }
    return user;
}

export const getUserById = async (id) => {
    const user = await userModel.findByPk(id, {
        attributes: {
            exclude: ["role"]
        }
    })
    if (!user) {
        throw new Error("user not found", { cause: { status: 404 } })
    }
    return user;
}
