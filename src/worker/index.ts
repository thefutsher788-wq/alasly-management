
import { Hono } from "hono";

type Env = {
  DB: D1Database;
};

const app = new Hono<{ Bindings: Env }>();
// إنشاء جدول العملاء تلقائيًا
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

// اختبار الاتصال
app.get("/api/", (c) => {
  return c.json({ message: "Al-Asly System is running" });
});

// عرض العملاء
app.get("/api/customers", async (c) => {
  await prepareDB(c.env.DB);

  const result = await c.env.DB.prepare(
    "SELECT * FROM app_customers ORDER BY created_at DESC"
  ).all();

  return c.json(result.results);
});

// إضافة عميل جديد
app.post("/api/customers", async (c) => {
  const data = await c.req.json<{
    name: string;
    phone?: string;
    car?: string;
    notes?: string;
  }>();

  if (!data.name || !data.name.trim()) {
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
});

export default app;
