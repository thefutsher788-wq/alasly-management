
import { Hono } from "hono";

type Env = {
  DB: D1Database;
  ASSETS: Fetcher;
};

const app = new Hono<{ Bindings: Env }>();

// تجهيز جدول العملاء
async function prepareDB(db: D1Database) {
  await db.prepare(`
    CREATE TABLE IF NOT EXISTS app_customers (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      phone TEXT,
      car TEXT,
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `).run();
}

// اختبار الـ API
app.get("/api/", (c) => {
  return c.json({ message: "Al-Asly System is running" });
});

// عرض العملاء
app.get("/api/customers", async (c) => {
  try {
    await prepareDB(c.env.DB);

    const result = await c.env.DB.prepare(
      "SELECT * FROM app_customers ORDER BY created_at DESC"
    ).all();

    return c.json(result.results);
  } catch (error) {
    console.error("Customers GET error:", error);
    return c.json({ error: "Database error", details: String(error) }, 500);
  }
});

// إضافة عميل
app.post("/api/customers", async (c) => {
  try {
    const data = await c.req.json<{
      name: string;
      phone?: string;
      car?: string;
      notes?: string;
    }>();

    if (!data.name?.trim()) {
      return c.json({ error: "اسم العميل مطلوب" }, 400);
    }

    await prepareDB(c.env.DB);

    await c.env.DB.prepare(`
      INSERT INTO app_customers (id, name, phone, car, notes)
      VALUES (?, ?, ?, ?, ?)
    `).bind(
      crypto.randomUUID(),
      data.name.trim(),
      data.phone || "",
      data.car || "",
      data.notes || ""
    ).run();

    return c.json({ success: true, message: "تم حفظ العميل بنجاح" });
  } catch (error) {
    console.error("Customers POST error:", error);
    return c.json({ error: "Database error", details: String(error) }, 500);
  }
});

// أي طلب API غير معروف يرجع JSON وليس واجهة البرنامج
app.all("/api/*", (c) => {
  return c.json({ error: "API route not found" }, 404);
});

// تشغيل واجهة البرنامج للروابط الأخرى
app.all("*", (c) => {
  return c.env.ASSETS.fetch(c.req.raw);
});

export default app;
