import React from 'react'

const ContactHero = () => {
  return (
    <div>
      <div className="bg-dark text-white text-center py-5">
        <h1 className="fw-bold display-5">Contact Us</h1>
        <p className="lead mt-2">
        We’d love to hear from you! Reach out for support, inquiries, or feedback.
        </p>
      </div>
    </div>
  )
}

export default React.memo(ContactHero)