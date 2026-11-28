
import { useState } from "react";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("الرئيسية");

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

  const stats = [
    { title: "إيرادات اليوم", value: "0 جنيه", icon: "💰" },
    { title: "مصروفات اليوم", value: "0 جنيه", icon: "📉" },
    { title: "السيارات المستلمة", value: "0", icon: "🚘" },
    { title: "العملاء", value: "0", icon: "👥" },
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
          <h2 style={{ margin: "8px 0", color: "#ff9b36" }}>
            الأصلي
          </h2>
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
            <h2 style={{ margin: 0, fontSize: "21px" }}>
              {activePage}
            </h2>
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

        {activePage === "الرئيسية" ? (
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
              <p style={{
                color: "#d0d9e5",
                margin: 0,
                lineHeight: 1.8
              }}>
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
                  <p style={{
                    color: "#7d8999",
                    fontSize: "14px"
                  }}>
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
              <div style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "12px"
              }}>
                {["العملاء", "أوامر الشغل", "الفواتير", "المصروفات"].map((name) => (
                  <button
                    key={name}
                    onClick={() => setActivePage(name)}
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
                    + {name}
                  </button>
                ))}
              </div>
            </div>

            <div style={{
              background: "white",
              borderRadius: "12px",
              padding: "22px",
              marginTop: "20px"
            }}>
              <h3 style={{ marginTop: 0 }}>آخر النشاطات</h3>
              <p style={{ color: "#8993a2", fontSize: "14px" }}>
                لا توجد عمليات مسجلة حتى الآن.
              </p>
            </div>
          </>
        ) : (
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
              هذا القسم سيتم تجهيزه وربطه بقاعدة البيانات في الخطوات القادمة.
            </p>
            <button
              onClick={() => setActivePage("الرئيسية")}
              style={{
                background: "#ed8c2f",
                color: "white",
                border: "none",
                borderRadius: "8px",
                padding: "12px 22px",
                cursor: "pointer"
              }}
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

export default App;
