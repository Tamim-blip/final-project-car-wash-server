import { Router } from "express";

/**
 * User routes.
 * Admin user management and role updates will be added in Phase 1.
 */
export const usersRouter = Router();

usersRouter.get("/", (req, res) => {
    res.send({message : "Getting users"})
})
