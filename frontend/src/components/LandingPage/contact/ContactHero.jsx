function ContactHero() {
  return (
    <div className="container text-center py-5">
      <span
        className="badge rounded-pill px-3 py-2 mb-3"
        style={{
          backgroundColor: "#eaf2ff",
          color: "#1769e8",
          fontSize: "14px",
        }}
      >
        CONTACT US
      </span>

      <h1 className="display-5 fw-semibold mb-3">
        Let's Start a <span style={{ color: "#1769e8" }}>Conversation</span>
      </h1>

      <p className="text-muted fs-5 mx-auto" style={{ maxWidth: "650px" }}>
        Have a question, suggestion, or need assistance?
        We'd love to hear from you. Get in touch with the StockPilot team.
      </p>
    </div>
  );
}

export default ContactHero;
