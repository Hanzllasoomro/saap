import { url, contact } from "@/components/site";
import { Header, DefaultFooter, Breadcrumbs } from "@/components/sections";
export const metadata = { title: "Development process" };
export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs title="Development process" label="Development process" />
        <section className="service-details-section pt-120 pb-70">
          <div className="container">
            <div className="row">
              <div className="col-lg-8">
                <div
                  className="service-details-wrapper mb-50"
                  data-aos="fade-up"
                  data-aos-delay="20"
                >
                  <div className="service-info">
                    <h3 className="title">
                      From a brief to a working application
                    </h3>
                    <p>
                      Tell me what people need to accomplish, where their
                      information comes from and what slows them down today. We
                      can map the essential screens and agree on a small first
                      release.
                    </p>
                    <div className="block-img">
                      <img
                        src={url("/assets/images/service/single-service-1.svg")}
                        alt=""
                        loading="lazy"
                      />
                    </div>
                    <h3>What the development process includes</h3>
                    <p>
                      Review an interactive prototype, connect the data and
                      check the main tasks on different devices. Before launch,
                      we test links and forms and document the steps for future
                      updates.
                    </p>
                    <div className="row">
                      <div className="col-md-6 col-sm-12">
                        <div className="block-icon-left white-bg-shadow animated-hover-icon mb-30">
                          <div className="icon">
                            <i className="flaticon-process"></i>
                          </div>
                          <div className="text">
                            <h5>Web development</h5>
                            <p>
                              Build a fast, accessible website with a layout
                              that adapts to your content.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-6 col-sm-12">
                        <div className="block-icon-left white-bg-shadow mb-30 animated-hover-icon">
                          <div className="icon">
                            <i className="flaticon-email"></i>
                          </div>
                          <div className="text">
                            <h5>Mobile apps</h5>
                            <p>
                              Turn a frequent task into a simple flow for
                              Android or Flutter.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-6 col-sm-12">
                        <div className="block-icon-left white-bg-shadow mb-30 animated-hover-icon">
                          <div className="icon">
                            <i className="flaticon-email-marketing"></i>
                          </div>
                          <div className="text">
                            <h5>Interface design</h5>
                            <p>
                              Test navigation and screen layouts with a working
                              prototype.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-6 col-sm-12">
                        <div className="block-icon-left white-bg-shadow mb-30 animated-hover-icon">
                          <div className="icon">
                            <i className="flaticon-email-marketing"></i>
                          </div>
                          <div className="text">
                            <h5>Data dashboards</h5>
                            <p>
                              Bring reports together so your team can spot
                              changes at a glance.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="faq-accordian faq-accordian-one">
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
                              <i className="fas fa-question bg-two"></i>How do I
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
                                Send a short brief, your preferred launch date
                                and any links or sketches through the contact
                                page.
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
                              <i className="fas fa-question bg-two"></i>Can you
                              use my existing design?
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
                                interactions that matter. I can adapt the layout
                                for phones and tablets.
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
                              <i className="fas fa-question bg-two"></i>What
                              affects the quote?
                            </a>
                          </div>
                          <div
                            id="collapseThree"
                            className="collapse"
                            data-parent="#accordionOne"
                          >
                            <div className="card-body">
                              <p>
                                The number of screens, data sources,
                                integrations and review rounds all affect the
                                estimate. We agree on the scope first.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-4">
                <div className="sidebar-widget-area mb-20">
                  <div
                    className="widget category-widget mb-30"
                    data-aos="fade-up"
                    data-aos-delay="20"
                  >
                    <h4 className="widget-title">More services</h4>
                    <ul className="category-nav">
                      <li>
                        <a href={url("/services/#web")}>Web development</a>
                      </li>
                      <li>
                        <a href={url("/services/#mobile")}>Mobile apps</a>
                      </li>
                      <li>
                        <a href={url("/services/#design")}>Interface design</a>
                      </li>
                      <li>
                        <a href={url("/services/#data")}>Data dashboards</a>
                      </li>
                      <li>
                        <a href={url("/services/#backend")}>Backend services</a>
                      </li>
                    </ul>
                  </div>
                  <div
                    className="widget contact-widget mb-30"
                    data-aos="fade-up"
                    data-aos-delay="30"
                  >
                    <h4 className="widget-title">Get in touch</h4>
                    <div className="contact-form">
                      <form data-kind="message">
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
                        <div className="form_group">
                          <input
                            type="email"
                            className="form_control"
                            placeholder="Enter Email"
                            name="email"
                            required
                            aria-label="Enter Email"
                          />
                        </div>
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
                        <div className="form_group">
                          <button className="main-btn btn-gradient-yellow">
                            Open email draft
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
          </div>
        </section>
      </main>
      <DefaultFooter />
    </>
  );
}
