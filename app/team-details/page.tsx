import { url, contact } from "@/components/site";
import { Header, DefaultFooter, Breadcrumbs } from "@/components/sections";
export const metadata = { title: "Hanzlla Soomro" };
export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs title="Hanzlla Soomro" label="Hanzlla Soomro" />
        <section className="team-details-area pt-120 pb-70">
          <div className="container">
            <div className="team-details-wrapper">
              <div className="row align-items-xl-center">
                <div className="col-xl-5 col-lg-12">
                  <div
                    className="img-holder mb-50"
                    data-aos="fade-right"
                    data-aos-delay="20"
                  >
                    <img
                      src={url("/hanzlla.jpg")}
                      alt="Hanzlla Soomro"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="col-xl-7 col-lg-12">
                  <div
                    className="team-content mb-50"
                    data-aos="fade-left"
                    data-aos-delay="20"
                  >
                    <h3 className="title">Hanzlla Soomro</h3>
                    <p className="position">Software engineer</p>
                    <p>
                      I build websites, mobile apps and tools for working with
                      data. My projects range from a carbon footprint tracker to
                      a Java arcade game. Explore the code on GitHub or contact
                      me to discuss your idea.
                    </p>
                    <div className="row">
                      <div className="col-xl-6 col-lg-6 col-md-6">
                        <div className="information-item d-flex mb-40">
                          <div className="icon">
                            <i className="fas fa-phone"></i>
                          </div>
                          <div className="text">
                            <h4>Phone</h4>
                            <p>
                              <a href={contact.tel}>{contact.phone}</a>
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="col-xl-6 col-lg-6 col-md-6">
                        <div className="information-item d-flex mb-40">
                          <div className="icon">
                            <i className="fas fa-envelope-open"></i>
                          </div>
                          <div className="text">
                            <h4>Email</h4>
                            <p>
                              <a href={contact.mail}>{contact.email}</a>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="social-box">
                      <h5>Social profiles</h5>
                      <ul className="social-link">
                        <li>
                          <a href={contact.mail} aria-label="Email">
                            <i className="far fa-envelope"></i>
                          </a>
                        </li>
                        <li>
                          <a href={contact.github} aria-label="GitHub">
                            <i className="fab fa-github"></i>
                          </a>
                        </li>
                        <li>
                          <a href={contact.instagram} aria-label="Instagram">
                            <i className="fab fa-instagram"></i>
                          </a>
                        </li>
                        <li>
                          <a
                            href="https://www.linkedin.com/in/hanzlla-soomro-85a258211/"
                            aria-label="LinkedIn"
                          >
                            <i className="fab fa-linkedin-in"></i>
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="skill-section gray-light pt-120 pb-70">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6">
                <div className="skill-content-box mb-50">
                  <div className="section-title mb-30">
                    <span className="sub-title sub-title-bg">
                      Project skills
                    </span>
                    <h2>An example development roadmap</h2>
                  </div>
                  <p>
                    These bars illustrate how progress can be tracked during a
                    web project.
                  </p>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="progress-list">
                  <div className="single-progress-item mb-35">
                    <div className="progress-title">
                      <h5>
                        Web development<span>80%</span>
                      </h5>
                    </div>
                    <div className="progress">
                      <div
                        className="progress-bar progress-bar-striped"
                        style={{ width: "80%" }}
                        data-aos="fade-right"
                      ></div>
                    </div>
                  </div>
                  <div className="single-progress-item mb-35">
                    <div className="progress-title">
                      <h5>
                        Backend services<span>95%</span>
                      </h5>
                    </div>
                    <div className="progress">
                      <div
                        className="progress-bar progress-bar-striped"
                        style={{ width: "95%" }}
                        data-aos="fade-right"
                      ></div>
                    </div>
                  </div>
                  <div className="single-progress-item mb-35">
                    <div className="progress-title">
                      <h5>
                        Interface design<span>70%</span>
                      </h5>
                    </div>
                    <div className="progress">
                      <div
                        className="progress-bar progress-bar-striped"
                        style={{ width: "70%" }}
                        data-aos="fade-right"
                      ></div>
                    </div>
                  </div>
                  <div className="single-progress-item mb-35">
                    <div className="progress-title">
                      <h5>
                        Browser testing<span>90%</span>
                      </h5>
                    </div>
                    <div className="progress">
                      <div
                        className="progress-bar progress-bar-striped"
                        style={{ width: "90%" }}
                        data-aos="fade-right"
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="contact-area contact-style-two pt-120 pb-120">
          <div className="container">
            <div
              className="contact-wrapper"
              data-aos="fade-up"
              data-aos-delay="20"
            >
              <div className="row">
                <div className="col-lg-10">
                  <div className="section-title mb-30">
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
      </main>
      <DefaultFooter />
    </>
  );
}
