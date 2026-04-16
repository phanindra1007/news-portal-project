import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { articlesTable } from "@workspace/db";
import { sql } from "drizzle-orm";

const router: IRouter = Router();

const DEFAULT_CATEGORIES = [
  "Technology",
  "Sports",
  "Business",
  "Health",
  "Entertainment",
  "Science",
];

router.get("/", async (req, res) => {
  try {
    const rows = await db
      .select({ category: articlesTable.category })
      .from(articlesTable)
      .groupBy(articlesTable.category);

    const dbCategories = rows.map((r) => r.category);

    const merged = Array.from(
      new Set([...DEFAULT_CATEGORIES, ...dbCategories])
    );

    res.json({ categories: merged });
  } catch (err) {
    req.log.error({ err }, "Error listing categories");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
