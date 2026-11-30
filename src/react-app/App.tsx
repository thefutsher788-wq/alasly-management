
import { useEffect, useState, type FormEvent, type CSSProperties } from "react";
import "./App.css";

type Customer = {
  id: number;
  name: string;
  phone: string | null;
  address: string | null;
  make: string | null;
  model: string | null;
  year: number | null;
  plate_number: string | null;
};

function App() {
  const [activePage, setActivePage] = useState("الرئيسية");
  const [customers, setCustomers] = useState<Customer[]>([]);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [plateNumber, setPlateNumber] = useState("");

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
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.details || data.error || "تعذر تحميل العملاء");
      }

      setCustomers(Array.isArray(data) ? data : []);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "تعذر الاتصال بقاعدة البيانات"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (activePage === "العملاء") {
      loadCustomers();
    }
  }, [activePage]);

  async function addCustomer(e: FormEvent<HTMLFormElement>) {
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
        body: JSON.stringify({
          name: name.trim(),
          phone,
          address,
          make,
          model,
          year,
          plate_number: plateNumber,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.details || result.error || "حدث خطأ أثناء الحفظ");
      }

      setName("");
      setPhone("");
      setAddress("");
      setMake("");
      setModel("");
      setYear("");
      setPlateNumber("");

      setMessage("تم حفظ العميل والسيارة بنجاح ✅");

      await loadCustomers();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "تعذر حفظ العميل"
      );
      setLoading(false);
    }
  }

  const filteredCustomers = customers.filter((customer) =>
    `${customer.name} ${customer.phone || ""} ${customer.make || ""} ${customer.model || ""} ${customer.plate_number || ""}`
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
            <h2 style={{ marginTop: 0 }}>👥 إدارة العملاء والسيارات</h2>
            <p style={{ color: "#8993a2" }}>
              تسجيل بيانات العميل وربط سيارته بملفه في قاعدة بيانات الأصلي.
            </p>

            <form onSubmit={addCustomer}>
              <h3>بيانات العميل</h3>

              <div style={formGrid}>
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
                  العنوان
                  <input
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="عنوان العميل"
                    style={inputStyle}
                  />
                </label>
              </div>

              <hr style={{
                border: 0,
                borderTop: "1px solid #eee",
                margin: "20px 0"
              }} />

              <h3>بيانات السيارة</h3>

              <div style={formGrid}>
                <label>
                  ماركة السيارة
                  <input
                    value={make}
                    onChange={(e) => setMake(e.target.value)}
                    placeholder="مثال: نيسان"
                    style={inputStyle}
                  />
                </label>

                <label>
                  موديل السيارة
                  <input
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    placeholder="مثال: صني"
                    style={inputStyle}
                  />
                </label>

                <label>
                  سنة الصنع
                  <input
                    type="number"
                    min="1900"
                    max="2100"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    placeholder="مثال: 2020"
                    style={inputStyle}
                  />
                </label>

                <label>
                  رقم اللوحة
                  <input
                    value={plateNumber}
                    onChange={(e) => setPlateNumber(e.target.value)}
                    placeholder="رقم لوحة السيارة"
                    style={inputStyle}
                  />
                </label>
              </div>

              <button type="submit" disabled={loading} style={saveButton}>
                {loading ? "جاري الحفظ..." : "حفظ العميل والسيارة"}
              </button>
            </form>

            {message && (
              <p style={{
                marginTop: "18px",
                color: message.includes("بنجاح") ? "#16834a" : "#c46b17",
                fontWeight: "bold"
              }}>
                {message}
              </p>
            )}

            <hr style={{
              border: 0,
              borderTop: "1px solid #eee",
              margin: "25px 0"
            }} />

            <h3>قائمة العملاء ({customers.length})</h3>

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ابحث بالاسم أو الهاتف أو السيارة أو اللوحة"
              style={inputStyle}
            />

            {loading && <p>جاري تحميل البيانات...</p>}

            {!loading && filteredCustomers.length === 0 && (
              <p style={{ color: "#8993a2" }}>
                لا يوجد عملاء مسجلون حتى الآن.
              </p>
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
                    {[
                      "اسم العميل",
                      "رقم الهاتف",
                      "العنوان",
                      "الماركة",
                      "الموديل",
                      "السنة",
                      "رقم اللوحة"
                    ].map((title) => (
                      <th key={title} style={cellStyle}>{title}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredCustomers.map((customer) => (
                    <tr key={customer.id}>
                      <td style={cellStyle}>{customer.name}</td>
                      <td style={cellStyle}>{customer.phone || "-"}</td>
                      <td style={cellStyle}>{customer.address || "-"}</td>
                      <td style={cellStyle}>{customer.make || "-"}</td>
                      <td style={cellStyle}>{customer.model || "-"}</td>
                      <td style={cellStyle}>{customer.year || "-"}</td>
                      <td style={cellStyle}>{customer.plate_number || "-"}</td>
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

const formGrid: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: "15px"
};

const inputStyle: CSSProperties = {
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

const saveButton: CSSProperties = {
  background: "#ed8c2f",
  color: "white",
  border: "none",
  borderRadius: "8px",
  padding: "13px 25px",
  cursor: "pointer",
  fontWeight: "bold"
};

const cellStyle: CSSProperties = {
  padding: "12px",
  borderBottom: "1px solid #eee"
};

export default App;
