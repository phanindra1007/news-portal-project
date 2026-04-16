import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { articlesTable } from "@workspace/db";
import { sql, desc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/", async (req, res) => {
  try {
    const [totals] = await db
      .select({
        totalArticles: sql<number>`count(*)`,
        totalViews: sql<number>`sum(views)`,
      })
      .from(articlesTable);

    const [mostViewed] = await db
      .select()
      .from(articlesTable)
      .orderBy(desc(articlesTable.views))
      .limit(1);

    const categoryRows = await db
      .select({
        category: articlesTable.category,
        count: sql<number>`count(*)`,
      })
      .from(articlesTable)
      .groupBy(articlesTable.category)
      .orderBy(desc(sql`count(*)`));

    res.json({
      totalArticles: Number(totals?.totalArticles ?? 0),
      totalViews: Number(totals?.totalViews ?? 0),
      mostViewedArticle: mostViewed
        ? { ...mostViewed, createdAt: mostViewed.createdAt.toISOString() }
        : null,
      categoryBreakdown: categoryRows.map((r) => ({
        category: r.category,
        count: Number(r.count),
      })),
    });
  } catch (err) {
    req.log.error({ err }, "Error getting analytics");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
