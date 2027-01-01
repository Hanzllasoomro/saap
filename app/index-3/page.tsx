import { url, contact } from "@/components/site";
import {
  Header,
  DefaultFooter,
  SupportPricing,
  StudioNotes,
} from "@/components/sections";
export const metadata = { title: "SaaS development" };
export default function Page() {
  return (
    <>
      <Header />
      <main>
        <section
          className="hero-area hero-style-three bg_cover"
          style={{
            backgroundImage:
              "url(" + url("/assets/images/hero/hero-bg-2.png") + ")",
          }}
        >
          <div className="shape shape-one scene">
            <span data-depth="3"></span>
          </div>
          <div className="shape shape-two scene">
            <span data-depth="5"></span>
          </div>
          <div className="shape shape-three scene">
            <span data-depth="4"></span>
          </div>
          <div className="shape shape-four scene">
            <span data-depth=".5"></span>
          </div>
          <div className="container">
            <div className="row">
              <div className="col-lg-7">
                <div className="hero-content">
                  <span
                    className="sub-title"
                    data-aos="fade-up"
                    data-aos-delay="50"
                  >
                    Software development
                  </span>
                  <h1 data-aos="fade-up" data-aos-delay="80">
                    Build your first SaaS product
                  </h1>
                  <p data-aos="fade-up" data-aos-delay="90">
                    Turn your idea into a working web app. Start with one core
                    task, then add the integrations your team needs.
                  </p>
                  <a
                    href={url("/about/")}
                    className="main-btn btn-gradient-yellow"
                    data-aos="fade-up"
                    data-aos-delay="100"
                  >
                    About the studio
                  </a>
                </div>
              </div>
              <div className="col-lg-5">
                <div
                  className="hero-img"
                  data-aos="fade-left"
                  data-aos-delay="50"
                >
                  <img
                    src={url("/assets/images/hero/hero-img-3.svg")}
                    alt="Saap analytics dashboard preview"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="features-area pt-120">
          <div className="container">
            <div className="row features-wrapper features-wrapper-one">
              <div className="col-lg-4 col-md-6 col-sm-12">
                <div
                  className="block-style-five d-flex animated-hover-icon mb-40"
                  data-aos="fade-up"
                  data-aos-delay="40"
                >
                  <div className="icon g-bg-one">
                    <i className="flaticon-united"></i>
                  </div>
                  <div className="text">
                    <h3 className="title">Discovery</h3>
                    <p>
                      Start with the person using the product and the task they
                      need to finish.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-sm-12">
                <div
                  className="block-style-five d-flex animated-hover-icon mb-40"
                  data-aos="fade-up"
                  data-aos-delay="60"
                >
                  <div className="icon g-bg-two">
                    <i className="flaticon-idea"></i>
                  </div>
                  <div className="text">
                    <h3 className="title">Prototyping</h3>
                    <p>
                      Try the main flow on a phone before committing to the full
                      build.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-sm-12">
                <div
                  className="block-style-five d-flex animated-hover-icon mb-40"
                  data-aos="fade-up"
                  data-aos-delay="80"
                >
                  <div className="icon g-bg-one">
                    <i className="flaticon-united"></i>
                  </div>
                  <div className="text">
                    <h3 className="title">Delivery</h3>
                    <p>
                      Review a working preview, test the details and publish to
                      your domain.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="fancy-text-block fancy-text-block-five pt-120">
          <div className="container">
            <div className="row">
              <div className="col-lg-6">
                <div
                  className="img-holder mb-50"
                  data-aos="fade-right"
                  data-aos-delay="40"
                >
                  <img
                    src={url("/assets/images/block/img-13.svg")}
                    alt=""
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="col-lg-6">
                <div className="text-wrapper mb-50">
                  <div
                    className="section-title mb-20"
                    data-aos="fade-up"
                    data-aos-delay="50"
                  >
                    <span className="sub-title sub-title-bg">
                      Product planning
                    </span>
                    <h2>Decide what to build first</h2>
                  </div>
                  <p data-aos="fade-up" data-aos-delay="60">
                    A short discovery session can identify the features that
                    belong in the first release.
                  </p>
                  <ul>
                    <li
                      className="block-check-item d-flex mb-20"
                      data-aos="fade-up"
                      data-aos-delay="80"
                    >
                      <div className="icon">
                        <i className="fas fa-check"></i>
                      </div>
                      <div className="text">
                        <h5>Research</h5>
                        <p>Compare the tools your users already rely on.</p>
                      </div>
                    </li>
                    <li
                      className="block-check-item d-flex mb-20"
                      data-aos="fade-up"
                      data-aos-delay="90"
                    >
                      <div className="icon">
                        <i className="fas fa-check"></i>
                      </div>
                      <div className="text">
                        <h5>Priorities</h5>
                        <p>Separate essential tasks from future ideas.</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="fancy-text-block fancy-text-block-six pt-30 pb-80">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6">
                <div className="text-wrapper mb-40">
                  <div
                    className="section-title mb-20"
                    data-aos="fade-up"
                    data-aos-delay="40"
                  >
                    <span className="sub-title sub-title-bg">Development</span>
                    <h2>Connect the screens to real data</h2>
                  </div>
                  <p data-aos="fade-up" data-aos-delay="50">
                    Give every screen a clear loading state, a useful error
                    message and an easy way to try again. Test the first release
                    with representative data.
                  </p>
                  <a
                    href={url("/about/")}
                    className="main-btn bordered-btn bordered-yellow"
                    data-aos="fade-up"
                    data-aos-delay="60"
                  >
                    Learn more
                  </a>
                </div>
              </div>
              <div className="col-lg-6">
                <div
                  className="img-holder text-right mb-40"
                  data-aos="fade-left"
                  data-aos-delay="70"
                >
                  <img
                    src={url("/assets/images/block/img-14.svg")}
                    alt=""
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="service-area service-style-one pt-120">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-6">
                <div
                  className="section-title text-center mb-55"
                  data-aos="fade-up"
                  data-aos-delay="40"
                >
                  <span className="sub-title sub-title-bg">Services</span>
                  <h2>Design, build and review</h2>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-4 col-md-6 col-sm-12">
                <div
                  className="block-style-six text-center mb-40"
                  data-aos="fade-up"
                  data-aos-delay="50"
                >
                  <div className="img-holder">
                    <img
                      src={url("/assets/images/service/img-1.svg")}
                      alt=""
                      loading="lazy"
                    />
                  </div>
                  <div className="text">
                    <h3 className="title">
                      <a href={url("/service-details/")}>Discovery</a>
                    </h3>
                    <p>
                      Start with the person using the product and the task they
                      need to finish.
                    </p>
                    <a href={url("/service-details/")} className="btn_link">
                      Explore
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-sm-12">
                <div
                  className="block-style-six text-center mb-40"
                  data-aos="fade-up"
                  data-aos-delay="60"
                >
                  <div className="img-holder">
                    <img
                      src={url("/assets/images/service/img-2.svg")}
                      alt=""
                      loading="lazy"
                    />
                  </div>
                  <div className="text">
                    <h3 className="title">
                      <a href={url("/service-details/")}>Prototyping</a>
                    </h3>
                    <p>
                      Try the main flow on a phone before committing to the full
                      build.
                    </p>
                    <a href={url("/service-details/")} className="btn_link">
                      Explore
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-sm-12">
                <div
                  className="block-style-six text-center mb-40"
                  data-aos="fade-up"
                  data-aos-delay="70"
                >
                  <div className="img-holder">
                    <img
                      src={url("/assets/images/service/img-3.svg")}
                      alt=""
                      loading="lazy"
                    />
                  </div>
                  <div className="text">
                    <h3 className="title">
                      <a href={url("/service-details/")}>Delivery</a>
                    </h3>
                    <p>
                      Review a working preview, test the details and publish to
                      your domain.
                    </p>
                    <a href={url("/service-details/")} className="btn_link">
                      Explore
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="about-area about-style-one pt-80 pb-70">
          <div className="container">
            <div className="row">
              <div className="col-lg-6">
                <div
                  className="img-holder mb-50"
                  data-aos="fade-right"
                  data-aos-delay="40"
                >
                  <img
                    src={url("/assets/images/about/img-1.svg")}
                    alt=""
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="col-lg-6">
                <div className="text-wrapper mb-50">
                  <div
                    className="section-title mb-25"
                    data-aos="fade-up"
                    data-aos-delay="50"
                  >
                    <span className="sub-title sub-title-bg">
                      Example roadmap
                    </span>
                    <h2>Track progress before launch</h2>
                  </div>
                  <p data-aos="fade-up" data-aos-delay="60">
                    Sample milestones for a web application in development.
                  </p>
                  <div className="progress-list">
                    <div className="single-progress-item mb-35">
                      <div className="progress-title">
                        <h5>
                          Feature delivery<span>80%</span>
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
                          Design review<span>90%</span>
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
          </div>
        </section>
        <section className="cta-area cta-style-three blue-dark-gradient pt-100 pb-60">
          <div className="shape shape-one scene">
            <span data-depth=".1">
              <img
                src={url("/assets/images/shape/shape-4.png")}
                alt=""
                loading="lazy"
              />
            </span>
          </div>
          <div className="shape shape-two scene">
            <span data-depth=".2">
              <img
                src={url("/assets/images/shape/shape-5.png")}
                alt=""
                loading="lazy"
              />
            </span>
          </div>
          <div className="shape shape-three scene">
            <span data-depth=".3"></span>
          </div>
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-8">
                <div className="text-wrapper mb-40">
                  <div
                    className="section-title section-title-white"
                    data-aos="fade-right"
                  >
                    <h2>Have a software idea in mind?</h2>
                  </div>
                </div>
              </div>
              <div className="col-lg-4">
                <div
                  className="button-box float-md-right mb-40"
                  data-aos="fade-left"
                >
                  <a
                    href={url("/contact/")}
                    className="main-btn btn-gradient-yellow"
                  >
                    Start a project
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="portfolio-area pt-120 pb-120">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-6">
                <div className="section-title text-center mb-55">
                  <span className="sub-title sub-title-bg">Portfolio</span>
                  <h2>Selected projects</h2>
                </div>
              </div>
            </div>
            <div className="portfolio-slider-one">
              <div className="portfolio-style-one" data-aos="fade-up">
                <div className="portfolio-holder">
                  <img
                    src={url("/assets/images/portfolio/img-1.svg")}
                    alt="EcoTrackify"
                    loading="lazy"
                  />
                  <div className="portfolio-hover">
                    <div className="hover-content">
                      <h3 className="title">
                        <a href={url("/portfolio-details/")}>EcoTrackify</a>
                      </h3>
                      <p>Carbon tracking</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="portfolio-style-one" data-aos="fade-up">
                <div className="portfolio-holder">
                  <img
                    src={url("/assets/images/portfolio/img-2.svg")}
                    alt="QuickAI"
                    loading="lazy"
                  />
                  <div className="portfolio-hover">
                    <div className="hover-content">
                      <h3 className="title">
                        <a href="https://github.com/Hanzllasoomro/QuickAI">
                          QuickAI
                        </a>
                      </h3>
                      <p>AI tools</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="portfolio-style-one" data-aos="fade-up">
                <div className="portfolio-holder">
                  <img
                    src={url("/assets/images/portfolio/img-3.svg")}
                    alt="Quizzer"
                    loading="lazy"
                  />
                  <div className="portfolio-hover">
                    <div className="hover-content">
                      <h3 className="title">
                        <a href="https://github.com/Hanzllasoomro/Quizzer">
                          Quizzer
                        </a>
                      </h3>
                      <p>Learning</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="portfolio-style-one" data-aos="fade-up">
                <div className="portfolio-holder">
                  <img
                    src={url("/assets/images/portfolio/img-4.svg")}
                    alt="MarkShadows"
                    loading="lazy"
                  />
                  <div className="portfolio-hover">
                    <div className="hover-content">
                      <h3 className="title">
                        <a href="https://github.com/Hanzllasoomro/Markshadows">
                          MarkShadows
                        </a>
                      </h3>
                      <p>Portfolio</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <SupportPricing />
        <StudioNotes />
      </main>
      <DefaultFooter />
    </>
  );
}
