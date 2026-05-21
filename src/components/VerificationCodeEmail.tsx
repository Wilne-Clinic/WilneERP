// src/components/VerificationCodeEmail.tsx

export const VerificationCodeEmail = ({ code, reference }: { code: string; reference: string; }) => (
  <div style={{ fontFamily: "system-ui, -apple-system, sans-serif", backgroundColor: "#f9fafb", padding: "40px 16px" }}>
    <div style={{ maxWidth: "600px", margin: "0 auto", backgroundColor: "#ffffff", borderRadius: "8px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", overflow: "hidden" }}>

      {/* Header */}
      <div style={{ backgroundColor: "#0d7a8a", padding: "40px 32px", textAlign: "center" }}>
        <h1 style={{ margin: "0", color: "#ffffff", fontSize: "28px", fontWeight: "700", letterSpacing: "-0.5px" }}>
          Verify Your Identity
        </h1>
      </div>

      {/* Main Content */}
      <div style={{ padding: "40px 32px", textAlign: "center" }}>

        {/* Explanation */}
        <p style={{ margin: "0 0 32px 0", color: "#6b7280", fontSize: "15px", lineHeight: "1.6", maxWidth: "100%" }}>
          Your verification code is valid for <span style={{ fontWeight: "700", color: "#1f2937" }}>10 minutes</span>. Please <span style={{ fontWeight: "700", textDecoration: "underline", color: "#1f2937" }}>DO NOT</span> share this code with anyone.
        </p>

        {/* Code Display - Hero Element */}
        <div style={{ backgroundColor: "#f0fdf4", border: "2px solid #0d7a8a", borderRadius: "8px", padding: "32px 24px", margin: "32px 0" }}>
          <p style={{ margin: "0 0 12px 0", color: "#6b7280", fontSize: "13px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.8px" }}>
            Verification Code
          </p>
          <p style={{ margin: "0", color: "#0d7a8a", fontSize: "48px", fontWeight: "900", letterSpacing: "6px", fontFamily: "\"Courier New\", monospace" }}>
            {code}
          </p>
        </div>

        {/* Reference Code */}
        <p style={{ margin: "24px 0 0 0", color: "#9ca3af", fontSize: "12px", fontFamily: "\"Courier New\", monospace", letterSpacing: "0.3px" }}>
          Reference: <span style={{ fontWeight: "600", color: "#6b7280" }}>{reference}</span>
        </p>

        {/* Divider */}
        <div style={{ borderTop: "1px solid #e5e7eb", margin: "32px 0" }}></div>

        {/* Security Notice */}
        <p style={{ margin: "0", color: "#6b7280", fontSize: "13px", lineHeight: "1.6" }}>
          If you didn&apos;t request this verification code, please ignore this email. Your account security is important to us.
        </p>

      </div>

      {/* Footer */}
      <div style={{ backgroundColor: "#f9fafb", padding: "24px 32px", borderTop: "1px solid #e5e7eb", textAlign: "center" }}>
        <p style={{ margin: "0", color: "#9ca3af", fontSize: "12px", lineHeight: "1.5" }}>
          Wilne Clinic © 2026 · All rights reserved
        </p>
      </div>

    </div>
  </div>
);
