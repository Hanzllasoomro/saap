import { url, contact } from "@/components/site";
import { Header, DefaultFooter, Breadcrumbs } from "@/components/sections";
export const metadata = { title: "Contact" };
export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs title="Contact" label="Contact" />
        <section className="contact-information-area pt-120 pb-70">
          <div className="container">
            <div className="row">
              <div className="col-lg-5">
                <div
                  className="text-weapper mb-50"
                  data-aos="fade-right"
                  data-aos-delay="20"
                >
                  <div className="section-title mb-20">
                    <h2>Tell me about your project</h2>
                  </div>
                  <p>
                    Email Hanzlla Soomro or call to discuss your idea, timeline
                    and budget.
                  </p>
                  <div className="information-list">
                    <div className="information-item d-flex mb-30 animated-hover-icon">
                      <div className="icon">
                        <i className="far fa-phone"></i>
                      </div>
                      <div className="text">
                        <h5>Phone</h5>
                        <p>
                          <a href={contact.tel}>{contact.phone}</a>
                        </p>
                      </div>
                    </div>
                    <div className="information-item d-flex mb-30 animated-hover-icon">
                      <div className="icon">
                        <i className="far fa-envelope-open"></i>
                      </div>
                      <div className="text">
                        <h5>Email</h5>
                        <p>
                          <a href={contact.mail}>{contact.email}</a>
                        </p>
                      </div>
                    </div>
                    <div className="information-item d-flex mb-30 animated-hover-icon">
                      <div className="icon">
                        <i className="fal fa-map-marker-alt"></i>
                      </div>
                      <div className="text">
                        <h5>Location</h5>
                        <p>Pakistan · Available remotely</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-7">
                <div
                  className="img-holder text-right mb-50"
                  data-aos="fade-left"
                  data-aos-delay="30"
                >
                  <img
                    src={url("/assets/images/contact-1.svg")}
                    alt=""
                    loading="lazy"
                  />
                  <img
                    src={url("/assets/images/arrow.png")}
                    className="shape-icon shape-icon-one animate-float-x"
                    alt=""
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="contact-area contact-style-one">
          <div className="container">
            <div
              className="contact-wrapper"
              data-aos="fade-up"
              data-aos-delay="20"
            >
              <div className="row justify-content-center">
                <div className="col-lg-10">
                  <div className="section-title text-center mb-35">
                    <h2>Get in touch</h2>
                  </div>
                </div>
              </div>
              <div className="contact-form">
                <form data-kind="message">
                  <div className="row">
                    <div className="col-lg-6">
                      <div className="form_group">
                        <input
                          type="text"
                          className="form_control"
                          placeholder="Full Name"
                          name="name"
                          required
                          aria-label="Full Name"
                        />
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="form_group">
                        <input
                          type="email"
                          className="form_control"
                          placeholder="Email"
                          name="email"
                          required
                          aria-label="Email"
                        />
                      </div>
                    </div>
                    <div className="col-lg-12">
                      <div className="form_group">
                        <input
                          type="text"
                          className="form_control"
                          placeholder="Subject"
                          name="subject"
                          required
                          aria-label="Subject"
                        />
                      </div>
                    </div>
                    <div className="col-lg-12">
                      <div className="form_group">
                        <textarea
                          name="message"
                          className="form_control"
                          placeholder="Message"
                          required
                          maxLength={1200}
                          aria-label="Message"
                        ></textarea>
                      </div>
                    </div>
                    <div className="col-lg-12">
                      <div className="form_group text-center">
                        <button className="main-btn btn-gradient-yellow">
                          Open email draft
                        </button>
                      </div>
                    </div>
                  </div>
                  <small className="draft-hint" role="status">
                    Opens your email app to send.
                  </small>
                </form>
              </div>
            </div>
          </div>
        </section>
        <section className="contact-page-map">
          <div className="map-box">
            <iframe
              src="https://maps.google.com/maps?q=Pakistan&amp;z=5&amp;output=embed"
              title="Pakistan"
              loading="lazy"
            ></iframe>
          </div>
        </section>
      </main>
      <DefaultFooter />
    </>
  );
}
