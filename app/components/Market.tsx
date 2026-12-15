
"use client";

/* ============================================================
   ECONOVA MARKET COMPONENT
   - Market Opportunity (5 sectors)
   - Target Market (6 customer segments)
   ============================================================ */

export default function Market() {
  // 1. Market Opportunities
  const opportunities = [
    {
      sector: "Renewable Energy",
      scope: "Solar, wind, geothermal, biomass, hydrogen",
      drivers:
        "Growing global transition to clean energy driven by government initiatives, carbon reduction goals, and demand for sustainable power.",
      icon: "⚡",
    },
    {
      sector: "Engineering & Manufacturing",
      scope: "Electrical, electronic, electromechanical equipment",
      drivers:
        "Rising demand for industrial equipment, automation, and high-efficiency energy products.",
      icon: "⚙️",
    },
    {
      sector: "Agriculture & Food Processing",
      scope: "Agri-tech, value-added products, agro exports",
      drivers:
        "Surging demand for processed food, climate-resilient sustainable farming, and modern supply-chain improvements.",
      icon: "🌱",
    },
    {
      sector: "Marine & Aquaculture",
      scope: "Aquaculture technology, marine products & processing",
      drivers:
        "Growing seafood consumption, rising demand for export-grade marine products, and sustainable aquaculture management.",
      icon: "🌊",
    },
    {
      sector: "Sustainability & Climate Tech",
      scope: "ESG, circular economy, green tech, air pollution control",
      drivers:
        "Rising institutional investment in sustainable technologies, circular economy mandates, and air pollution control.",
      icon: "🌍",
    },
  ];

  // 2. Target Markets
  const targetMarkets = [
    {
      title: "Government & Public Sector",
      clients:
        "Central & state ministries, PSUs, Smart Cities, municipal corporations",
      icon: "🏛️",
    },
    {
      title: "Industrial & Commercial",
      clients:
        "Manufacturers, RE developers, infrastructure & EPC contractors",
      icon: "🏭",
    },
    {
      title: "Agriculture & Agri-Business",
      clients:
        "Farmer Producer Organizations (FPOs), agribusinesses, food processors, cold-chain operators",
      icon: "🌾",
    },
    {
      title: "Marine & Coastal Enterprises",
      clients:
        "Fisheries, aquaculture enterprises, commercial seafood processors",
      icon: "🚢",
    },
    {
      title: "Institutional & Research",
      clients:
        "Universities, research bodies, CSR foundations, development agencies",
      icon: "🎓",
    },
    {
      title: "International Markets",
      clients:
        "Global RE developers, import-export trading partners, ESG investors",
      icon: "🌐",
    },
  ];

  return (
    <section
      id="market"
      className="section-pad"
      style={{ backgroundColor: "var(--en-bg-soft)" }}
    >
      <div className="en-container">

        {/* ================= 1. MARKET OPPORTUNITY ================= */}

        <div
          style={{
            textAlign: "center",
            maxWidth: "800px",
            margin: "0 auto 50px",
          }}
        >
          <span
            style={{
              color: "var(--en-teal)",
              fontWeight: 800,
              fontSize: "14px",
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              display: "inline-block",
              marginBottom: "12px",
            }}
          >
            Market Opportunity
          </span>

          <h2
            className="en-heading"
            style={{
              fontSize: "clamp(28px, 4vw, 42px)",
              fontWeight: 800,
              color: "var(--en-dark-green)",
              lineHeight: 1.2,
              marginBottom: "16px",
            }}
          >
            Key Demand Drivers Across Core Verticals
          </h2>

          <p
            style={{
              fontSize: "17px",
              color: "var(--en-text-body)",
              lineHeight: 1.6,
            }}
          >
            Alignment with national green missions, industrial
            decarbonization, and resource security.
          </p>
        </div>

        {/* Market Opportunity Cards */}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "24px",
            marginBottom: "80px",
          }}
        >
          {opportunities.map((opp) => (
            <div
              key={opp.sector}
              style={{
                backgroundColor: "#ffffff",
                border: "1px solid var(--en-border)",
                borderRadius: "14px",
                padding: "28px 24px",
                display: "flex",
                flexDirection: "column",
                boxShadow: "0 4px 14px rgba(30, 58, 43, 0.04)",
              }}
            >
              <div
                style={{
                  fontSize: "24px",
                  marginBottom: "14px",
                  display: "inline-block",
                }}
              >
                {opp.icon}
              </div>

              <h3
                style={{
                  fontSize: "18px",
                  fontWeight: 800,
                  color: "var(--en-dark-green)",
                  marginBottom: "6px",
                }}
              >
                {opp.sector}
              </h3>

              <p
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "var(--en-teal)",
                  marginBottom: "12px",
                }}
              >
                {opp.scope}
              </p>

              <p
                style={{
                  fontSize: "14px",
                  color: "var(--en-text-body)",
                  lineHeight: 1.6,
                  marginTop: "auto",
                }}
              >
                {opp.drivers}
              </p>
            </div>
          ))}
        </div>

        {/* ================= 2. TARGET MARKET ================= */}

        <div
          style={{
            textAlign: "center",
            maxWidth: "800px",
            margin: "0 auto 50px",
          }}
        >
          <span
            style={{
              color: "var(--en-teal)",
              fontWeight: 800,
              fontSize: "14px",
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              display: "inline-block",
              marginBottom: "12px",
            }}
          >
            Target Customers
          </span>

          <h2
            className="en-heading"
            style={{
              fontSize: "clamp(28px, 4vw, 42px)",
              fontWeight: 800,
              color: "var(--en-dark-green)",
              lineHeight: 1.2,
              marginBottom: "16px",
            }}
          >
            Who We Serve
          </h2>

          <p
            style={{
              fontSize: "17px",
              color: "var(--en-text-body)",
              lineHeight: 1.6,
            }}
          >
            Serving a diversified customer base across institutional,
            industrial, and agricultural segments.
          </p>
        </div>

        {/* Target Customer Cards */}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
          }}
        >
          {targetMarkets.map((tm) => (
            <div
              key={tm.title}
              style={{
                backgroundColor: "#ffffff",
                border: "1px solid var(--en-border)",
                borderRadius: "14px",
                padding: "28px 24px",
                boxShadow: "0 2px 10px rgba(30, 58, 43, 0.04)",
              }}
            >
              <div
                style={{
                  fontSize: "28px",
                  marginBottom: "14px",
                }}
              >
                {tm.icon}
              </div>

              <h3
                style={{
                  fontSize: "18px",
                  fontWeight: 800,
                  color: "var(--en-dark-green)",
                  marginBottom: "8px",
                }}
              >
                {tm.title}
              </h3>

              <p
                style={{
                  fontSize: "14px",
                  color: "var(--en-text-body)",
                  lineHeight: 1.6,
                }}
              >
                {tm.clients}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
