import {Router} from "express";
import { createPost, deletePost, getAPost, getPosts, updatePost } from "../controllers/post.controller.js";
const router = Router();

router.route('/create').post(createPost);
router.route('/getall').get(getPosts);
router.route('/get/:id').get(getAPost);
router.route('/update/:id').patch(updatePost);
router.route('/delete/:id').delete(deletePost);
export default router;