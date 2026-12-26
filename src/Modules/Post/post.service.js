import { postModel } from "../../DB/models/posts.model.js";
import { userModel } from "../../DB/models/users.model.js";
import { commentModel } from "../../DB/models/comments.model.js";
import { sequelize } from "../../DB/connection.db.js";

export const createPost = async (body) => {
    const post = new postModel(body);
    await post.save()
    return post;
}

export const deletePost = async (postId, userId) => {
    const post = await postModel.findByPk(postId)
    if (!post) {
        throw new Error("post not found", { cause: { status: 404 } })
    }
    if (post.userId != userId) {
        throw new Error("you can't delete this post ", { cause: { status: 403 } })
    }
    await post.destroy();
    return post;
}

export const postDetails = async () => {
    const post = await postModel.findAll({
        attributes: ["id", "title"], include: [{
            model: userModel,
            attributes: ["id", "firstName", "lastName"]
        }, {
            model: commentModel,
            attributes: ['id', 'content']
        }]
    });
    return post;
}

export const getPostsCommentCount = async () => {
    const post = await postModel.findAll({
        attributes: [
            "id",
            "title",
            [
                sequelize.literal(`(
                    SELECT COUNT(*)
                    FROM Comments
                    WHERE Comments.P_ID = Post.P_id
                )`),
                "commentsCount"
            ]
        ]
    });

    return post;
}