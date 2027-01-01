import { url, contact } from "@/components/site";
import { Header, DefaultFooter, Breadcrumbs } from "@/components/sections";
export const metadata = { title: "EcoTrackify" };
export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs title="EcoTrackify" label="EcoTrackify" />
        <section className="portfolio-details-section pt-120">
          <div className="container">
            <div className="portfolio-details-wrapper">
              <div
                className="portfolio-img mb-60"
                data-aos="fade-up"
                data-aos-delay="20"
              >
                <img
                  src={url("/assets/images/portfolio/portfolio-single-1.svg")}
                  alt=""
                  loading="lazy"
                />
              </div>
              <div
                className="portfolio-content"
                data-aos="fade-up"
                data-aos-delay="30"
              >
                <div className="row">
                  <div className="col-lg-8">
                    <h3 className="title">EcoTrackify</h3>
                    <p>
                      EcoTrackify is a project for exploring how everyday
                      choices contribute to a carbon footprint. It brings
                      activities such as travel and electricity use into one
                      view.
                    </p>
                    <p>
                      A clear breakdown makes it easier to compare categories
                      and decide where to start. Explore the source on GitHub
                      for the implementation.
                    </p>
                    <div className="row">
                      <div className="col-md-6 col-sm-12">
                        <div className="block-check-item d-flex mb-35">
                          <div className="icon">
                            <i className="fas fa-check"></i>
                          </div>
                          <div className="text">
                            <h5>Transportation</h5>
                            <p>
                              Consider journeys by distance and mode of travel.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-6 col-sm-12">
                        <div className="block-check-item d-flex mb-35">
                          <div className="icon">
                            <i className="fas fa-check"></i>
                          </div>
                          <div className="text">
                            <h5>Electricity</h5>
                            <p>Relate energy consumption to everyday habits.</p>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-6 col-sm-12">
                        <div className="block-check-item d-flex mb-35">
                          <div className="icon">
                            <i className="fas fa-check"></i>
                          </div>
                          <div className="text">
                            <h5>Visual reports</h5>
                            <p>
                              Compare the contribution of different activities.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-6 col-sm-12">
                        <div className="block-check-item d-flex mb-35">
                          <div className="icon">
                            <i className="fas fa-check"></i>
                          </div>
                          <div className="text">
                            <h5>Personal tracking</h5>
                            <p>
                              Review entries and look for patterns over time.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4">
                    <div className="project-info-box">
                      <h4 className="title">Project details</h4>
                      <ul>
                        <li>
                          <h6>Project</h6>
                          <p>EcoTrackify</p>
                        </li>
                        <li>
                          <h6>Category</h6>
                          <a href={url("/portfolio/")}>Carbon tracking</a>
                        </li>
                        <li>
                          <h6>Source</h6>
                          <p>
                            <a href="https://github.com/Hanzllasoomro/EcoTrackify">
                              GitHub ↗
                            </a>
                          </p>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="portfolio-area pt-65 pb-120">
          <div className="container">
            <div className="row">
              <div className="col-lg-8">
                <div className="section-title mb-45">
                  <h2>More projects</h2>
                </div>
              </div>
            </div>
            <div className="portfolio-slider-one">
              <div
                className="portfolio-style-one"
                data-aos="fade-up"
                data-aos-delay="20"
              >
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
              <div
                className="portfolio-style-one"
                data-aos="fade-up"
                data-aos-delay="30"
              >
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
              <div
                className="portfolio-style-one"
                data-aos="fade-up"
                data-aos-delay="40"
              >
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
              <div
                className="portfolio-style-one"
                data-aos="fade-up"
                data-aos-delay="50"
              >
                <div className="portfolio-holder">
                  <img
                    src={url("/assets/images/portfolio/img-5.svg")}
                    alt="SemesterTools"
                    loading="lazy"
                  />
                  <div className="portfolio-hover">
                    <div className="hover-content">
                      <h3 className="title">
                        <a href="https://github.com/Hanzllasoomro/SemesterTools">
                          SemesterTools
                        </a>
                      </h3>
                      <p>Education</p>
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
