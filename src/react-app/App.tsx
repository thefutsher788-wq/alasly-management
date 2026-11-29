
import { useEffect, useState } from "react";
import "./App.css";

type Customer = {
  id: string;
  name: string;
  phone: string;
  car: string;
  notes: string;
  created_at: string;
};

function App() {
  const [activePage, setActivePage] = useState("الرئيسية");
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [car, setCar] = useState("");
  const [notes, setNotes] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const menu = [
    { name: "الرئيسية", icon: "🏠" },
    { name: "العملاء", icon: "👥" },
    { name: "السيارات", icon: "🚘" },
    { name: "أوامر الشغل", icon: "🔧" },
    { name: "الفواتير", icon: "🧾" },
    { name: "الخزنة", icon: "💰" },
    { name: "المصروفات", icon: "📉" },
    { name: "المخزون", icon: "⚙️" },
    { name: "الموردين", icon: "📦" },
    { name: "التقارير", icon: "📊" },
    { name: "إعدادات النظام", icon: "⚙️" },
  ];

  async function loadCustomers() {
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/customers");

      if (!response.ok) {
        throw new Error("تعذر تحميل العملاء");
      }

      const data = await response.json();
      setCustomers(data);
    } catch {
      setMessage("تعذر الاتصال بقاعدة البيانات. تأكد من نشر السيرفر.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (activePage === "العملاء") {
      loadCustomers();
    }
  }, [activePage]);

  async function addCustomer(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim()) {
      setMessage("من فضلك اكتب اسم العميل");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/customers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, car, notes }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "حدث خطأ أثناء الحفظ");
      }

      setName("");
      setPhone("");
      setCar("");
      setNotes("");
      setMessage("تم حفظ العميل بنجاح ✅");
      await loadCustomers();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "تعذر حفظ العميل"
      );
    } finally {
      setLoading(false);
    }
  }

  const filteredCustomers = customers.filter((customer) =>
    `${customer.name} ${customer.phone} ${customer.car}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const stats = [
    { title: "إيرادات اليوم", value: "0 جنيه", icon: "💰" },
    { title: "مصروفات اليوم", value: "0 جنيه", icon: "📉" },
    { title: "السيارات المستلمة", value: "0", icon: "🚘" },
    { title: "العملاء", value: String(customers.length), icon: "👥" },
  ];

  return (
    <div dir="rtl" style={{
      minHeight: "100vh",
      background: "#f3f5f9",
      fontFamily: "Arial, sans-serif",
      color: "#17243a"
    }}>
      <aside style={{
        width: "240px",
        background: "#14243b",
        color: "white",
        position: "fixed",
        right: 0,
        top: 0,
        bottom: 0,
        padding: "25px 15px",
        boxSizing: "border-box",
        overflowY: "auto"
      }}>
        <div style={{
          textAlign: "center",
          paddingBottom: "25px",
          borderBottom: "1px solid #34445b"
        }}>
          <div style={{ fontSize: "42px" }}>🚗</div>
          <h2 style={{ margin: "8px 0", color: "#ff9b36" }}>الأصلي</h2>
          <div style={{ fontSize: "13px", color: "#d4dce7" }}>
            لصيانة السيارات
          </div>
          <div style={{
            marginTop: "15px",
            fontSize: "12px",
            background: "#263b56",
            padding: "8px",
            borderRadius: "7px"
          }}>
            فرع قويسنا
          </div>
        </div>

        <div style={{ marginTop: "25px" }}>
          {menu.map((item) => (
            <button
              key={item.name}
              onClick={() => setActivePage(item.name)}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "12px",
                marginBottom: "5px",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                textAlign: "right",
                color: "white",
                background: activePage === item.name ? "#ed8c2f" : "transparent",
                fontSize: "14px"
              }}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </div>

        <div style={{
          marginTop: "30px",
          textAlign: "center",
          color: "#aebdce",
          fontSize: "11px"
        }}>
          نظام إدارة الأصلي
          <br />
          الإصدار الأول
        </div>
      </aside>

      <main style={{
        marginRight: "240px",
        padding: "25px",
        boxSizing: "border-box"
      }}>
        <header style={{
          background: "white",
          padding: "18px 22px",
          borderRadius: "12px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "12px",
          flexWrap: "wrap",
          boxShadow: "0 2px 10px #17243a0a"
        }}>
          <div>
            <h2 style={{ margin: 0, fontSize: "21px" }}>{activePage}</h2>
            <p style={{
              color: "#8993a2",
              margin: "7px 0 0",
              fontSize: "13px"
            }}>
              نظام إدارة وحسابات الأصلي لصيانة السيارات
            </p>
          </div>
          <div style={{
            background: "#fff3e7",
            color: "#c46b17",
            padding: "10px 15px",
            borderRadius: "8px",
            fontSize: "13px"
          }}>
            👤 المدير
          </div>
        </header>

        {activePage === "الرئيسية" && (
          <>
            <div style={{
              background: "#14243b",
              color: "white",
              borderRadius: "14px",
              padding: "28px",
              marginTop: "25px"
            }}>
              <h1 style={{ margin: "0 0 10px", fontSize: "25px" }}>
                أهلاً بك في الأصلي لصيانة السيارات
              </h1>
              <p style={{ color: "#d0d9e5", margin: 0, lineHeight: 1.8 }}>
                لوحة التحكم الرئيسية لإدارة الورشة والعملاء والفواتير والحسابات.
              </p>
            </div>

            <h3 style={{ marginTop: "30px" }}>ملخص اليوم</h3>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
              gap: "15px"
            }}>
              {stats.map((item) => (
                <div key={item.title} style={{
                  background: "white",
                  borderRadius: "12px",
                  padding: "22px",
                  boxShadow: "0 2px 10px #17243a0a"
                }}>
                  <div style={{ fontSize: "27px" }}>{item.icon}</div>
                  <p style={{ color: "#7d8999", fontSize: "14px" }}>
                    {item.title}
                  </p>
                  <h2 style={{ margin: 0, color: "#14243b" }}>
                    {item.value}
                  </h2>
                </div>
              ))}
            </div>

            <div style={{
              background: "white",
              borderRadius: "12px",
              padding: "22px",
              marginTop: "25px"
            }}>
              <h3 style={{ marginTop: 0 }}>اختصارات سريعة</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                {["العملاء", "أوامر الشغل", "الفواتير", "المصروفات"].map((item) => (
                  <button
                    key={item}
                    onClick={() => setActivePage(item)}
                    style={{
                      background: "#fff3e7",
                      color: "#b96718",
                      border: "1px solid #f4d5b5",
                      borderRadius: "8px",
                      padding: "13px 20px",
                      cursor: "pointer",
                      fontWeight: "bold"
                    }}
                  >
                    + {item}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {activePage === "العملاء" && (
          <div style={{
            background: "white",
            padding: "25px",
            borderRadius: "12px",
            marginTop: "25px"
          }}>
            <h2 style={{ marginTop: 0 }}>👥 إدارة العملاء</h2>
            <p style={{ color: "#8993a2" }}>
              تسجيل بيانات العملاء وحفظها في قاعدة بيانات الأصلي.
            </p>

            <form onSubmit={addCustomer}>
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "15px"
              }}>
                <label>
                  اسم العميل *
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="اسم العميل"
                    required
                    style={inputStyle}
                  />
                </label>

                <label>
                  رقم الهاتف
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="01xxxxxxxxx"
                    style={inputStyle}
                  />
                </label>

                <label>
                  السيارة
                  <input
                    value={car}
                    onChange={(e) => setCar(e.target.value)}
                    placeholder="مثال: نيسان صني"
                    style={inputStyle}
                  />
                </label>

                <label>
                  ملاحظات
                  <input
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="ملاحظات عن العميل"
                    style={inputStyle}
                  />
                </label>
              </div>

              <button type="submit" disabled={loading} style={saveButton}>
                {loading ? "جاري الحفظ..." : "حفظ العميل"}
              </button>
            </form>

            {message && (
              <p style={{ marginTop: "18px", color: "#b96718" }}>
                {message}
              </p>
            )}

            <hr style={{ border: 0, borderTop: "1px solid #eee", margin: "25px 0" }} />

            <h3>قائمة العملاء ({customers.length})</h3>

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ابحث بالاسم أو رقم الهاتف أو السيارة"
              style={inputStyle}
            />

            {loading && <p>جاري تحميل البيانات...</p>}

            {!loading && filteredCustomers.length === 0 && (
              <p style={{ color: "#8993a2" }}>لا يوجد عملاء مسجلون حتى الآن.</p>
            )}

            <div style={{ overflowX: "auto" }}>
              <table style={{
                width: "100%",
                borderCollapse: "collapse",
                marginTop: "15px",
                textAlign: "right"
              }}>
                <thead>
                  <tr style={{ background: "#f3f5f9" }}>
                    {["اسم العميل", "رقم الهاتف", "السيارة", "ملاحظات"].map((title) => (
                      <th key={title} style={cellStyle}>{title}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredCustomers.map((customer) => (
                    <tr key={customer.id}>
                      <td style={cellStyle}>{customer.name}</td>
                      <td style={cellStyle}>{customer.phone || "-"}</td>
                      <td style={cellStyle}>{customer.car || "-"}</td>
                      <td style={cellStyle}>{customer.notes || "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activePage !== "الرئيسية" && activePage !== "العملاء" && (
          <div style={{
            background: "white",
            padding: "35px",
            borderRadius: "12px",
            marginTop: "25px",
            textAlign: "center"
          }}>
            <div style={{ fontSize: "42px" }}>🚧</div>
            <h2>{activePage}</h2>
            <p style={{ color: "#8993a2" }}>
              سيتم تجهيز هذا القسم في الخطوات القادمة.
            </p>
            <button
              onClick={() => setActivePage("الرئيسية")}
              style={saveButton}
            >
              العودة للرئيسية
            </button>
          </div>
        )}

        <footer style={{
          textAlign: "center",
          color: "#8993a2",
          fontSize: "12px",
          marginTop: "35px"
        }}>
          الأصلي لصيانة السيارات | 01277476509
        </footer>
      </main>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  display: "block",
  width: "100%",
  boxSizing: "border-box",
  padding: "12px",
  marginTop: "8px",
  marginBottom: "15px",
  border: "1px solid #dce1e8",
  borderRadius: "8px",
  fontSize: "14px"
};

const saveButton: React.CSSProperties = {
  background: "#ed8c2f",
  color: "white",
  border: "none",
  borderRadius: "8px",
  padding: "13px 25px",
  cursor: "pointer",
  fontWeight: "bold"
};

const cellStyle: React.CSSProperties = {
  padding: "12px",
  borderBottom: "1px solid #eee"
};

export default App;
