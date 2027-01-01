import { url, contact } from "@/components/site";
import {
  Header,
  DefaultFooter,
  Breadcrumbs,
  StudioNotes,
} from "@/components/sections";
export const metadata = { title: "Services" };
export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs title="Services" label="Services" />
        <section className="service-area pt-120 pb-80">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-6">
                <div
                  className="section-title text-center mb-55"
                  data-aos="fade-up"
                  data-aos-delay="20"
                >
                  <span className="sub-title sub-title-bg">Services</span>
                  <h2>Software for your workflow</h2>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-4 col-md-6 col-sm-12" id="web">
                <div
                  className="block-style-four white-bg-shadow mb-40 animated-hover-icon"
                  data-aos="fade-up"
                  data-aos-delay="30"
                >
                  <div className="icon cl-1">
                    <i className="flaticon-analytics"></i>
                  </div>
                  <div className="text">
                    <h3 className="title">
                      <a href={url("/service-details/")}>Web development</a>
                    </h3>
                    <p>
                      Build a fast, accessible website with a layout that adapts
                      to your content.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-sm-12" id="mobile">
                <div
                  className="block-style-four white-bg-shadow mb-40 animated-hover-icon"
                  data-aos="fade-up"
                  data-aos-delay="35"
                >
                  <div className="icon cl-2">
                    <i className="flaticon-email"></i>
                  </div>
                  <div className="text">
                    <h3 className="title">
                      <a href={url("/service-details/")}>Mobile apps</a>
                    </h3>
                    <p>
                      Turn a frequent task into a simple flow for Android or
                      Flutter.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-sm-12" id="design">
                <div
                  className="block-style-four white-bg-shadow mb-40 animated-hover-icon"
                  data-aos="fade-up"
                  data-aos-delay="40"
                >
                  <div className="icon cl-3">
                    <i className="flaticon-digital-marketing"></i>
                  </div>
                  <div className="text">
                    <h3 className="title">
                      <a href={url("/service-details/")}>Interface design</a>
                    </h3>
                    <p>
                      Test navigation and screen layouts with a working
                      prototype.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-sm-12" id="data">
                <div
                  className="block-style-four white-bg-shadow mb-40 animated-hover-icon"
                  data-aos="fade-up"
                  data-aos-delay="45"
                >
                  <div className="icon cl-4">
                    <i className="flaticon-content"></i>
                  </div>
                  <div className="text">
                    <h3 className="title">
                      <a href={url("/service-details/")}>Data dashboards</a>
                    </h3>
                    <p>
                      Bring reports together so your team can spot changes at a
                      glance.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-sm-12" id="backend">
                <div
                  className="block-style-four white-bg-shadow mb-40 animated-hover-icon"
                  data-aos="fade-up"
                  data-aos-delay="50"
                >
                  <div className="icon cl-5">
                    <i className="flaticon-content"></i>
                  </div>
                  <div className="text">
                    <h3 className="title">
                      <a href={url("/service-details/")}>Backend services</a>
                    </h3>
                    <p>
                      Connect your interface to databases and external services
                      through APIs.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-sm-12" id="automation">
                <div
                  className="block-style-four white-bg-shadow mb-40 animated-hover-icon"
                  data-aos="fade-up"
                  data-aos-delay="55"
                >
                  <div className="icon cl-6">
                    <i className="flaticon-content"></i>
                  </div>
                  <div className="text">
                    <h3 className="title">
                      <a href={url("/service-details/")}>Automation</a>
                    </h3>
                    <p>
                      Replace repetitive spreadsheet work with scripts you can
                      run again.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="fancy-text-block fancy-text-block-seven pt-120 pb-70 gray-light">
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
                    <span className="sub-title sub-title-bg">Delivery</span>
                    <h2>Plan for the next release</h2>
                  </div>
                  <div
                    className="block-style-eight d-flex mb-25 animated-hover-icon"
                    data-aos="fade-up"
                    data-aos-delay="30"
                  >
                    <div className="icon bg-one">
                      <i className="flaticon-customer-service"></i>
                    </div>
                    <div className="text">
                      <h5 className="title">Handover</h5>
                      <p>Get the source files and clear setup instructions.</p>
                    </div>
                  </div>
                  <div
                    className="block-style-eight d-flex mb-25 animated-hover-icon"
                    data-aos="fade-up"
                    data-aos-delay="40"
                  >
                    <div className="icon bg-two">
                      <i className="flaticon-technology-products"></i>
                    </div>
                    <div className="text">
                      <h5 className="title">Ongoing support</h5>
                      <p>
                        Discuss updates and maintenance as the project evolves.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <StudioNotes />
      </main>
      <DefaultFooter />
    </>
  );
}
