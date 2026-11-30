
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

// عرض العملاء وسياراتهم
app.get("/api/customers", async (c) => {
  try {
    const result = await c.env.DB.prepare(`
      SELECT
        customers.id,
        customers.name,
        customers.phone,
        customers.address,
        vehicles.make,
        vehicles.model,
        vehicles.year,
        vehicles.plate_number
      FROM customers
      LEFT JOIN vehicles
        ON vehicles.customer_id = customers.id
      ORDER BY customers.id DESC
    `).all();

    return c.json(result.results);
  } catch (error) {
    console.error(error);
    return c.json({
      error: "Database error",
      details: String(error)
    }, 500);
  }
});

// تسجيل عميل وسيارته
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
    console.error("Save customer error:", error);

    return c.json({
      error: "Database error",
      details: String(error)
    }, 500);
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
