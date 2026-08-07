import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "CRM360 SaaS CRM marketing website preview";
export const size = {
  width: 1200,
  height: 630
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #f8fafc 0%, #dbeafe 45%, #ecfeff 100%)",
          color: "#0f172a",
          padding: 72,
          fontFamily: "Inter, Arial, sans-serif"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 34, fontWeight: 800 }}>
          <div
            style={{
              width: 64,
              height: 64,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 32,
              background: "#2563eb",
              color: "white"
            }}
          >
            C
          </div>
          CRM360
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ maxWidth: 900, fontSize: 78, lineHeight: 0.95, fontWeight: 800, letterSpacing: -2 }}>
            Sales, HRMS and invoicing in one powerful CRM
          </div>
          <div style={{ maxWidth: 760, color: "#475569", fontSize: 30, lineHeight: 1.35 }}>
            A premium revenue operating system for modern teams.
          </div>
        </div>
      </div>
    ),
    size
  );
}
