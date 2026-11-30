
import { Hono } from "hono";

type Env = {
  DB: D1Database;
  ASSETS: Fetcher;
};

const app = new Hono<{ Bindings: Env }>();

// اختبار النظام
app.get("/api/", (c) => {
  return c.json({ message: "Al-Asly System is running" });
});

// عرض العملاء
app.get("/api/customers", async (c) => {
  try {
    const result = await c.env.DB.prepare(`
      SELECT
        customers.id,
        customers.name,
        customers.phone,
        customers.address,
        (
          SELECT make FROM vehicles
          WHERE customer_id = customers.id
          ORDER BY id DESC LIMIT 1
        ) AS make,
        (
          SELECT model FROM vehicles
          WHERE customer_id = customers.id
          ORDER BY id DESC LIMIT 1
        ) AS model,
        (
          SELECT year FROM vehicles
          WHERE customer_id = customers.id
          ORDER BY id DESC LIMIT 1
        ) AS year,
        (
          SELECT plate_number FROM vehicles
          WHERE customer_id = customers.id
          ORDER BY id DESC LIMIT 1
        ) AS plate_number
      FROM customers
      ORDER BY customers.id DESC
    `).all();

    return c.json(result.results);
  } catch (error) {
    return c.json({ error: "Database error", details: String(error) }, 500);
  }
});

// تسجيل عميل وسيارته الأولى
app.post("/api/customers", async (c) => {
  try {
    const data = await c.req.json<{
      name: string;
      phone?: string;
      address?: string;
      make?: string;
      model?: string;
      year?: number | string;
      plate_number?: string;
    }>();

    if (!data.name?.trim()) {
      return c.json({ error: "اسم العميل مطلوب" }, 400);
    }

    const customer = await c.env.DB.prepare(`
      INSERT INTO customers (name, phone, address)
      VALUES (?, ?, ?)
    `).bind(
      data.name.trim(),
      data.phone || "",
      data.address || ""
    ).run();

    const customerId = customer.meta.last_row_id;

    if (data.make || data.model || data.plate_number) {
      await c.env.DB.prepare(`
        INSERT INTO vehicles
        (customer_id, make, model, year, plate_number)
        VALUES (?, ?, ?, ?, ?)
      `).bind(
        customerId,
        data.make || "",
        data.model || "",
        data.year ? Number(data.year) : null,
        data.plate_number || ""
      ).run();
    }

    return c.json({
      success: true,
      message: "تم حفظ العميل والسيارة بنجاح",
      customer_id: customerId
    });
  } catch (error) {
    return c.json({ error: "Database error", details: String(error) }, 500);
  }
});

// عرض كل السيارات مع أسماء أصحابها
app.get("/api/vehicles", async (c) => {
  try {
    const result = await c.env.DB.prepare(`
      SELECT
        vehicles.id,
        vehicles.customer_id,
        customers.name AS customer_name,
        customers.phone,
        vehicles.make,
        vehicles.model,
        vehicles.year,
        vehicles.plate_number
      FROM vehicles
      LEFT JOIN customers ON customers.id = vehicles.customer_id
      ORDER BY vehicles.id DESC
    `).all();

    return c.json(result.results);
  } catch (error) {
    return c.json({ error: "Database error", details: String(error) }, 500);
  }
});

// إضافة سيارة لعميل مسجل
app.post("/api/vehicles", async (c) => {
  try {
    const data = await c.req.json<{
      customer_id: number;
      make?: string;
      model?: string;
      year?: number | string;
      plate_number?: string;
    }>();

    if (!data.customer_id) {
      return c.json({ error: "يجب اختيار العميل" }, 400);
    }

    const customer = await c.env.DB.prepare(
      "SELECT id FROM customers WHERE id = ?"
    ).bind(data.customer_id).first();

    if (!customer) {
      return c.json({ error: "العميل غير موجود" }, 404);
    }

    await c.env.DB.prepare(`
      INSERT INTO vehicles
      (customer_id, make, model, year, plate_number)
      VALUES (?, ?, ?, ?, ?)
    `).bind(
      data.customer_id,
      data.make || "",
      data.model || "",
      data.year ? Number(data.year) : null,
      data.plate_number || ""
    ).run();

    return c.json({
      success: true,
      message: "تمت إضافة السيارة بنجاح"
    });
  } catch (error) {
    return c.json({ error: "Database error", details: String(error) }, 500);
  }
});

// أي مسار API غير معروف
app.all("/api/*", (c) => {
  return c.json({ error: "API route not found" }, 404);
});

// عرض واجهة البرنامج
app.all("*", (c) => {
  return c.env.ASSETS.fetch(c.req.raw);
});

export default app;
