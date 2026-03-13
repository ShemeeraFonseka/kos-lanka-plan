import { useState } from "react";

const COLORS = {
  brand: {
    deep: "#1A3C2B",
    mid: "#2D6A4F",
    fresh: "#52B788",
    canopy: "#95D5B2",
    mist: "#D8F3DC",
  },
  accent: { gold: "#C9973A", brown: "#7D4E2D", clay: "#C4845A" },
  state: {
    success: "#40916C",
    warning: "#E9C46A",
    danger: "#E63946",
    info: "#4895EF",
  },
  neutral: {
    bg: "#F4F1EC",
    card: "#FFFFFF",
    border: "#E4DDD4",
    muted: "#7A7067",
    body: "#2E2A25",
    heading: "#1A1614",
  },
};

const sections = [
  "Colors & Theme",
  "Sidebar & Navigation",
  "HR Recruitment Screens",
  "Investor Dashboard",
  "Third-Party Components",
  "Screen Flow",
];

const sidebarRoles = [
  {
    role: "SuperAdmin",
    badge: "#E63946",
    items: [
      { section: "CORE", items: ["Dashboard"] },
      {
        section: "PLANTATION & FARM",
        items: [
          "Land & Plot Registry",
          "Crop Planning",
          "Farmer Management",
          "Input Management",
          "Field Activities",
          "Environmental Data",
        ],
      },
      {
        section: "PRODUCTION",
        items: [
          "Raw Material Intake",
          "Batch Processing",
          "Quality Assurance",
          "Inventory & Warehouse",
          "Production Costs",
        ],
      },
      {
        section: "EXPORT & SUPPLY",
        items: [
          "Orders & Fulfillment",
          "Shipment Tracking",
          "Export Documents",
          "Logistics Partners",
          "Traceability",
        ],
      },
      {
        section: "INVESTOR RELATIONS",
        items: [
          "Investor Registry",
          "Investment Plans",
          "Fund Tracking",
          "ROI & Distributions",
          "Legal Agreements",
        ],
      },
      {
        section: "FINANCE",
        items: [
          "General Ledger",
          "Budgeting & Forecasting",
          "Expenses & Revenue",
          "Tax Management",
          "Financial Reports",
        ],
      },
      {
        section: "SALES & MARKET",
        items: [
          "Customers & Distributors",
          "Orders & Invoicing",
          "Pricing & Margins",
          "Market Intelligence",
        ],
      },
      {
        section: "HUMAN RESOURCES",
        items: [
          "Employees",
          "Recruitment",
          "Attendance & Leave",
          "Payroll & Benefits",
          "Performance",
          "Training & Compliance",
        ],
      },
      {
        section: "ADMINISTRATION",
        items: [
          "User Management",
          "Roles & Permissions",
          "Audit Logs",
          "System Configuration",
          "Backup & Security",
        ],
      },
    ],
  },
  {
    role: "Board / Directors",
    badge: "#2D6A4F",
    items: [
      { section: "CORE", items: ["Dashboard (Strategic)"] },
      {
        section: "INVESTOR RELATIONS",
        items: ["Investor Registry", "ROI & Distributions", "Legal Agreements"],
      },
      {
        section: "FINANCE",
        items: ["Financial Reports", "Budgeting & Forecasting"],
      },
      {
        section: "PLANTATION & FARM",
        items: ["Land & Plot Registry (read)", "Crop Planning (read)"],
      },
      {
        section: "EXPORT & SUPPLY",
        items: ["Shipment Tracking (read)", "Export Documents (read)"],
      },
    ],
  },
  {
    role: "AGM",
    badge: "#4895EF",
    items: [
      { section: "CORE", items: ["Dashboard"] },
      { section: "PLANTATION & FARM", items: ["All sub-items"] },
      { section: "PRODUCTION", items: ["All sub-items"] },
      { section: "EXPORT & SUPPLY", items: ["All sub-items"] },
      { section: "INVESTOR RELATIONS", items: ["All sub-items"] },
      { section: "FINANCE", items: ["All sub-items"] },
      { section: "SALES & MARKET", items: ["All sub-items"] },
      { section: "HUMAN RESOURCES", items: ["All sub-items"] },
    ],
  },
  {
    role: "Finance Staff",
    badge: "#C9973A",
    items: [
      { section: "CORE", items: ["Dashboard"] },
      {
        section: "FINANCE",
        items: [
          "General Ledger",
          "Budgeting & Forecasting",
          "Expenses & Revenue",
          "Tax Management",
          "Financial Reports",
        ],
      },
      {
        section: "INVESTOR RELATIONS",
        items: ["Fund Tracking", "ROI & Distributions"],
      },
      {
        section: "EXPORT & SUPPLY",
        items: ["Export Documents", "Logistics (cost view)"],
      },
    ],
  },
  {
    role: "HR Staff",
    badge: "#E9C46A",
    items: [
      { section: "CORE", items: ["Dashboard"] },
      {
        section: "HUMAN RESOURCES",
        items: [
          "Employees",
          "Recruitment",
          "Attendance & Leave",
          "Payroll & Benefits",
          "Performance",
          "Training & Compliance",
        ],
      },
    ],
  },
  {
    role: "Export Officer",
    badge: "#52B788",
    items: [
      { section: "CORE", items: ["Dashboard"] },
      {
        section: "EXPORT & SUPPLY",
        items: [
          "Orders & Fulfillment",
          "Shipment Tracking",
          "Export Documents",
          "Logistics Partners",
          "Traceability",
        ],
      },
      {
        section: "PRODUCTION",
        items: ["Batch Processing (read)", "Quality Assurance (read)"],
      },
      {
        section: "SALES & MARKET",
        items: ["Orders & Invoicing", "Customers (read)"],
      },
    ],
  },
  {
    role: "Investor Portal",
    badge: "#C9973A",
    items: [
      {
        section: "TOP NAV ONLY",
        items: [
          "My Portfolio",
          "ROI & Returns",
          "Documents",
          "Secure Messages",
          "Account Settings",
        ],
      },
    ],
  },
];

const hrScreens = [
  {
    name: "Recruitment Dashboard",
    desc: "Overview with KPI cards and pipeline funnel",
    elements: [
      "KPI: Open Positions, Applications This Week, Interviews Today, Offers Pending",
      "Pipeline funnel chart: Applied → Screened → Interviewed → Offered → Hired",
      "Recent activity feed",
      "Quick action buttons",
    ],
    tag: "Overview",
    tagColor: "#4895EF",
  },
  {
    name: "Job Postings List",
    desc: "All job posts in a filterable table",
    elements: [
      "Table: Title, Department, Zone/Branch, Posted, Applicants, Status",
      "Filters: Department, Location, Status (Open/Closed/Draft)",
      "Actions: Create New, Edit, Close, Duplicate",
      "Status badges: Open (green), Closed (grey), Draft (yellow)",
    ],
    tag: "List",
    tagColor: "#2D6A4F",
  },
  {
    name: "Create / Edit Job Post",
    desc: "Full form to define a job opening",
    elements: [
      "Job title, Department, Reporting To",
      "Location (Zone → Region → Branch cascade)",
      "Rich text description + requirements",
      "Salary range (internal only toggle)",
      "Deadline, Vacancies count",
      "Publish / Save Draft buttons",
    ],
    tag: "Form",
    tagColor: "#7D4E2D",
  },
  {
    name: "Applications Pipeline",
    desc: "Kanban board view of all candidates",
    elements: [
      "Columns: New → Screening → Interview Scheduled → Offer Sent → Hired / Rejected",
      "Candidate cards: Name, Applied date, CV icon, stage notes",
      "Drag-to-move or dropdown stage change",
      "Filter by job post or department",
    ],
    tag: "Kanban",
    tagColor: "#C9973A",
  },
  {
    name: "Candidate Profile",
    desc: "Full candidate detail and action hub",
    elements: [
      "Personal info, contact, applied position",
      "In-app PDF CV viewer",
      "Application timeline / audit trail",
      "Interview notes panel (HR internal)",
      "Action bar: Schedule Interview | Send Offer | Reject",
    ],
    tag: "Detail",
    tagColor: "#40916C",
  },
  {
    name: "Interview Scheduler",
    desc: "Calendar-based interview management",
    elements: [
      "Weekly/monthly calendar view",
      "Schedule modal: Date, time, format, interviewer",
      "Auto email trigger to candidate",
      "Interview feedback form post-completion",
      "Conflict detection for interviewer availability",
    ],
    tag: "Calendar",
    tagColor: "#4895EF",
  },
  {
    name: "Offer Management",
    desc: "Generate and track job offers",
    elements: [
      "Generate offer letter from template",
      "Pre-fill from candidate + job data",
      "Send via email, track: Sent / Viewed / Accepted / Declined",
      "Counter-offer notes",
      "Expiry date setting",
    ],
    tag: "Form",
    tagColor: "#7D4E2D",
  },
  {
    name: "Onboarding Checklist",
    desc: "Post-hire document and setup tracking",
    elements: [
      "Document collection: NIC, certificates, bank details",
      "IT account creation request",
      "Access provisioning checklist",
      "Probation period tracker",
      "Progress bar by completion %",
    ],
    tag: "Checklist",
    tagColor: "#52B788",
  },
  {
    name: "HR Reports",
    desc: "Recruitment analytics and metrics",
    elements: [
      "Time-to-hire per department (bar chart)",
      "Source of hire breakdown (donut chart)",
      "Offer acceptance rate (KPI card)",
      "Department-wise open vs filled (stacked bar)",
      "Export to PDF / Excel",
    ],
    tag: "Reports",
    tagColor: "#E9C46A",
  },
];

const investorCharts = [
  {
    zone: "Top Row — KPI Cards",
    charts: [
      "Total Invested (LKR/USD)",
      "Current Portfolio Value",
      "Total ROI Earned",
      "Next Payout Date",
    ],
    type: "kpi",
    col: "4 cards × 25% width",
  },
  {
    zone: "Left Main (60%)",
    charts: [
      "Investment Value Over Time — Line chart (24 months)",
      "ROI Earned Per Quarter — Bar chart",
      "Top Export Markets contribution — Horizontal Bar",
    ],
    type: "primary",
    col: "60% width, stacked",
  },
  {
    zone: "Right Panel (40%)",
    charts: [
      "Portfolio Breakdown by Plan — Donut chart",
      "Cumulative Returns Trend — Area chart",
      "Upcoming Payout Schedule — List",
    ],
    type: "secondary",
    col: "40% width, stacked",
  },
  {
    zone: "Bottom Row",
    charts: [
      "Shipment Map — World map with destination pins",
      "Freight Cost Split: Air vs Sea — Grouped Bar",
      "Recent Transactions Table",
    ],
    type: "bottom",
    col: "Full width, 3 columns",
  },
];

const thirdParty = [
  {
    category: "📊 Charts",
    libs: [
      {
        name: "Recharts",
        use: "Primary — Line, Bar, Area charts. Internal BMS dashboards.",
        why: "React-native, lightweight, excellent TypeScript support",
      },
      {
        name: "ApexCharts",
        use: "Donut, Radial, Heatmaps. Investor Dashboard.",
        why: "More visually polished for investor-facing charts",
      },
      {
        name: "react-leaflet",
        use: "Plantation land map, shipment destination world map",
        why: "OpenStreetMap based, free, customizable",
      },
    ],
  },
  {
    category: "📋 Tables",
    libs: [
      {
        name: "TanStack Table v8",
        use: "All data tables — sorting, filtering, pagination",
        why: "Headless, most powerful, works with any UI",
      },
      {
        name: "AG Grid Community",
        use: "Finance ledger, export pricing grids (Excel-like)",
        why: "When you need Excel-grade in-cell editing",
      },
    ],
  },
  {
    category: "📝 Forms",
    libs: [
      {
        name: "React Hook Form",
        use: "All data entry forms",
        why: "Best performance, minimal re-renders",
      },
      {
        name: "Zod",
        use: "Schema validation paired with RHF",
        why: "TypeScript-first, clean error messages",
      },
    ],
  },
  {
    category: "🎨 UI Components",
    libs: [
      {
        name: "shadcn/ui",
        use: "Cards, dialogs, dropdowns, badges, tabs",
        why: "Copy-paste, fully customizable, no lock-in",
      },
      {
        name: "Lucide React",
        use: "All sidebar and UI icons",
        why: "Consistent 24px set, 1000+ icons, free",
      },
      {
        name: "Radix UI",
        use: "Accessible modals, tooltips, popovers",
        why: "shadcn/ui is built on it — already included",
      },
    ],
  },
  {
    category: "📅 Date & Calendar",
    libs: [
      {
        name: "react-big-calendar",
        use: "Interview scheduling calendar",
        why: "Full-featured, supports month/week/day views",
      },
      {
        name: "date-fns",
        use: "All date calculations and formatting",
        why: "Tree-shakeable, no moment.js bloat",
      },
    ],
  },
  {
    category: "📁 File Handling",
    libs: [
      {
        name: "react-pdf-viewer",
        use: "In-app CV and document preview",
        why: "No external tab needed, works in modal",
      },
      {
        name: "react-dropzone",
        use: "File uploads — docs, plantation photos, compliance",
        why: "Simple, drag-and-drop ready",
      },
      {
        name: "SheetJS (xlsx)",
        use: "Export operational data to Excel",
        why: "Industry standard, handles complex sheets",
      },
    ],
  },
  {
    category: "📤 Export & Reports",
    libs: [
      {
        name: "jsPDF + html2canvas",
        use: "Generate PDF investor statements & reports",
        why: "Render any React component to PDF",
      },
      {
        name: "react-email",
        use: "Offer letter and notification email templates",
        why: "Build email templates in React, preview live",
      },
    ],
  },
  {
    category: "🔒 Security",
    libs: [
      {
        name: "otplib",
        use: "TOTP-based 2FA for investor portal + finance staff",
        why: "RFC-compliant, works with Google Authenticator",
      },
      {
        name: "react-otp-input",
        use: "OTP input UI component",
        why: "Polished 6-digit input with auto-focus",
      },
    ],
  },
  {
    category: "🔔 Notifications",
    libs: [
      {
        name: "Sonner",
        use: "Toast notifications across the app",
        why: "Beautiful defaults, stacking, promise support",
      },
    ],
  },
  {
    category: "🗃️ State Management",
    libs: [
      {
        name: "Redux Toolkit",
        use: "Complex global state (SRS specifies Redux)",
        why: "Required per SRS spec for web portal",
      },
      {
        name: "React Query (TanStack)",
        use: "Server state, caching, background sync",
        why: "Pairs perfectly with RTK for API data",
      },
    ],
  },
];

const screenFlow = [
  {
    entry: "Login",
    branches: [
      {
        role: "SuperAdmin / Management",
        path: [
          "Login + MFA",
          "Strategic Dashboard",
          "Any Module",
          "Reports & Approvals",
        ],
      },
      {
        role: "Plantation / Field Staff",
        path: [
          "Login",
          "Field Dashboard",
          "Field Activities",
          "Data Entry",
          "Submit",
        ],
      },
      {
        role: "Finance Staff",
        path: [
          "Login + MFA",
          "Finance Dashboard",
          "Ledger / Reports",
          "Investor Funds",
          "Approvals",
        ],
      },
      {
        role: "Export Officer",
        path: [
          "Login",
          "Export Dashboard",
          "Orders",
          "Shipment",
          "Documents",
          "Traceability",
        ],
      },
      {
        role: "HR Staff",
        path: [
          "Login",
          "HR Dashboard",
          "Job Posts",
          "Applications",
          "Candidate",
          "Interview / Offer",
        ],
      },
      {
        role: "Investor",
        path: [
          "Investor Portal Login + 2FA",
          "Portfolio Dashboard",
          "ROI & Returns",
          "Documents",
          "Messages",
        ],
      },
    ],
  },
];

export default function App() {
  const [activeSection, setActiveSection] = useState("Colors & Theme");
  const [activeRole, setActiveRole] = useState(0);
  const [expandedSections, setExpandedSections] = useState({});

  const toggleSection = (key) =>
    setExpandedSections((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div
      style={{
        fontFamily: "'DM Sans', sans-serif",
        background: COLORS.neutral.bg,
        minHeight: "100vh",
        color: COLORS.neutral.body,
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Inter:wght@600;700&display=swap"
        rel="stylesheet"
      />

      {/* Header */}
      <div
        style={{
          background: COLORS.brand.deep,
          padding: "0 32px",
          display: "flex",
          alignItems: "center",
          gap: 16,
          height: 64,
          position: "sticky",
          top: 0,
          zIndex: 100,
          boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 8,
            background: COLORS.brand.fresh,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "Inter",
            fontWeight: 700,
            color: COLORS.brand.deep,
            fontSize: 16,
          }}
        >
          K
        </div>
        <div>
          <div
            style={{
              fontFamily: "Inter",
              fontWeight: 700,
              color: "#fff",
              fontSize: 16,
              lineHeight: 1.2,
            }}
          >
            KOS Lanka BMS
          </div>
          <div
            style={{
              fontSize: 11,
              color: COLORS.brand.canopy,
              letterSpacing: "0.05em",
            }}
          >
            UI PLANNING DOCUMENT v1.0
          </div>
        </div>
        <div
          style={{
            marginLeft: "auto",
            display: "flex",
            gap: 8,
            flexWrap: "wrap",
          }}
        >
          {sections.map((s) => (
            <button
              key={s}
              onClick={() => setActiveSection(s)}
              style={{
                padding: "6px 14px",
                borderRadius: 20,
                border: "none",
                cursor: "pointer",
                fontSize: 12,
                fontWeight: 500,
                fontFamily: "DM Sans",
                background:
                  activeSection === s
                    ? COLORS.brand.fresh
                    : "rgba(255,255,255,0.1)",
                color:
                  activeSection === s ? COLORS.brand.deep : COLORS.brand.canopy,
                transition: "all 0.2s",
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 24px" }}>
        {/* SECTION: Colors & Theme */}
        {activeSection === "Colors & Theme" && (
          <div>
            <SectionHeader
              title="Colors & Theme"
              subtitle="Complete visual identity system for KOS Lanka BMS"
            />

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 24,
                marginBottom: 24,
              }}
            >
              <Card title="🌿 Brand Colors — Plantation Scale">
                {Object.entries({
                  "Plantation Deep #1A3C2B": "#1A3C2B",
                  "Forest Mid #2D6A4F": "#2D6A4F",
                  "Leaf Fresh #52B788": "#52B788",
                  "Canopy Light #95D5B2": "#95D5B2",
                  "Mist #D8F3DC": "#D8F3DC",
                }).map(([name, hex]) => (
                  <div
                    key={hex}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      marginBottom: 10,
                    }}
                  >
                    <div
                      style={{
                        width: 48,
                        height: 32,
                        borderRadius: 6,
                        background: hex,
                        border: "1px solid rgba(0,0,0,0.1)",
                        flexShrink: 0,
                      }}
                    />
                    <div>
                      <div
                        style={{
                          fontSize: 13,
                          fontWeight: 600,
                          color: COLORS.neutral.heading,
                        }}
                      >
                        {name}
                      </div>
                      <div
                        style={{ fontSize: 11, color: COLORS.neutral.muted }}
                      >
                        {name.includes("Deep")
                          ? "Sidebar, top nav, headings"
                          : name.includes("Mid")
                            ? "Buttons, active nav"
                            : name.includes("Fresh")
                              ? "Hover, success, highlights"
                              : name.includes("Canopy")
                                ? "Charts, progress bars"
                                : "Badge bg, row hover"}
                      </div>
                    </div>
                  </div>
                ))}
              </Card>

              <Card title="🌾 Accent & Semantic Colors">
                <div style={{ marginBottom: 16 }}>
                  <div
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      color: COLORS.neutral.muted,
                      letterSpacing: "0.08em",
                      marginBottom: 8,
                    }}
                  >
                    ACCENT — EARTH & EXPORT
                  </div>
                  {[
                    [
                      "Export Gold #C9973A",
                      "#C9973A",
                      "Investor badges, premium, ROI",
                    ],
                    [
                      "Harvest Brown #7D4E2D",
                      "#7D4E2D",
                      "Plantation accents, farm icons",
                    ],
                    [
                      "Clay Warm #C4845A",
                      "#C4845A",
                      "Onboarding, secondary accents",
                    ],
                  ].map(([n, h, u]) => (
                    <div
                      key={h}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        marginBottom: 8,
                      }}
                    >
                      <div
                        style={{
                          width: 48,
                          height: 28,
                          borderRadius: 5,
                          background: h,
                          flexShrink: 0,
                        }}
                      />
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 600 }}>{n}</div>
                        <div
                          style={{ fontSize: 11, color: COLORS.neutral.muted }}
                        >
                          {u}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      color: COLORS.neutral.muted,
                      letterSpacing: "0.08em",
                      marginBottom: 8,
                    }}
                  >
                    SEMANTIC STATES
                  </div>
                  {[
                    ["Success #40916C", "#40916C", "Approved, paid, hired"],
                    ["Warning #E9C46A", "#E9C46A", "Pending, low stock"],
                    ["Danger #E63946", "#E63946", "Rejected, overdue, alerts"],
                    ["Info #4895EF", "#4895EF", "Notices, tooltips, neutral"],
                  ].map(([n, h, u]) => (
                    <div
                      key={h}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        marginBottom: 8,
                      }}
                    >
                      <div
                        style={{
                          width: 48,
                          height: 28,
                          borderRadius: 5,
                          background: h,
                          flexShrink: 0,
                        }}
                      />
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 600 }}>{n}</div>
                        <div
                          style={{ fontSize: 11, color: COLORS.neutral.muted }}
                        >
                          {u}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 24,
                marginBottom: 24,
              }}
            >
              <Card title="🪨 Neutral Scale">
                {[
                  ["Page Background #F4F1EC", "#F4F1EC", "#2E2A25"],
                  ["Card Surface #FFFFFF", "#FFFFFF", "#2E2A25"],
                  ["Border Subtle #E4DDD4", "#E4DDD4", "#2E2A25"],
                  ["Text Muted #7A7067", "#7A7067", "#fff"],
                  ["Text Body #2E2A25", "#2E2A25", "#fff"],
                  ["Text Heading #1A1614", "#1A1614", "#fff"],
                ].map(([n, bg, text]) => (
                  <div
                    key={bg}
                    style={{
                      background: bg,
                      color: text,
                      padding: "8px 12px",
                      borderRadius: 6,
                      marginBottom: 4,
                      fontSize: 12,
                      fontWeight: 500,
                      border: "1px solid #E4DDD4",
                    }}
                  >
                    {n}
                  </div>
                ))}
              </Card>

              <Card title="🔤 Typography System">
                {[
                  ["Page Title", "Inter 700", "28–32px"],
                  ["Section Heading", "Inter 600", "20–22px"],
                  ["Card Title", "Inter 600", "16px"],
                  ["Body Text", "DM Sans 400", "14px"],
                  ["Table Data", "DM Sans 400", "13px"],
                  ["Small / Hints", "DM Sans 400", "12px"],
                  ["KPI Numbers", "Inter 700", "32–40px"],
                ].map(([role, font, size]) => (
                  <div
                    key={role}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "6px 0",
                      borderBottom: `1px solid ${COLORS.neutral.border}`,
                    }}
                  >
                    <div style={{ fontSize: 12 }}>{role}</div>
                    <div style={{ textAlign: "right" }}>
                      <div
                        style={{
                          fontSize: 11,
                          fontWeight: 600,
                          color: COLORS.brand.mid,
                        }}
                      >
                        {font}
                      </div>
                      <div
                        style={{ fontSize: 10, color: COLORS.neutral.muted }}
                      >
                        {size}
                      </div>
                    </div>
                  </div>
                ))}
                <div
                  style={{
                    marginTop: 12,
                    padding: "10px",
                    background: COLORS.neutral.bg,
                    borderRadius: 6,
                  }}
                >
                  <div
                    style={{
                      fontFamily: "Inter",
                      fontWeight: 700,
                      fontSize: 14,
                      color: COLORS.neutral.heading,
                    }}
                  >
                    Google Fonts (free)
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: COLORS.neutral.muted,
                      marginTop: 2,
                    }}
                  >
                    Inter + DM Sans
                  </div>
                </div>
              </Card>

              <Card title="🏛️ Layout System">
                <div style={{ fontSize: 12, lineHeight: 1.8 }}>
                  {[
                    ["Sidebar (expanded)", "240px fixed, dark green"],
                    ["Sidebar (collapsed)", "64px icon-only"],
                    ["Top bar height", "64px sticky"],
                    ["Content padding", "24px all sides"],
                    ["Card border radius", "12px"],
                    ["Card shadow", "0 1px 4px rgba(0,0,0,0.08)"],
                    ["Button height", "40px standard / 36px compact"],
                    ["Grid system", "12-column, 24px gutter"],
                    ["Max content width", "1280px centered"],
                  ].map(([k, v]) => (
                    <div
                      key={k}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        borderBottom: `1px solid ${COLORS.neutral.border}`,
                        padding: "5px 0",
                      }}
                    >
                      <span
                        style={{ color: COLORS.neutral.muted, fontSize: 11 }}
                      >
                        {k}
                      </span>
                      <span
                        style={{
                          fontWeight: 600,
                          fontSize: 11,
                          color: COLORS.brand.mid,
                        }}
                      >
                        {v}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Live Preview */}
            <Card title="👁️ Live Component Preview">
              <div
                style={{
                  display: "flex",
                  gap: 12,
                  flexWrap: "wrap",
                  marginBottom: 16,
                }}
              >
                {[
                  ["Primary", COLORS.brand.mid, "#fff"],
                  ["Secondary", "transparent", COLORS.brand.mid],
                  ["Danger", COLORS.state.danger, "#fff"],
                  ["Warning", COLORS.state.warning, COLORS.neutral.heading],
                ].map(([label, bg, color]) => (
                  <button
                    key={label}
                    style={{
                      padding: "8px 20px",
                      borderRadius: 8,
                      border: `1.5px solid ${bg === "transparent" ? COLORS.brand.mid : bg}`,
                      background: bg,
                      color,
                      fontSize: 13,
                      fontWeight: 600,
                      fontFamily: "DM Sans",
                      cursor: "pointer",
                    }}
                  >
                    {label} Button
                  </button>
                ))}
              </div>
              <div
                style={{
                  display: "flex",
                  gap: 8,
                  flexWrap: "wrap",
                  marginBottom: 16,
                }}
              >
                {[
                  ["Active", COLORS.state.success, "#fff"],
                  ["Pending", COLORS.state.warning, COLORS.neutral.heading],
                  ["Rejected", COLORS.state.danger, "#fff"],
                  ["Draft", COLORS.neutral.muted, "#fff"],
                  ["Shipped", COLORS.state.info, "#fff"],
                ].map(([label, bg, color]) => (
                  <span
                    key={label}
                    style={{
                      padding: "4px 12px",
                      borderRadius: 20,
                      background: bg,
                      color,
                      fontSize: 11,
                      fontWeight: 600,
                    }}
                  >
                    {label}
                  </span>
                ))}
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4, 1fr)",
                  gap: 12,
                }}
              >
                {[
                  ["Total Revenue", "LKR 24.5M", "+12.3%", COLORS.brand.mid],
                  ["Active Investors", "148", "+8", COLORS.accent.gold],
                  ["Shipments", "34", "This month", COLORS.state.info],
                  ["Open Positions", "12", "3 urgent", COLORS.state.warning],
                ].map(([label, val, sub, accent]) => (
                  <div
                    key={label}
                    style={{
                      background: COLORS.neutral.bg,
                      borderRadius: 10,
                      padding: "14px 16px",
                      borderLeft: `4px solid ${accent}`,
                      border: `1px solid ${COLORS.neutral.border}`,
                      borderLeftWidth: 4,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 11,
                        color: COLORS.neutral.muted,
                        fontWeight: 600,
                        letterSpacing: "0.05em",
                      }}
                    >
                      {label}
                    </div>
                    <div
                      style={{
                        fontFamily: "Inter",
                        fontWeight: 700,
                        fontSize: 22,
                        color: COLORS.neutral.heading,
                        margin: "4px 0 2px",
                      }}
                    >
                      {val}
                    </div>
                    <div
                      style={{ fontSize: 11, color: accent, fontWeight: 600 }}
                    >
                      {sub}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* SECTION: Sidebar & Navigation */}
        {activeSection === "Sidebar & Navigation" && (
          <div>
            <SectionHeader
              title="Sidebar & Navigation"
              subtitle="Role-based navigation — each role sees only their world"
            />
            <div
              style={{
                display: "flex",
                gap: 8,
                flexWrap: "wrap",
                marginBottom: 24,
              }}
            >
              {sidebarRoles.map((r, i) => (
                <button
                  key={r.role}
                  onClick={() => setActiveRole(i)}
                  style={{
                    padding: "7px 16px",
                    borderRadius: 20,
                    border: `2px solid ${r.badge}`,
                    background: activeRole === i ? r.badge : "transparent",
                    color: activeRole === i ? "#fff" : r.badge,
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "DM Sans",
                  }}
                >
                  {r.role}
                </button>
              ))}
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "260px 1fr",
                gap: 24,
              }}
            >
              {/* Sidebar Preview */}
              <div
                style={{
                  background: COLORS.brand.deep,
                  borderRadius: 12,
                  padding: "20px 0",
                  minHeight: 500,
                }}
              >
                <div
                  style={{
                    padding: "0 16px 16px",
                    borderBottom: "1px solid rgba(255,255,255,0.1)",
                    marginBottom: 8,
                  }}
                >
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 10 }}
                  >
                    <div
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 8,
                        background: sidebarRoles[activeRole].badge,
                        flexShrink: 0,
                      }}
                    />
                    <div>
                      <div
                        style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}
                      >
                        KOS Lanka BMS
                      </div>
                      <div style={{ color: COLORS.brand.canopy, fontSize: 10 }}>
                        {sidebarRoles[activeRole].role}
                      </div>
                    </div>
                  </div>
                </div>
                {sidebarRoles[activeRole].items.map((group, gi) => (
                  <div key={gi}>
                    <div
                      style={{
                        padding: "10px 16px 4px",
                        fontSize: 10,
                        fontWeight: 700,
                        color: "rgba(149,213,178,0.6)",
                        letterSpacing: "0.1em",
                      }}
                    >
                      {group.section}
                    </div>
                    {group.items.map((item, ii) => (
                      <div
                        key={ii}
                        style={{
                          padding: "7px 16px",
                          fontSize: 12,
                          color:
                            ii === 0 && gi === 0 ? "#fff" : COLORS.brand.canopy,
                          background:
                            ii === 0 && gi === 0
                              ? COLORS.brand.mid
                              : "transparent",
                          borderLeft:
                            ii === 0 && gi === 0
                              ? `3px solid ${COLORS.brand.fresh}`
                              : "3px solid transparent",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                        }}
                      >
                        <span style={{ fontSize: 14 }}>·</span>
                        {item}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              {/* Role Info */}
              <Card title={`${sidebarRoles[activeRole].role} — Access Summary`}>
                <div style={{ marginBottom: 16 }}>
                  <div
                    style={{
                      display: "inline-block",
                      padding: "4px 14px",
                      borderRadius: 20,
                      background: sidebarRoles[activeRole].badge,
                      color: "#fff",
                      fontSize: 12,
                      fontWeight: 600,
                      marginBottom: 12,
                    }}
                  >
                    {sidebarRoles[activeRole].role}
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      color: COLORS.neutral.muted,
                      lineHeight: 1.7,
                    }}
                  >
                    {activeRole === 0 &&
                      "Full system ownership. Unrestricted access to all modules, configuration, users, and final approvals."}
                    {activeRole === 1 &&
                      "Strategic oversight only. Read-only access to dashboards and consolidated reports across key modules. No data entry."}
                    {activeRole === 2 &&
                      "Enterprise operations. Cross-module access across all departments. No administration module."}
                    {activeRole === 3 &&
                      "Finance & accounting scope. Full financial module + investor fund tracking. MFA mandatory."}
                    {activeRole === 4 &&
                      "HR module full access. Recruitment, payroll, attendance, performance, compliance."}
                    {activeRole === 5 &&
                      "Export execution scope. Full export module + read access to production and sales."}
                    {activeRole === 6 &&
                      "Isolated investor portal. Separate authentication system, 2FA required, read-only curated view."}
                  </div>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 8,
                  }}
                >
                  {sidebarRoles[activeRole].items.map((group, i) => (
                    <div
                      key={i}
                      style={{
                        background: COLORS.neutral.bg,
                        borderRadius: 8,
                        padding: "12px 14px",
                      }}
                    >
                      <div
                        style={{
                          fontSize: 10,
                          fontWeight: 700,
                          color: COLORS.neutral.muted,
                          letterSpacing: "0.08em",
                          marginBottom: 6,
                        }}
                      >
                        {group.section}
                      </div>
                      {group.items.map((item, j) => (
                        <div
                          key={j}
                          style={{
                            fontSize: 12,
                            color: COLORS.neutral.body,
                            padding: "2px 0",
                            display: "flex",
                            alignItems: "center",
                            gap: 6,
                          }}
                        >
                          <span
                            style={{
                              width: 5,
                              height: 5,
                              borderRadius: "50%",
                              background: sidebarRoles[activeRole].badge,
                              display: "inline-block",
                              flexShrink: 0,
                            }}
                          />
                          {item}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* SECTION: HR Recruitment Screens */}
        {activeSection === "HR Recruitment Screens" && (
          <div>
            <SectionHeader
              title="HR Recruitment Screens"
              subtitle="All 9 screens needed for full recruitment digitization"
            />
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 20,
              }}
            >
              {hrScreens.map((screen, i) => (
                <div
                  key={i}
                  style={{
                    background: COLORS.neutral.card,
                    borderRadius: 12,
                    border: `1px solid ${COLORS.neutral.border}`,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      background: COLORS.brand.deep,
                      padding: "14px 18px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "Inter",
                        fontWeight: 600,
                        color: "#fff",
                        fontSize: 13,
                      }}
                    >
                      {i + 1}. {screen.name}
                    </div>
                    <span
                      style={{
                        padding: "3px 10px",
                        borderRadius: 20,
                        background: screen.tagColor,
                        color: "#fff",
                        fontSize: 10,
                        fontWeight: 700,
                      }}
                    >
                      {screen.tag}
                    </span>
                  </div>
                  <div style={{ padding: "14px 18px" }}>
                    <div
                      style={{
                        fontSize: 12,
                        color: COLORS.neutral.muted,
                        marginBottom: 12,
                        fontStyle: "italic",
                      }}
                    >
                      {screen.desc}
                    </div>
                    {screen.elements.map((el, j) => (
                      <div
                        key={j}
                        style={{
                          display: "flex",
                          gap: 8,
                          marginBottom: 6,
                          alignItems: "flex-start",
                        }}
                      >
                        <span
                          style={{
                            width: 16,
                            height: 16,
                            borderRadius: 4,
                            background: screen.tagColor,
                            color: "#fff",
                            fontSize: 9,
                            fontWeight: 700,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                            marginTop: 1,
                          }}
                        >
                          {j + 1}
                        </span>
                        <span
                          style={{
                            fontSize: 12,
                            color: COLORS.neutral.body,
                            lineHeight: 1.5,
                          }}
                        >
                          {el}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* HR Screen Flow */}
            <Card
              title="🗺️ HR Recruitment Navigation Flow"
              style={{ marginTop: 24 }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  flexWrap: "wrap",
                  padding: "16px 0",
                }}
              >
                {[
                  "HR Dashboard",
                  "→",
                  "Job Postings List",
                  "→",
                  "Create Job Post",
                  "→",
                  "Applications Pipeline",
                  "→",
                  "Candidate Profile",
                  "→",
                  "Schedule Interview",
                  "→",
                  "Send Offer",
                  "→",
                  "Onboarding",
                ].map((step, i) => (
                  <div
                    key={i}
                    style={
                      step === "→"
                        ? { color: COLORS.neutral.muted, fontSize: 16 }
                        : {
                            padding: "8px 14px",
                            borderRadius: 8,
                            background:
                              i % 4 === 0
                                ? COLORS.brand.deep
                                : i % 4 === 2
                                  ? COLORS.brand.mid
                                  : COLORS.brand.fresh,
                            color: i % 4 === 1 ? COLORS.brand.fresh : "#fff",
                            fontSize: 12,
                            fontWeight: 600,
                            textAlign: "center",
                          }
                    }
                  >
                    {step}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* SECTION: Investor Dashboard */}
        {activeSection === "Investor Dashboard" && (
          <div>
            <SectionHeader
              title="Investor Dashboard"
              subtitle="Separate portal — read-only, 2FA secured, daily data sync"
            />

            {/* Top Nav Preview */}
            <div
              style={{
                background: COLORS.brand.deep,
                borderRadius: 12,
                padding: "0 24px",
                display: "flex",
                alignItems: "center",
                height: 56,
                marginBottom: 24,
                gap: 32,
              }}
            >
              <div
                style={{
                  fontFamily: "Inter",
                  fontWeight: 700,
                  color: "#fff",
                  fontSize: 14,
                }}
              >
                🌿 KOS Lanka
              </div>
              {[
                "My Portfolio",
                "ROI & Returns",
                "Documents",
                "Messages",
                "Account",
              ].map((item, i) => (
                <div
                  key={item}
                  style={{
                    fontSize: 13,
                    color: i === 0 ? COLORS.brand.fresh : COLORS.brand.canopy,
                    fontWeight: i === 0 ? 600 : 400,
                    borderBottom:
                      i === 0
                        ? `2px solid ${COLORS.brand.fresh}`
                        : "2px solid transparent",
                    padding: "18px 0",
                    cursor: "pointer",
                  }}
                >
                  {item}
                </div>
              ))}
              <div
                style={{
                  marginLeft: "auto",
                  display: "flex",
                  gap: 8,
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    padding: "4px 10px",
                    borderRadius: 20,
                    background: COLORS.accent.gold,
                    color: "#fff",
                    fontSize: 10,
                    fontWeight: 700,
                  }}
                >
                  2FA ✓
                </span>
                <span style={{ fontSize: 12, color: COLORS.brand.canopy }}>
                  Investor Name
                </span>
              </div>
            </div>

            {investorCharts.map((zone, i) => (
              <div
                key={i}
                style={{
                  background: COLORS.neutral.card,
                  borderRadius: 12,
                  border: `1px solid ${COLORS.neutral.border}`,
                  marginBottom: 20,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    background: COLORS.neutral.bg,
                    padding: "12px 20px",
                    borderBottom: `1px solid ${COLORS.neutral.border}`,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "Inter",
                      fontWeight: 600,
                      fontSize: 14,
                      color: COLORS.neutral.heading,
                    }}
                  >
                    {zone.zone}
                  </div>
                  <div style={{ fontSize: 11, color: COLORS.neutral.muted }}>
                    {zone.col}
                  </div>
                </div>
                <div
                  style={{
                    padding: "20px",
                    display: "grid",
                    gridTemplateColumns:
                      zone.type === "kpi"
                        ? "repeat(4,1fr)"
                        : zone.type === "bottom"
                          ? "repeat(3,1fr)"
                          : "1fr",
                    gap: 16,
                  }}
                >
                  {zone.charts.map((chart, j) => (
                    <div
                      key={j}
                      style={{
                        background: COLORS.neutral.bg,
                        borderRadius: 10,
                        padding: "16px 18px",
                        border: `1px solid ${COLORS.neutral.border}`,
                      }}
                    >
                      <div
                        style={{
                          fontSize: 11,
                          fontWeight: 700,
                          color: COLORS.neutral.muted,
                          letterSpacing: "0.06em",
                          marginBottom: 8,
                        }}
                      >
                        {chart.toUpperCase()}
                      </div>
                      <div
                        style={{
                          height:
                            zone.type === "kpi"
                              ? 40
                              : zone.type === "primary"
                                ? 80
                                : 60,
                          background: `linear-gradient(135deg, ${COLORS.brand.mist}, ${COLORS.brand.canopy}20)`,
                          borderRadius: 6,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <span
                          style={{
                            fontSize: 10,
                            color: COLORS.brand.mid,
                            fontWeight: 600,
                          }}
                        >
                          {zone.type === "kpi"
                            ? "📊 KPI Card"
                            : zone.type === "primary"
                              ? "📈 Chart Area"
                              : zone.type === "secondary"
                                ? "🍩 Chart"
                                : "📋 Component"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <Card title="📱 Investor Portal — Screen List">
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 12,
                }}
              >
                {[
                  [
                    "My Portfolio",
                    "KPI cards + investment value line chart + portfolio donut + active plans list",
                    COLORS.accent.gold,
                  ],
                  [
                    "ROI & Returns",
                    "ROI history table + cumulative returns area chart + payout calendar",
                    COLORS.brand.fresh,
                  ],
                  [
                    "Documents",
                    "Folder structure: Agreements, ROI Statements, Certificates, Reports + download table",
                    COLORS.state.info,
                  ],
                  [
                    "Secure Messages",
                    "Read-only inbox + compose to company (limited) + timestamp audit trail",
                    COLORS.state.warning,
                  ],
                  [
                    "Account Settings",
                    "Profile info, 2FA setup/manage, notification preferences, session history",
                    COLORS.neutral.muted,
                  ],
                ].map(([name, desc, color]) => (
                  <div
                    key={name}
                    style={{
                      padding: "14px 16px",
                      borderRadius: 8,
                      border: `1.5px solid ${COLORS.neutral.border}`,
                      borderLeft: `4px solid ${color}`,
                    }}
                  >
                    <div
                      style={{
                        fontWeight: 600,
                        fontSize: 13,
                        color: COLORS.neutral.heading,
                        marginBottom: 4,
                      }}
                    >
                      {name}
                    </div>
                    <div
                      style={{
                        fontSize: 11,
                        color: COLORS.neutral.muted,
                        lineHeight: 1.6,
                      }}
                    >
                      {desc}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* SECTION: Third-Party Components */}
        {activeSection === "Third-Party Components" && (
          <div>
            <SectionHeader
              title="Third-Party Components"
              subtitle="Recommended libraries — all open source, React/TypeScript compatible"
            />
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 20,
              }}
            >
              {thirdParty.map((cat, i) => (
                <Card key={i} title={cat.category}>
                  {cat.libs.map((lib, j) => (
                    <div
                      key={j}
                      style={{
                        padding: "12px 0",
                        borderBottom:
                          j < cat.libs.length - 1
                            ? `1px solid ${COLORS.neutral.border}`
                            : "none",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "flex-start",
                          marginBottom: 4,
                        }}
                      >
                        <div
                          style={{
                            fontWeight: 700,
                            fontSize: 13,
                            color: COLORS.brand.mid,
                          }}
                        >
                          {lib.name}
                        </div>
                        <span
                          style={{
                            padding: "2px 8px",
                            borderRadius: 10,
                            background: COLORS.brand.mist,
                            color: COLORS.brand.mid,
                            fontSize: 10,
                            fontWeight: 600,
                            flexShrink: 0,
                            marginLeft: 8,
                          }}
                        >
                          npm
                        </span>
                      </div>
                      <div
                        style={{
                          fontSize: 12,
                          color: COLORS.neutral.body,
                          marginBottom: 3,
                        }}
                      >
                        <strong>Use:</strong> {lib.use}
                      </div>
                      <div
                        style={{
                          fontSize: 11,
                          color: COLORS.neutral.muted,
                          fontStyle: "italic",
                        }}
                      >
                        Why: {lib.why}
                      </div>
                    </div>
                  ))}
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* SECTION: Screen Flow */}
        {activeSection === "Screen Flow" && (
          <div>
            <SectionHeader
              title="Screen Flow Diagram"
              subtitle="Navigation paths from login to key actions for each role"
            />

            <div style={{ display: "grid", gap: 16 }}>
              {screenFlow[0].branches.map((branch, i) => (
                <div
                  key={i}
                  style={{
                    background: COLORS.neutral.card,
                    borderRadius: 12,
                    border: `1px solid ${COLORS.neutral.border}`,
                    padding: "18px 20px",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "Inter",
                      fontWeight: 600,
                      fontSize: 13,
                      color: COLORS.neutral.heading,
                      marginBottom: 14,
                    }}
                  >
                    {branch.role}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0,
                      flexWrap: "wrap",
                    }}
                  >
                    {branch.path.map((step, j) => (
                      <div
                        key={j}
                        style={{ display: "flex", alignItems: "center" }}
                      >
                        <div
                          style={{
                            padding: "8px 16px",
                            borderRadius: 8,
                            background:
                              j === 0
                                ? COLORS.brand.deep
                                : j === branch.path.length - 1
                                  ? COLORS.brand.fresh
                                  : COLORS.neutral.bg,
                            color:
                              j === 0
                                ? "#fff"
                                : j === branch.path.length - 1
                                  ? COLORS.brand.deep
                                  : COLORS.neutral.body,
                            border: `1.5px solid ${j === 0 ? COLORS.brand.deep : j === branch.path.length - 1 ? COLORS.brand.fresh : COLORS.neutral.border}`,
                            fontSize: 12,
                            fontWeight:
                              j === 0 || j === branch.path.length - 1
                                ? 600
                                : 400,
                            whiteSpace: "nowrap",
                          }}
                        >
                          {step}
                        </div>
                        {j < branch.path.length - 1 && (
                          <div
                            style={{
                              padding: "0 6px",
                              color: COLORS.neutral.muted,
                              fontSize: 16,
                            }}
                          >
                            →
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* System Split */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 20,
                marginTop: 24,
              }}
            >
              <Card title="🖥️ Internal BMS Portal">
                {[
                  ["URL", "bms.koslanka.com (or /admin)"],
                  ["Auth", "Username + Password + MFA (for sensitive roles)"],
                  ["Layout", "Left sidebar (240px) + sticky top bar"],
                  ["State", "Redux Toolkit + React Query"],
                  ["Routing", "React Router with ProtectedRoute per role"],
                  ["Theme", "Light mode, warm cream background"],
                  ["Mobile", "Collapsible sidebar, touch-optimized for tablet"],
                ].map(([k, v]) => (
                  <div
                    key={k}
                    style={{
                      display: "flex",
                      gap: 12,
                      padding: "6px 0",
                      borderBottom: `1px solid ${COLORS.neutral.border}`,
                      fontSize: 12,
                    }}
                  >
                    <span style={{ color: COLORS.neutral.muted, minWidth: 80 }}>
                      {k}
                    </span>
                    <span
                      style={{ color: COLORS.neutral.body, fontWeight: 500 }}
                    >
                      {v}
                    </span>
                  </div>
                ))}
              </Card>
              <Card title="📊 Investor Portal">
                {[
                  ["URL", "investors.koslanka.com (separate subdomain)"],
                  ["Auth", "Separate auth system + 2FA mandatory"],
                  ["Layout", "Top nav only, centered content max 1100px"],
                  ["Data", "Daily sync from operational DB (not live)"],
                  ["Routing", "Minimal — 5 sections only"],
                  ["Theme", "Optional dark mode, gold accents"],
                  ["Access", "Read-only, all actions are view/download only"],
                ].map(([k, v]) => (
                  <div
                    key={k}
                    style={{
                      display: "flex",
                      gap: 12,
                      padding: "6px 0",
                      borderBottom: `1px solid ${COLORS.neutral.border}`,
                      fontSize: 12,
                    }}
                  >
                    <span style={{ color: COLORS.neutral.muted, minWidth: 80 }}>
                      {k}
                    </span>
                    <span
                      style={{ color: COLORS.neutral.body, fontWeight: 500 }}
                    >
                      {v}
                    </span>
                  </div>
                ))}
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function SectionHeader({ title, subtitle }) {
  return (
    <div style={{ marginBottom: 28 }}>
      <h1
        style={{
          fontFamily: "Inter",
          fontWeight: 700,
          fontSize: 26,
          color: COLORS.neutral.heading,
          margin: 0,
          marginBottom: 6,
        }}
      >
        {title}
      </h1>
      <p style={{ fontSize: 14, color: COLORS.neutral.muted, margin: 0 }}>
        {subtitle}
      </p>
      <div
        style={{
          width: 48,
          height: 3,
          background: COLORS.brand.fresh,
          borderRadius: 2,
          marginTop: 10,
        }}
      />
    </div>
  );
}

function Card({ title, children, style = {} }) {
  return (
    <div
      style={{
        background: COLORS.neutral.card,
        borderRadius: 12,
        border: `1px solid ${COLORS.neutral.border}`,
        overflow: "hidden",
        ...style,
      }}
    >
      <div
        style={{
          padding: "14px 20px",
          borderBottom: `1px solid ${COLORS.neutral.border}`,
          background: COLORS.neutral.bg,
        }}
      >
        <div
          style={{
            fontFamily: "Inter",
            fontWeight: 600,
            fontSize: 14,
            color: COLORS.neutral.heading,
          }}
        >
          {title}
        </div>
      </div>
      <div style={{ padding: "18px 20px" }}>{children}</div>
    </div>
  );
}
