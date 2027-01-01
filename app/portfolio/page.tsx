import { url, contact } from "@/components/site";
import { Header, DefaultFooter, Breadcrumbs } from "@/components/sections";
export const metadata = { title: "Portfolio" };
export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs title="Portfolio" label="Portfolio" />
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
            <div className="row">
              <div className="col-lg-4 col-md-6 col-sm-12">
                <div
                  className="portfolio-style-one"
                  data-aos="fade-up"
                  data-aos-delay="20"
                >
                  <div className="portfolio-holder mb-30">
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
              </div>
              <div className="col-lg-4 col-md-6 col-sm-12">
                <div
                  className="portfolio-style-one mb-30"
                  data-aos="fade-up"
                  data-aos-delay="30"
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
              </div>
              <div className="col-lg-4 col-md-6 col-sm-12">
                <div
                  className="portfolio-style-one mb-30"
                  data-aos="fade-up"
                  data-aos-delay="40"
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
              </div>
              <div className="col-lg-4 col-md-6 col-sm-12">
                <div
                  className="portfolio-style-one mb-30"
                  data-aos="fade-up"
                  data-aos-delay="50"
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
              </div>
              <div className="col-lg-4 col-md-6 col-sm-12">
                <div
                  className="portfolio-style-one mb-30"
                  data-aos="fade-up"
                  data-aos-delay="60"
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
              <div className="col-lg-4 col-md-6 col-sm-12">
                <div
                  className="portfolio-style-one mb-30"
                  data-aos="fade-up"
                  data-aos-delay="70"
                >
                  <div className="portfolio-holder">
                    <img
                      src={url("/assets/images/portfolio/img-6.svg")}
                      alt="Brick Breaker"
                      loading="lazy"
                    />
                    <div className="portfolio-hover">
                      <div className="hover-content">
                        <h3 className="title">
                          <a href="https://github.com/Hanzllasoomro/Brick-Breaker">
                            Brick Breaker
                          </a>
                        </h3>
                        <p>Java game</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-12">
                <div
                  className="button-box text-center mt-40"
                  data-aos="fade-up"
                  data-aos-delay="75"
                >
                  <a
                    href="https://github.com/Hanzllasoomro?tab=repositories"
                    className="main-btn btn-gradient-yellow"
                  >
                    View GitHub
                  </a>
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
