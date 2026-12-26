import { Router } from "express";
import { successResponse } from "../../Common/index.js";
import * as commentService from "./comment.service.js"

const router = Router();

/// create comments  ////
router.post("/", async (req, res) => {
    const data = await commentService.createComments(req.body);
    return successResponse(res, 201, data)
})

/// find or create comments  ////
router.post("/find-or-create", async (req, res) => {
    const { userId, postId, content } = req.body;

    const data = await commentService.findOrCreateComment(postId, userId, content);
    return successResponse(res, 201, data)
})

/// search comments  ////
router.get("/search", async (req, res) => {
    const data = await commentService.searchComments(req.query.word);
    return successResponse(res, 201, data)
})

/// newest comments  ////
router.get("/newest/:postId", async (req, res) => {
    const data = await commentService.getNewestComments(req.params.postId);
    return successResponse(res, 201, data)
})

//// get comment datails ////
router.get("/details/:id", async (req, res) => {
    const message = await commentService.getCommentDetails(req.params.id);
    return successResponse(res, 200, message);
});

/// update comment  ////
router.patch("/:commentId", async (req, res) => {
    const { userId, content } = req.body
    const data = await commentService.updateComment(req.params.commentId, userId, content);
    return successResponse(res, 201, data)
})


export default router;