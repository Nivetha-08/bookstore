import React from 'react'

const ContactForm = () => {
  return (
    <div>
        <div className="container my-5">
            <div className="row g-4">
          <div className="col-md-4">
            <div className="p-4 shadow-sm rounded bg-light h-100">
              <h4 className="fw-bold mb-3">Address</h4>
              <p className="mb-4 text-muted">
                BookRead Bookstore,<br />
                123 Main Road,<br />
                BookRead Area, India – 000001
              </p>

              <h4 className="fw-bold mb-3">Phone</h4>
              <p className="mb-4 text-muted">+91 98765 43210</p>

              <h4 className="fw-bold mb-3">Email</h4>
              <p className="text-muted">support@bookread.com</p>
            </div>
          </div>

          <div className="col-md-8">
            <div className="p-4 shadow-sm rounded bg-white">
              <h3 className="fw-bold mb-4">Send Us a Message</h3>

              <form>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">Full Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">Email Address</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Subject</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Message subject"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Message</label>
                  <textarea
                    className="form-control"
                    rows={5}
                    placeholder="Write your message here..."
                    required
                  ></textarea>
                </div>

                <button className="btn btn-dark w-100 py-2 fw-semibold">
                  Send Message
                </button>

              </form>
            </div>
          </div>
            </div>
        </div>
    </div>
  )
}

export default React.memo(ContactForm)