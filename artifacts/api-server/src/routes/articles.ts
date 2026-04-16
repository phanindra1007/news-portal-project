import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { articlesTable } from "@workspace/db";
import { eq, ilike, sql, desc } from "drizzle-orm";
import {
  CreateArticleBody,
  GetArticleParams,
  ListArticlesQueryParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/", async (req, res) => {
  try {
    const query = ListArticlesQueryParams.parse({
      category: req.query.category,
      search: req.query.search,
      page: req.query.page ? Number(req.query.page) : 1,
      limit: req.query.limit ? Number(req.query.limit) : 6,
    });

    const page = query.page ?? 1;
    const limit = query.limit ?? 6;
    const offset = (page - 1) * limit;

    const conditions: ReturnType<typeof eq>[] = [];

    let baseQuery = db.select().from(articlesTable);

    const whereConditions: Parameters<typeof baseQuery.where>[0][] = [];

    if (query.category) {
      whereConditions.push(eq(articlesTable.category, query.category));
    }
    if (query.search) {
      whereConditions.push(ilike(articlesTable.title, `%${query.search}%`));
    }

    let countQuery = db
      .select({ count: sql<number>`count(*)` })
      .from(articlesTable);

    let articlesQuery = db
      .select()
      .from(articlesTable)
      .orderBy(desc(articlesTable.createdAt))
      .limit(limit)
      .offset(offset);

    if (whereConditions.length === 1) {
      countQuery = countQuery.where(whereConditions[0]) as typeof countQuery;
      articlesQuery = articlesQuery.where(whereConditions[0]) as typeof articlesQuery;
    } else if (whereConditions.length > 1) {
      const { and } = await import("drizzle-orm");
      const combined = and(...whereConditions)!;
      countQuery = countQuery.where(combined) as typeof countQuery;
      articlesQuery = articlesQuery.where(combined) as typeof articlesQuery;
    }

    const [countResult, articles] = await Promise.all([
      countQuery,
      articlesQuery,
    ]);

    const total = Number(countResult[0]?.count ?? 0);
    const totalPages = Math.ceil(total / limit);

    res.json({
      articles: articles.map((a) => ({
        ...a,
        createdAt: a.createdAt.toISOString(),
      })),
      total,
      page,
      totalPages,
    });
  } catch (err) {
    req.log.error({ err }, "Error listing articles");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const body = CreateArticleBody.parse(req.body);

    const [article] = await db
      .insert(articlesTable)
      .values({
        title: body.title,
        category: body.category,
        description: body.description,
        imageUrl: body.imageUrl,
      })
      .returning();

    res.status(201).json({
      ...article,
      createdAt: article.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Error creating article");
    res.status(400).json({ error: "Invalid input" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = GetArticleParams.parse({ id: Number(req.params.id) });

    const [article] = await db
      .select()
      .from(articlesTable)
      .where(eq(articlesTable.id, id))
      .limit(1);

    if (!article) {
      res.status(404).json({ error: "Article not found" });
      return;
    }

    const [updated] = await db
      .update(articlesTable)
      .set({ views: article.views + 1 })
      .where(eq(articlesTable.id, id))
      .returning();

    res.json({
      ...updated,
      createdAt: updated.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Error getting article");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
