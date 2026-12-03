const emailAddress = 'marleneuwamahoro422@gmail.com'

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="section-heading">
        <p className="eyebrow">GET IN TOUCH</p>
        <h2 className="section-title">Contact Me</h2>
        <p className="section-intro">
          I am open to entry-level software engineering opportunities and
          professional conversations.
        </p>
      </div>

      <div className="contact-body">
        <div className="contact-info-card">
          <h3>Let&apos;s talk</h3>
          <p>Reach out directly using any of the contact details below.</p>
          <div className="contact-item">
            <span className="contact-item-icon" aria-hidden="true">✉</span>
            <div>
              <span className="contact-item-label">Email</span>
              <a className="contact-item-value" href={`mailto:${emailAddress}`}>
                {emailAddress}
              </a>
            </div>
          </div>
          <div className="contact-item">
            <span className="contact-item-icon" aria-hidden="true">☎</span>
            <div>
              <span className="contact-item-label">Phone</span>
              <a className="contact-item-value" href="tel:+250789660816">
                +250789660816
              </a>
            </div>
          </div>
          <div className="contact-item">
            <span className="contact-item-icon" aria-hidden="true">⌖</span>
            <div>
              <span className="contact-item-label">Location</span>
              <span className="contact-item-value">Kigali, Rwanda</span>
            </div>
          </div>
        </div>

        <div className="contact-form-card">
          <h3>Send a message</h3>
          <form
            className="contact-form"
            action={`https://formsubmit.co/${emailAddress}`}
            method="POST"
          >
            <input
              type="hidden"
              name="_subject"
              value="New message from portfolio"
            />
            <input type="hidden" name="_template" value="table" />
            <input
              className="contact-honeypot"
              type="text"
              name="_honey"
              tabIndex="-1"
              autoComplete="off"
              aria-hidden="true"
            />
            <div className="contact-form-row">
              <label>
                First name *
                <input
                  name="firstName"
                  autoComplete="given-name"
                  required
                />
              </label>
              <label>
                Last name
                <input
                  name="lastName"
                  autoComplete="family-name"
                />
              </label>
            </div>
            <div className="contact-form-row">
              <label>
                Email *
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                />
              </label>
              <label>
                Phone
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                />
              </label>
            </div>
            <label>
              Message *
              <textarea
                name="message"
                rows={6}
                required
              />
            </label>
            <button className="contact-send-button" type="submit">
              Send Message
            </button>
            <p className="contact-service-note">
              This form sends your message to my email through FormSubmit.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
