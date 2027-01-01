import { url, contact } from "@/components/site";
import {
  Header,
  DefaultFooter,
  Breadcrumbs,
  Studio,
  CommonQuestions,
} from "@/components/sections";
export const metadata = { title: "About Saap" };
export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs title="About Saap" label="About Saap" />
        <section className="fancy-text-block fancy-text-block-seven pt-120 pb-70">
          <div className="container">
            <div className="row">
              <div className="col-lg-6">
                <div className="img-holder mb-50">
                  <img
                    src={url("/assets/images/about/img-2.svg")}
                    className="img-position img-one animate-float-y"
                    alt=""
                    loading="lazy"
                  />
                  <img
                    src={url("/assets/images/about/img-3.svg")}
                    className="img-position img-two animate-float-x"
                    alt=""
                    loading="lazy"
                  />
                  <div className="shape shape-one scene">
                    <span data-depth="4">
                      <img
                        src={url("/assets/images/shape/object-3.png")}
                        className="shape-icon shape-one"
                        alt=""
                        loading="lazy"
                      />
                    </span>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="text-wrapper mb-50">
                  <div
                    className="section-title mb-35"
                    data-aos="fade-up"
                    data-aos-delay="20"
                  >
                    <span className="sub-title sub-title-bg animated-hover-icon">
                      About Saap
                    </span>
                    <h2>Software by Hanzlla Soomro</h2>
                  </div>
                  <div
                    className="block-style-seven d-flex mb-25 animated-hover-icon"
                    data-aos="fade-up"
                    data-aos-delay="30"
                  >
                    <div className="icon bg-one">
                      <i className="flaticon-target"></i>
                    </div>
                    <div className="text">
                      <h5 className="title">Mission</h5>
                      <p>
                        Make the tools people use every day simpler to navigate.
                      </p>
                    </div>
                  </div>
                  <div
                    className="block-style-seven d-flex mb-25 animated-hover-icon"
                    data-aos="fade-up"
                    data-aos-delay="40"
                  >
                    <div className="icon bg-two">
                      <i className="flaticon-vision"></i>
                    </div>
                    <div className="text">
                      <h5 className="title">Approach</h5>
                      <p>
                        Test ideas with working software and refine them with
                        feedback.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="features-area pb-70">
          <div className="container">
            <div className="row">
              <div className="col-lg-4 col-md-6 col-sm-12">
                <div
                  className="block-style-five d-flex mb-40 animated-hover-icon"
                  data-aos="fade-up"
                  data-aos-delay="20"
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
                  className="block-style-five d-flex mb-40 animated-hover-icon"
                  data-aos="fade-up"
                  data-aos-delay="30"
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
                  className="block-style-five d-flex mb-40 animated-hover-icon"
                  data-aos="fade-up"
                  data-aos-delay="40"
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
        <section className="fancy-text-block blue-dark-gradient fancy-text-block-eight pt-90 pb-50">
          <div className="shape shape-one scene">
            <span data-depth=".1">
              <img
                src={url("/assets/images/shape/map.png")}
                alt=""
                loading="lazy"
              />
            </span>
          </div>
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6">
                <div
                  className="text-wrapper text-wrapper-white mb-40"
                  data-aos="fade-right"
                  data-aos-delay="20"
                >
                  <div className="section-title section-title-white mb-25">
                    <h2>Have a project in mind?</h2>
                  </div>
                  <p>
                    Share the task you want to make easier and the people who
                    need it.
                  </p>
                  <a
                    href={url("/contact/")}
                    className="main-btn btn-gradient-yellow"
                  >
                    Get in touch
                  </a>
                </div>
              </div>
              <div className="col-lg-6">
                <div
                  className="img-holder text-lg-right mb-40"
                  data-aos="fade-left"
                  data-aos-delay="20"
                >
                  <img
                    src={url("/assets/images/block/img-15.svg")}
                    alt=""
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        <Studio />
        <CommonQuestions />
      </main>
      <DefaultFooter />
    </>
  );
}
