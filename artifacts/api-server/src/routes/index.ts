import { Router, type IRouter } from "express";
import healthRouter from "./health";
import articlesRouter from "./articles";
import analyticsRouter from "./analytics";
import categoriesRouter from "./categories";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/articles", articlesRouter);
router.use("/analytics", analyticsRouter);
router.use("/categories", categoriesRouter);

export default router;
