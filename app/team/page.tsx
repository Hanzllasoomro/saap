import { url, contact } from "@/components/site";
import { Header, DefaultFooter, Breadcrumbs } from "@/components/sections";
export const metadata = { title: "The studio" };
export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs title="The studio" label="The studio" />
        <section className="team-area team-style-one pt-120 pb-80">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-6">
                <div
                  className="section-title text-center mb-55"
                  data-aos="fade-up"
                  data-aos-delay="20"
                >
                  <span className="sub-title sub-title-bg">The studio</span>
                  <h2>Meet Hanzlla and explore the work</h2>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-3 col-md-6 col-sm-12">
                <div
                  className="team-item mb-40"
                  data-aos="fade-up"
                  data-aos-delay="25"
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
              <div className="col-lg-3 col-md-6 col-sm-12">
                <div
                  className="team-item mb-40"
                  data-aos="fade-up"
                  data-aos-delay="30"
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
              <div className="col-lg-3 col-md-6 col-sm-12">
                <div
                  className="team-item mb-40"
                  data-aos="fade-up"
                  data-aos-delay="35"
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
              <div className="col-lg-3 col-md-6 col-sm-12">
                <div
                  className="team-item mb-40"
                  data-aos="fade-up"
                  data-aos-delay="40"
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
                          <a href={url("/services/#design")}>
                            Interface design
                          </a>
                        </h5>
                        <p className="position">Layouts and prototypes</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 col-sm-12">
                <div
                  className="team-item mb-40"
                  data-aos="fade-up"
                  data-aos-delay="45"
                >
                  <div className="img-holder">
                    <img
                      src={url("/assets/images/team/img-5.svg")}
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
                          <a href={url("/services/#backend")}>
                            Backend services
                          </a>
                        </h5>
                        <p className="position">APIs and databases</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 col-sm-12">
                <div
                  className="team-item mb-40"
                  data-aos="fade-up"
                  data-aos-delay="50"
                >
                  <div className="img-holder">
                    <img
                      src={url("/assets/images/team/img-6.svg")}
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
                          <a href={url("/services/#data")}>Data analysis</a>
                        </h5>
                        <p className="position">Reports and charts</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 col-sm-12">
                <div
                  className="team-item mb-40"
                  data-aos="fade-up"
                  data-aos-delay="55"
                >
                  <div className="img-holder">
                    <img
                      src={url("/assets/images/team/img-7.svg")}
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
                          <a href={url("/services/#web")}>Quality checks</a>
                        </h5>
                        <p className="position">Browsers and devices</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 col-sm-12">
                <div
                  className="team-item mb-40"
                  data-aos="fade-up"
                  data-aos-delay="60"
                >
                  <div className="img-holder">
                    <img
                      src={url("/assets/images/team/img-8.svg")}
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
                          <a href={url("/services/#automation")}>Deployment</a>
                        </h5>
                        <p className="position">Hosting and updates</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <DefaultFooter />
    </>
  );
}
