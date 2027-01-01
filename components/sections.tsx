import { url, contact } from "@/components/site";
export function Header({
  variant = "default",
}: {
  variant?: "main" | "purple" | "default";
}) {
  return (
    <>
      <div className="preloader" aria-hidden="true">
        <div className="loader">
          <div className="pre-shadow"></div>
          <div className="pre-box"></div>
        </div>
      </div>
      <div
        className="modal fade"
        id="search-modal"
        aria-label="Search Saap"
        tabIndex={-1}
      >
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content">
            <button
              className="text-white align-self-end bg-transparent border-0"
              data-dismiss="modal"
              aria-label="Close search"
            >
              ✕
            </button>
            <form data-kind="search">
              <div className="form_group">
                <input
                  type="search"
                  className="form_control"
                  placeholder="Search Saap…"
                  name="query"
                  required
                  aria-label="Search Saap…"
                />
                <button className="search_btn" aria-label="Search">
                  <i className="fa fa-search"></i>
                </button>
              </div>
              <div className="results" aria-live="polite"></div>
            </form>
          </div>
        </div>
      </div>
      <header className="theme-header transparent-header">
        <div
          className={
            variant === "purple"
              ? "header-navigation navigation-purple"
              : "header-navigation navigation-white"
          }
        >
          <div className="nav-overlay"></div>
          <div className="container">
            <div className="primary-menu">
              <div className="site-branding">
                <a href={url("/")} className="brand-logo">
                  <img
                    src={url(
                      variant === "purple"
                        ? "/assets/images/logo/logo-3.svg"
                        : "/assets/images/logo/logo-1.svg",
                    )}
                    alt="Saap"
                  />
                </a>
              </div>
              <div className="nav-menu nav-ml-auto">
                <div className="sidebar-logo">
                  <a href={url("/")} className="brand-logo">
                    <img
                      src={url("/assets/images/logo/logo-3.svg")}
                      alt="Saap"
                    />
                  </a>
                </div>
                <button
                  className="navbar-close"
                  aria-label="Close menu"
                  type="button"
                >
                  <i className="far fa-times"></i>
                </button>
                <nav className="main-menu">
                  <ul>
                    <li className="menu-item has-children">
                      <a href={url("/")}>Home</a>
                      <ul className="sub-menu">
                        <li>
                          <a href={url("/")}>Overview</a>
                        </li>
                        <li>
                          <a href={url("/index-2/")}>Product design</a>
                        </li>
                        <li>
                          <a href={url("/index-3/")}>SaaS development</a>
                        </li>
                      </ul>
                    </li>
                    <li className="menu-item has-children">
                      <a href={url("/services/")}>Services</a>
                      <ul className="sub-menu">
                        <li>
                          <a href={url("/services/")}>Services</a>
                        </li>
                        <li>
                          <a href={url("/service-details/")}>
                            Development process
                          </a>
                        </li>
                      </ul>
                    </li>
                    <li className="menu-item has-children">
                      <a href={url("/about/")}>Studio</a>
                      <ul className="sub-menu">
                        <li>
                          <a href={url("/about/")}>About Us</a>
                        </li>
                        <li className="has-children">
                          <a href={url("/portfolio/")}>Portfolio</a>
                          <ul className="sub-menu">
                            <li>
                              <a href={url("/portfolio/")}>Portfolio</a>
                            </li>
                            <li>
                              <a href={url("/portfolio-details/")}>
                                EcoTrackify
                              </a>
                            </li>
                          </ul>
                        </li>
                        <li>
                          <a href={url("/team/")}>Studio skills</a>
                        </li>
                        <li>
                          <a href={url("/team-details/")}>Hanzlla Soomro</a>
                        </li>
                        <li>
                          <a href={url("/pricing/")}>Pricing</a>
                        </li>
                        <li>
                          <a href={url("/faq/")}>FAQ</a>
                        </li>
                      </ul>
                    </li>
                    <li className="menu-item has-children">
                      <a href={url("/blog-standard/")}>Blog</a>
                      <ul className="sub-menu">
                        <li>
                          <a href={url("/blog-standard/")}>All articles</a>
                        </li>
                        <li>
                          <a href={url("/blog-details/")}>Featured article</a>
                        </li>
                      </ul>
                    </li>
                    <li className="menu-item">
                      <a href={url("/contact/")}>Contact</a>
                    </li>
                  </ul>
                </nav>
              </div>
              <div className="header-right-nav">
                <ul className="d-inline-flex align-items-center">
                  <li className="search-item">
                    <a
                      href="#search-modal"
                      data-toggle="modal"
                      data-target="#search-modal"
                      aria-label="Search site"
                    >
                      <i className="fas fa-search"></i>
                    </a>
                  </li>
                  <li className="nav-button">
                    <a
                      href={url("/contact/")}
                      className={
                        "main-btn " +
                        (variant === "purple"
                          ? "btn-purple-dark"
                          : variant === "main"
                            ? "bordered-btn"
                            : "btn-gradient-yellow")
                      }
                    >
                      Get in touch
                    </a>
                  </li>
                  <li className="nav-toggle-btn">
                    <button
                      className="navbar-toggler"
                      aria-label="Open menu"
                      type="button"
                    >
                      <span></span>
                      <span></span>
                      <span></span>
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
export function MainFooter() {
  return (
    <>
      <footer className="footer-area footer-default">
        <div className="container">
          <div className="footer-widget pt-100 pb-55">
            <div className="row">
              <div className="col-lg-3 col-md-6 col-sm-12">
                <div
                  className="widget about-widget mb-40"
                  data-aos="fade-up"
                  data-aos-delay="30"
                >
                  <div className="site-branding">
                    <a href={url("/")}>
                      <img
                        src={url("/assets/images/logo/logo-3.svg")}
                        alt="Saap"
                      />
                    </a>
                  </div>
                  <p>Saap is the software studio of Hanzlla Soomro.</p>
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
              <div className="col-lg-3 col-md-6 col-sm-12">
                <div
                  className="widget footer-nav-widget mb-40"
                  data-aos="fade-up"
                  data-aos-delay="40"
                >
                  <h4 className="widget-title">Explore</h4>
                  <ul className="footer-nav">
                    <li>
                      <a href={url("/")}>Overview</a>
                    </li>
                    <li>
                      <a href={url("/services/")}>Services</a>
                    </li>
                    <li>
                      <a href={url("/portfolio/")}>Portfolio</a>
                    </li>
                    <li>
                      <a href={url("/blog-standard/")}>Studio journal</a>
                    </li>
                    <li>
                      <a href={url("/pricing/")}>Pricing</a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 col-sm-12">
                <div
                  className="widget footer-nav-widget"
                  data-aos="fade-up"
                  data-aos-delay="50"
                >
                  <div className="widget footer-nav-widget mb-40">
                    <h4 className="widget-title">Services</h4>
                    <ul className="footer-nav">
                      <li>
                        <a href={url("/services/#web")}>Web development</a>
                      </li>
                      <li>
                        <a href={url("/services/#mobile")}>Mobile apps</a>
                      </li>
                      <li>
                        <a href={url("/services/#design")}>Design</a>
                      </li>
                      <li>
                        <a href={url("/service-details/")}>Process</a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 col-sm-12">
                <div
                  className="widget contact-info-widget mb-40"
                  data-aos="fade-up"
                  data-aos-delay="60"
                >
                  <h4 className="widget-title">Contact</h4>
                  <ul className="info-list">
                    <li>
                      <span>
                        <i className="far fa-phone"></i>
                        <a href={contact.tel}>{contact.phone}</a>
                      </span>
                    </li>
                    <li>
                      <span>
                        <i className="far fa-envelope-open-text"></i>
                        <a href={contact.mail}>{contact.email}</a>
                      </span>
                    </li>
                    <li>
                      <span>
                        <i className="far fa-map-marker-alt"></i>Pakistan
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="footer-copyright">
            <div className="row">
              <div className="col-lg-12">
                <div className="text text-center">
                  <p>
                    © Saap · Hanzlla Soomro ·{" "}
                    <a href={url("/credits.html")}>Icon credits</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
      <a href="#top" className="back-to-top" aria-label="Back to top">
        <i className="far fa-angle-up"></i>
      </a>
    </>
  );
}
export function Studio() {
  return (
    <>
      <section className="team-area team-style-one pb-90">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-6">
              <div
                className="section-title text-center mb-55"
                data-aos="fade-up"
              >
                <span className="sub-title sub-title-bg">The studio</span>
                <h2>Meet Hanzlla and explore the work</h2>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-xl-3 col-lg-6 col-md-6 col-sm-12">
              <div
                className="team-item mb-40"
                data-aos="fade-up"
                data-aos-delay="30"
              >
                <div className="img-holder">
                  <img
                    src={url("/hanzlla.jpg")}
                    alt="Hanzlla Soomro"
                    loading="lazy"
                  />
                  <div className="team-hover">
                    <div className="hover-content text-center">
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
                      </ul>
                      <h5>
                        <a href={url("/team-details/")}>Hanzlla Soomro</a>
                      </h5>
                      <p className="position">Software engineer</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-lg-6 col-md-6 col-sm-12">
              <div
                className="team-item mb-40"
                data-aos="fade-up"
                data-aos-delay="40"
              >
                <div className="img-holder">
                  <img
                    src={url("/assets/images/team/img-2.svg")}
                    alt=""
                    loading="lazy"
                  />
                  <div className="team-hover">
                    <div className="hover-content text-center">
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
                      </ul>
                      <h5>
                        <a href={url("/services/#web")}>Web development</a>
                      </h5>
                      <p className="position">React and Next.js</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-lg-6 col-md-6 col-sm-12">
              <div
                className="team-item mb-40"
                data-aos="fade-up"
                data-aos-delay="50"
              >
                <div className="img-holder">
                  <img
                    src={url("/assets/images/team/img-3.svg")}
                    alt=""
                    loading="lazy"
                  />
                  <div className="team-hover">
                    <div className="hover-content text-center">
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
                      </ul>
                      <h5>
                        <a href={url("/services/#mobile")}>Mobile apps</a>
                      </h5>
                      <p className="position">Flutter and Android</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-lg-6 col-md-6 col-sm-12">
              <div
                className="team-item mb-40"
                data-aos="fade-up"
                data-aos-delay="60"
              >
                <div className="img-holder">
                  <img
                    src={url("/assets/images/team/img-4.svg")}
                    alt=""
                    loading="lazy"
                  />
                  <div className="team-hover">
                    <div className="hover-content text-center">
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
                      </ul>
                      <h5>
                        <a href={url("/services/#design")}>Interface design</a>
                      </h5>
                      <p className="position">Layouts and prototypes</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export function WebsitePricing() {
  return (
    <>
      <section className="pricing-area pricing-style-one pt-120 pb-80">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-5">
              <div
                className="section-title text-center mb-55"
                data-aos="fade-up"
                data-aos-delay="30"
              >
                <span className="sub-title sub-title-bg">Website packages</span>
                <h2>Sample pricing</h2>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-4 col-md-6 col-sm-12">
              <div
                className="pricing-item pricing-item-one block-icon-animate mb-40"
                data-aos="fade-up"
                data-aos-delay="40"
              >
                <div className="pricing-header d-flex">
                  <div className="icon">
                    <i className="flaticon-shuttle"></i>
                  </div>
                  <div className="title">
                    <span className="plan">Basic Plan</span>
                    <h2 className="price">
                      <span className="sign">$</span>29
                      <span className="duration">/mo</span>
                    </h2>
                  </div>
                </div>
                <div className="pricing-body">
                  <ul className="check-list-one">
                    <li className="check">Responsive design</li>
                    <li className="check">One landing page</li>
                    <li className="uncheck">Contact links</li>
                    <li className="uncheck">Basic SEO</li>
                    <li className="uncheck">Email support</li>
                  </ul>
                  <a
                    href={url("/contact/")}
                    className="main-btn bordered-btn bordered-blue"
                  >
                    Get a quote
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12">
              <div
                className="pricing-item pricing-item-one block-icon-animate mb-40"
                data-aos="fade-up"
                data-aos-delay="50"
              >
                <div className="pricing-header d-flex">
                  <div className="icon">
                    <i className="flaticon-medal"></i>
                  </div>
                  <div className="title">
                    <span className="plan">Standard Plan</span>
                    <h2 className="price">
                      <span className="sign">$</span>69
                      <span className="duration">/mo</span>
                    </h2>
                  </div>
                </div>
                <div className="pricing-body">
                  <ul className="check-list-one">
                    <li className="check">Responsive design</li>
                    <li className="check">Up to five pages</li>
                    <li className="uncheck">Contact links</li>
                    <li className="uncheck">SEO and analytics</li>
                    <li className="uncheck">Content updates</li>
                  </ul>
                  <a
                    href={url("/contact/")}
                    className="main-btn bordered-btn bordered-blue"
                  >
                    Get a quote
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12">
              <div
                className="pricing-item pricing-item-one block-icon-animate mb-40"
                data-aos="fade-up"
                data-aos-delay="60"
              >
                <div className="pricing-header d-flex">
                  <div className="icon">
                    <i className="flaticon-crown"></i>
                  </div>
                  <div className="title">
                    <span className="plan">Premium Plan</span>
                    <h2 className="price">
                      <span className="sign">$</span>129
                      <span className="duration">/mo</span>
                    </h2>
                  </div>
                </div>
                <div className="pricing-body">
                  <ul className="check-list-one">
                    <li className="check">Responsive design</li>
                    <li className="check">Up to ten pages</li>
                    <li className="uncheck">Contact links</li>
                    <li className="uncheck">Analytics dashboard</li>
                    <li className="uncheck">Priority support</li>
                  </ul>
                  <a
                    href={url("/contact/")}
                    className="main-btn bordered-btn bordered-blue"
                  >
                    Get a quote
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function CommonQuestions() {
  return (
    <>
      <section className="faq-area pt-120 pb-70">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="img-holder mb-50">
                <img
                  src={url("/assets/images/faq/img-1.svg")}
                  alt=""
                  loading="lazy"
                />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="text-wrapper mb-50">
                <div
                  className="section-title mb-35"
                  data-aos="fade-up"
                  data-aos-delay="50"
                >
                  <span className="sub-title sub-title-bg">Project FAQ</span>
                  <h2>Working together</h2>
                </div>
                <div
                  className="faq-accordian faq-accordian-one"
                  data-aos="fade-up"
                  data-aos-delay="60"
                >
                  <div className="accordion" id="accordionOne">
                    <div className="card mb-10">
                      <div className="card-header">
                        <a
                          href="#collapseOne"
                          data-toggle="collapse"
                          data-target="#collapseOne"
                          aria-expanded="true"
                          className=""
                        >
                          <i className="fas fa-question bg-one"></i>How do I
                          start a project?
                        </a>
                      </div>
                      <div
                        id="collapseOne"
                        className="collapse show"
                        data-parent="#accordionOne"
                      >
                        <div className="card-body">
                          <p>
                            Send a short brief, your preferred launch date and
                            any links or sketches through the contact page.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="card mb-10">
                      <div className="card-header">
                        <a
                          href="#collapseTwo"
                          className="collapsed"
                          data-toggle="collapse"
                          data-target="#collapseTwo"
                          aria-expanded="false"
                        >
                          <i className="fas fa-question bg-one"></i>Can you use
                          my existing design?
                        </a>
                      </div>
                      <div
                        id="collapseTwo"
                        className="collapse"
                        data-parent="#accordionOne"
                      >
                        <div className="card-body">
                          <p>
                            Yes. Share your design files and list the
                            interactions that matter. I can adapt the layout for
                            phones and tablets.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="card mb-10">
                      <div className="card-header">
                        <a
                          href="#collapseThree"
                          className="collapsed"
                          data-toggle="collapse"
                          data-target="#collapseThree"
                          aria-expanded="false"
                        >
                          <i className="fas fa-question bg-one"></i>What affects
                          the quote?
                        </a>
                      </div>
                      <div
                        id="collapseThree"
                        className="collapse"
                        data-parent="#accordionOne"
                      >
                        <div className="card-body">
                          <p>
                            The number of screens, data sources, integrations
                            and review rounds all affect the estimate. We agree
                            on the scope first.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export function SupportPricing() {
  return (
    <>
      <section className="pricing-area pb-30">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-4">
              <div
                className="section-title text-center mb-30"
                data-aos="fade-up"
              >
                <span className="sub-title sub-title-bg">Ongoing support</span>
                <h2>Sample pricing</h2>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-12">
              <div
                className="switch-toggle-btn text-center mb-60"
                data-aos="fade-up"
              >
                <span>Monthly</span>
                <label className="switch-box">
                  <input
                    type="checkbox"
                    id="checkActive"
                    aria-label="Show annual prices"
                  />
                  <span className="switch-slide round"></span>
                </label>
                <span>Annually</span>
              </div>
            </div>
          </div>
          <div className="row no-gutters">
            <div className="col-lg-4 col-md-6 col-sm-12">
              <div
                className="pricing-item pricing-item-two mb-40 text-center"
                data-aos="fade-up"
                data-aos-delay="30"
              >
                <div className="pricing-header">
                  <div className="title">
                    <span className="plan">Basic Plan</span>
                    <h2 className="price price-one">
                      <span className="sign">$</span>124
                      <span className="duration">/mo</span>
                    </h2>
                    <h2 className="price price-two">
                      <span className="sign">$</span>1240
                      <span className="duration">/yr</span>
                    </h2>
                  </div>
                  <div className="img-holder">
                    <img
                      src={url("/assets/images/pricing/img-1.svg")}
                      alt=""
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="pricing-body">
                  <ul className="check-list-two">
                    <li className="check">Site maintenance</li>
                    <li className="check">Dependency review</li>
                    <li className="uncheck">Content edits</li>
                    <li className="uncheck">Monthly report</li>
                    <li className="uncheck">Email support</li>
                  </ul>
                  <a
                    href={url("/contact/")}
                    className="main-btn btn-gradient-yellow"
                  >
                    Get a quote
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12">
              <div
                className="pricing-item pricing-item-two popular-pricing mb-40 text-center"
                data-aos="fade-up"
                data-aos-delay="50"
              >
                <div className="pricing-header">
                  <div className="title">
                    <span className="plan">Standard Plan</span>
                    <h2 className="price price-one">
                      <span className="sign">$</span>148
                      <span className="duration">/mo</span>
                    </h2>
                    <h2 className="price price-two">
                      <span className="sign">$</span>1480
                      <span className="duration">/yr</span>
                    </h2>
                  </div>
                  <div className="img-holder">
                    <img
                      src={url("/assets/images/pricing/img-2.svg")}
                      alt=""
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="pricing-body">
                  <ul className="check-list-two">
                    <li className="check">Site maintenance</li>
                    <li className="check">Dependency review</li>
                    <li className="uncheck">Content edits</li>
                    <li className="uncheck">Twice-monthly reports</li>
                    <li className="uncheck">Priority email</li>
                  </ul>
                  <a href={url("/contact/")} className="main-btn btn-white">
                    Get a quote
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12">
              <div
                className="pricing-item pricing-item-two mb-40 text-center"
                data-aos="fade-up"
                data-aos-delay="70"
              >
                <div className="pricing-header">
                  <div className="title">
                    <span className="plan">Premium Plan</span>
                    <h2 className="price price-one">
                      <span className="sign">$</span>184
                      <span className="duration">/mo</span>
                    </h2>
                    <h2 className="price price-two">
                      <span className="sign">$</span>1840
                      <span className="duration">/yr</span>
                    </h2>
                  </div>
                  <div className="img-holder">
                    <img
                      src={url("/assets/images/pricing/img-3.svg")}
                      alt=""
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="pricing-body">
                  <ul className="check-list-two">
                    <li className="check">Site maintenance</li>
                    <li className="check">Dependency review</li>
                    <li className="uncheck">Content edits</li>
                    <li className="uncheck">Weekly reports</li>
                    <li className="uncheck">Scheduled calls</li>
                  </ul>
                  <a
                    href={url("/contact/")}
                    className="main-btn btn-gradient-yellow"
                  >
                    Get a quote
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export function StudioNotes() {
  return (
    <>
      <section className="testimonial-area testimonial-style-three pt-35 pb-70">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div
                className="text-wrapper mb-50"
                data-aos="fade-up"
                data-aos-delay="30"
              >
                <div className="section-title mb-25">
                  <span className="sub-title sub-title-bg">Studio notes</span>
                  <h2>How I approach a project</h2>
                </div>
                <div className="testimonial-slider-three">
                  <div className="testimonial-item">
                    <div className="testimonial-content">
                      <p>
                        A useful dashboard answers one question first. I sketch
                        the decision a reader needs to make before choosing a
                        chart.
                      </p>
                      <div className="author-thumb-title d-flex align-items-center">
                        <div className="author-thumb">
                          <img
                            src={url("/hanzlla.jpg")}
                            alt="Hanzlla Soomro"
                            loading="lazy"
                          />
                        </div>
                        <div className="author-title">
                          <h5>Hanzlla Soomro</h5>
                          <p className="position">Analytics</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="testimonial-item">
                    <div className="testimonial-content">
                      <p>
                        I test forms on a small phone first. A keyboard can hide
                        the very button a visitor needs to reach.
                      </p>
                      <div className="author-thumb-title d-flex align-items-center">
                        <div className="author-thumb">
                          <img
                            src={url("/hanzlla.jpg")}
                            alt="Hanzlla Soomro"
                            loading="lazy"
                          />
                        </div>
                        <div className="author-title">
                          <h5>Hanzlla Soomro</h5>
                          <p className="position">Mobile design</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div
                className="img-holder mb-50"
                data-aos="fade-right"
                data-aos-delay="40"
              >
                <img
                  src={url("/assets/images/testimonial/img-5.svg")}
                  alt=""
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export function Breadcrumbs({
  title,
  label,
}: {
  title: string;
  label: string;
}) {
  return (
    <>
      <section className="hero-area">
        <div className="breadcrumbs-wrapper blue-dark-gradient">
          <div className="shape shape-one scene">
            <span data-depth="2"></span>
          </div>
          <div className="shape shape-two scene">
            <span data-depth="3"></span>
          </div>
          <div className="shape shape-three scene">
            <span data-depth="4"></span>
          </div>
          <div className="shape shape-four scene">
            <span data-depth=".1"></span>
          </div>
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-8">
                <div className="page-title-text text-center">
                  <h1 className="title">{title}</h1>
                  <ul className="breadcrumbs-link">
                    <li>
                      <a href={url("/")}>Home</a>
                    </li>
                    <li className="active">{label}</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function DefaultFooter() {
  return (
    <>
      <footer className="footer-area blue-dark-gradient footer-white">
        <div className="container">
          <div className="footer-widget pt-100 pb-55">
            <div className="row">
              <div className="col-lg-3 col-md-6 col-sm-12">
                <div
                  className="widget about-widget mb-40"
                  data-aos="fade-up"
                  data-aos-delay="30"
                >
                  <div className="site-branding">
                    <a href={url("/")}>
                      <img
                        src={url("/assets/images/logo/logo-2.svg")}
                        alt="Saap"
                      />
                    </a>
                  </div>
                  <p>Saap is the software studio of Hanzlla Soomro.</p>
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
              <div className="col-lg-3 col-md-6 col-sm-12">
                <div
                  className="widget footer-nav-widget mb-40"
                  data-aos="fade-up"
                  data-aos-delay="40"
                >
                  <h4 className="widget-title">Explore</h4>
                  <ul className="footer-nav">
                    <li>
                      <a href={url("/")}>Overview</a>
                    </li>
                    <li>
                      <a href={url("/services/")}>Services</a>
                    </li>
                    <li>
                      <a href={url("/portfolio/")}>Portfolio</a>
                    </li>
                    <li>
                      <a href={url("/blog-standard/")}>Studio journal</a>
                    </li>
                    <li>
                      <a href={url("/pricing/")}>Pricing</a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 col-sm-12">
                <div
                  className="widget contact-info-widget mb-40"
                  data-aos="fade-up"
                  data-aos-delay="50"
                >
                  <h4 className="widget-title">Contact</h4>
                  <ul className="info-list">
                    <li>
                      <span>
                        <i className="far fa-phone"></i>
                        <a href={contact.tel}>{contact.phone}</a>
                      </span>
                    </li>
                    <li>
                      <span>
                        <i className="far fa-envelope-open-text"></i>
                        <a href={contact.mail}>{contact.email}</a>
                      </span>
                    </li>
                    <li>
                      <span>
                        <i className="far fa-map-marker-alt"></i>Pakistan
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 col-sm-12">
                <div
                  className="widget newsletter-widget mb-40"
                  data-aos="fade-up"
                  data-aos-delay="60"
                >
                  <h4 className="widget-title">Newsletter</h4>
                  <div className="newsletter-content">
                    <p>Request updates via email.</p>
                    <form data-kind="updates">
                      <div className="form_group">
                        <input
                          type="email"
                          className="form_control"
                          placeholder="Email address"
                          name="email"
                          required
                          aria-label="Email address"
                        />
                        <button
                          className="newsletter-btn"
                          aria-label="Request updates via email"
                        >
                          <i className="fas fa-paper-plane"></i>
                        </button>
                      </div>
                      <small className="draft-hint" role="status">
                        Opens your email app to send.
                      </small>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="footer-copyright">
            <div className="row">
              <div className="col-lg-12">
                <div className="text text-center">
                  <p>
                    © Saap · Hanzlla Soomro ·{" "}
                    <a href={url("/credits.html")}>Icon credits</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
      <a href="#top" className="back-to-top" aria-label="Back to top">
        <i className="far fa-angle-up"></i>
      </a>
    </>
  );
}

