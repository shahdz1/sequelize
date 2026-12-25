import { Router } from "express";
import * as userService from "./user.service.js"
import { successResponse } from "../../Common/utils/response/success.response.js";

const router = Router()

//// signup ////
router.post("/signup", async (req, res) => {
    const message = await userService.signup(req.body);
    return successResponse(res, 201, message)
})

//// Create or Update User ////
router.put("/:id", async (req, res) => {
    const user = await userService.createOrUpdate(req.params.id, req.body)
    return successResponse(res, 201, user)
})

//// find user by email ////
router.get("/by-email", async (req, res) => {
    const user = await userService.getUserByEmail(req.query.email)
    return successResponse(res, 200, user)
})

//// find user by id & excluding the role ////
router.get("/:id", async (req, res) => {
    const user = await userService.getUserById(req.params.id)
    return successResponse(res, 200, user)
})


export default router