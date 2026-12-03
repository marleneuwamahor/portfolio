
const emailAddress = 'marleneuwamahoro422@gmail.com'

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="section-heading">
        <p className="eyebrow">GET IN TOUCH</p>
        <h2 className="section-title">Let's Work Together</h2>
       


<p>
  I am passionate about continuous learning and professional
  growth. I plan to pursue postgraduate studies to deepen my
  knowledge in software engineering, artificial intelligence,
  and machine learning while developing solutions that create
  meaningful impact in areas such as healthcare and agriculture.
</p>



      </div>

      <div className="contact-body">
        <div className="contact-info-card">
          <h3>Contact Information</h3>
          <p>
            Have an opportunity or a project in mind?
            I'd be happy to hear from you.
          </p>

          <div className="contact-item">
            <span className="contact-item-icon" aria-hidden="true">✉</span>
            <div>
              <span className="contact-item-label">Email</span>
              <a
                className="contact-item-value"
                href={`mailto:${emailAddress}`}
              >
                {emailAddress}
              </a>
            </div>
          </div>

          <div className="contact-item">
            <span className="contact-item-icon" aria-hidden="true">☎</span>
            <div>
              <span className="contact-item-label">Phone</span>
              <a
                className="contact-item-value"
                href="tel:+250789660816"
              >
                +250789660816
              </a>
            </div>
          </div>

          <div className="contact-item">
            <span className="contact-item-icon" aria-hidden="true">⌖</span>
            <div>
              <span className="contact-item-label">Location</span>
              <span className="contact-item-value">
                Kigali, Rwanda
              </span>
            </div>
          </div>

          <div className="contact-item">
            <span className="contact-item-icon" aria-hidden="true">in</span>
            <div>
              <span className="contact-item-label">LinkedIn</span>
              <a
                className="contact-item-value"
                href="https://www.linkedin.com/in/marlene-uwamahoro-69a56b236/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Connect with me
              </a>
            </div>
          </div>

          <div className="contact-item">
            <span className="contact-item-icon" aria-hidden="true">GH</span>
            <div>
              <span className="contact-item-label">GitHub</span>
              <a
                className="contact-item-value"
                href="https://github.com/marleneuwamahoro"
                target="_blank"
                rel="noopener noreferrer"
              >
                View my repositories
              </a>
            </div>
          </div>
        </div>

        <div className="contact-form-card">
          <h3>Send Me a Message</h3>

          <form
            className="contact-form"
            action={`https://formsubmit.co/${emailAddress}`}
            method="POST"
          >
            <input
              type="hidden"
              name="_subject"
              value="New message from Marlene's portfolio"
            />

            <input
              type="hidden"
              name="_template"
              value="table"
            />

            <input
              type="hidden"
              name="_captcha"
              value="true"
            />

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
                First Name *
                <input
                  type="text"
                  name="firstName"
                  placeholder="Enter your first name"
                  autoComplete="given-name"
                  required
                />
              </label>

              <label>
                Last Name
                <input
                  type="text"
                  name="lastName"
                  placeholder="Enter your last name"
                  autoComplete="family-name"
                />
              </label>
            </div>

            <label>
              Email Address *
              <input
                type="email"
                name="email"
                placeholder="example@email.com"
                autoComplete="email"
                required
              />
            </label>

            <label>
              Subject
              <input
                type="text"
                name="subject"
                placeholder="What is your message about?"
              />
            </label>

            <label>
              Message *
              <textarea
                name="message"
                rows={6}
                placeholder="Write your message here..."
                required
              />
            </label>

            <button
              className="contact-send-button"
              type="submit"
            >
              Send Message →
            </button>

            <p className="contact-service-note">
              Your message will be sent to my email through FormSubmit.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
