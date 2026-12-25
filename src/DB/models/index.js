import { commentModel } from "./comments.model.js"
import { postModel } from "./posts.model.js"
import { userModel } from "./users.model.js"


userModel.hasMany(postModel, { foreignKey: "userId" })
userModel.hasMany(commentModel, { foreignKey: "userId" })

postModel.belongsTo(userModel, { foreignKey: "userId" })
postModel.hasMany(commentModel, { foreignKey: "postId" })

commentModel.belongsTo(userModel, { foreignKey: "userId" })
commentModel.belongsTo(postModel, { foreignKey: "postId" })

export * from "./comments.model.js"
export * from "./posts.model.js"
export * from "./users.model.js"