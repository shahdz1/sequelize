import { Op } from "sequelize";
import { commentModel } from "../../DB/models/comments.model.js"
import { userModel } from "../../DB/models/users.model.js"
import { postModel } from "../../DB/models/posts.model.js"

export const createComments = async (body) => {
    const comments = await commentModel.bulkCreate(body);
    return comments;
}

export const updateComment = async (commentId, userId, content) => {
    const comment = await commentModel.findByPk(commentId);
    if (!comment) {
        throw new Error("comment not found", { cause: { status: 404 } })
    }
    if (comment.userId != userId) {
        throw new Error("you can't update this comment", { cause: { status: 403 } })
    }

    comment.content = content;
    await comment.save();
    return comment
}

export const findOrCreateComment = async (postId, userId, content) => {
    const [comment, created] = await commentModel.findOrCreate({
        where: { postId, userId, content },
        defaults: { postId, userId, content }
    });
    return { comment, created }
}

export const searchComments = async (word) => {
    const comment = await commentModel.findAll({
        where: {
            content: {
                [Op.like]: `%${word}%`
            }
        }
    });
    const count = await commentModel.count({
        where: {
            content: {
                [Op.like]: `%${word}%`
            }
        }
    });
    return { comment, count }

}

export const getNewestComments = async (postId) => {
    const comment = await commentModel.findAll({
        where: { postId },
        order: [["createdAt", "DESC"]],
        limit: 3
    });

    return comment

}


export const getCommentDetails = async (id) => {
    const comment = await commentModel.findByPk(id, {
        include: [
            { model: userModel },
            { model: postModel }
        ]
    });
    if (!comment) {
        throw new Error("comment not found", { cause: { status: 404 } })
    };
    return comment;
}
