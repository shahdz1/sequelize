import { Router } from "express"
import * as postService from "./post.service.js"
import { successResponse } from "../../Common/index.js"
const router = Router()

//// create post ////
router.post("/", async (req, res) => {
    const data = await postService.createPost(req.body);
    return successResponse(res, 201, data)
})

//// get post ////
router.get("/details", async (req, res) => {
    const data = await postService.postDetails();
    return successResponse(res, 201, data)
})

//// comment count ////
router.get("/comment-count", async (req, res) => {
    const message = await postService.getPostsCommentCount();
    return successResponse(res, 200, message);
});

//// delete post ////
router.delete("/:postId", async (req, res) => {
    const data = await postService.deletePost(req.params.postId, req.query.userId);
    return successResponse(res, 201, data)
})

export default router