
function ContactForm() {
  return (
    <div className="container py-5 mb-5">
      <div className="row justify-content-center align-items-center">

        <div className="col-12 col-md-9 col-lg-7 col-xl-6">
          <div
            className="rounded-4 p-4 p-lg-5 text-white shadow-sm"
            style={{
              background: "linear-gradient(135deg, #14233e, #1d3c68)",
            }}
          >
            <h2 className="fw-semibold mb-3">Get in Touch</h2>

            <p className="text-white-50 mb-5">
              We're always happy to hear from you.
              Send us your questions or feedback.
            </p>

            <div className="d-flex gap-3 mb-4">
              <i className="fa-solid fa-envelope fs-4"></i>
              <div>
                <h6 className="mb-1">Email Us</h6>
                <p className="text-white-50 mb-0">
                  support@stockpilot.com
                </p>
              </div>
            </div>

            <div className="d-flex gap-3 mb-4">
              <i className="fa-solid fa-clock fs-4"></i>
              <div>
                <h6 className="mb-1">Response Time</h6>
                <p className="text-white-50 mb-0">
                  We'll get back to you as soon as possible.
                </p>
              </div>
            </div>

            <hr className="border-light opacity-25 my-5" />

            <h6 className="mb-3">Connect With Us</h6>

            <div className="d-flex gap-4 fs-4">
              <a href="#" className="text-white">
                <i className="fa-brands fa-linkedin"></i>
              </a>

              <a href="#" className="text-white">
                <i className="fa-brands fa-github"></i>
              </a>

              <a href="#" className="text-white">
                <i className="fa-brands fa-instagram"></i>
              </a>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default ContactForm;
