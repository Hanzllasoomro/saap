import { url, contact } from "@/components/site";
import { Header, DefaultFooter, Breadcrumbs } from "@/components/sections";
export const metadata = { title: "FAQ" };
export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs title="FAQ" label="FAQ" />
        <section className="faq-area pt-120 pb-110">
          <div className="container">
            <div className="faq-accordian">
              <div className="row">
                <div className="col-lg-6">
                  <div
                    id="accordionOne"
                    data-aos="fade-right"
                    data-aos-delay="20"
                  >
                    <div className="card mb-10">
                      <div className="card-header">
                        <a
                          href="#collapseOne"
                          data-toggle="collapse"
                          data-target="#collapseOne"
                          aria-expanded="false"
                          className="collapsed"
                        >
                          <i className="fas fa-question bg-two"></i>How do I
                          start a project?
                        </a>
                      </div>
                      <div
                        id="collapseOne"
                        className="collapse"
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
                          className=""
                          data-toggle="collapse"
                          data-target="#collapseTwo"
                          aria-expanded="true"
                        >
                          <i className="fas fa-question bg-two"></i>Can you use
                          my existing design?
                        </a>
                      </div>
                      <div
                        id="collapseTwo"
                        className="collapse show"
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
                          <i className="fas fa-question bg-two"></i>What affects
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
                    <div className="card mb-10">
                      <div className="card-header">
                        <a
                          href="#collapseFour"
                          className="collapsed"
                          data-toggle="collapse"
                          data-target="#collapseFour"
                          aria-expanded="false"
                        >
                          <i className="fas fa-question bg-two"></i>Can I
                          preview the work?
                        </a>
                      </div>
                      <div
                        id="collapseFour"
                        className="collapse"
                        data-parent="#accordionOne"
                      >
                        <div className="card-body">
                          <p>
                            Yes. A preview lets you check the main flow on your
                            own devices before launch.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div
                    id="accordionTwo"
                    data-aos="fade-left"
                    data-aos-delay="20"
                  >
                    <div className="card mb-10">
                      <div className="card-header">
                        <a
                          href="#collapseFive"
                          data-toggle="collapse"
                          data-target="#collapseFive"
                          aria-expanded="false"
                          className="collapsed"
                        >
                          <i className="fas fa-question bg-two"></i>Do you build
                          mobile apps?
                        </a>
                      </div>
                      <div
                        id="collapseFive"
                        className="collapse"
                        data-parent="#accordionTwo"
                      >
                        <div className="card-body">
                          <p>
                            I work with Android and Flutter. We can start by
                            mapping the screens your first release needs.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="card mb-10">
                      <div className="card-header">
                        <a
                          href="#collapseSix"
                          data-toggle="collapse"
                          data-target="#collapseSix"
                          aria-expanded="true"
                          className=""
                        >
                          <i className="fas fa-question bg-two"></i>Can you
                          update an existing site?
                        </a>
                      </div>
                      <div
                        id="collapseSix"
                        className="collapse show"
                        data-parent="#accordionTwo"
                      >
                        <div className="card-body">
                          <p>
                            Send the site address and a list of issues. I can
                            review the layout, performance and forms.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="card mb-10">
                      <div className="card-header">
                        <a
                          href="#collapseSeven"
                          data-toggle="collapse"
                          data-target="#collapseSeven"
                          aria-expanded="false"
                          className="collapsed"
                        >
                          <i className="fas fa-question bg-two"></i>What happens
                          at handover?
                        </a>
                      </div>
                      <div
                        id="collapseSeven"
                        className="collapse"
                        data-parent="#accordionTwo"
                      >
                        <div className="card-body">
                          <p>
                            You receive the project files, setup steps and a
                            walkthrough of how to publish updates.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="card mb-10">
                      <div className="card-header">
                        <a
                          href="#collapseEight"
                          data-toggle="collapse"
                          data-target="#collapseEight"
                          aria-expanded="false"
                          className="collapsed"
                        >
                          <i className="fas fa-question bg-two"></i>Can we work
                          remotely?
                        </a>
                      </div>
                      <div
                        id="collapseEight"
                        className="collapse"
                        data-parent="#accordionTwo"
                      >
                        <div className="card-body">
                          <p>
                            Yes. Email, calls and shared previews let us review
                            changes across time zones.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="contact-area contact-style-two pb-120">
          <div className="container">
            <div
              className="contact-wrapper contact-wrapper-one"
              data-aos="fade-up"
              data-aos-delay="20"
            >
              <div className="row">
                <div className="col-lg-10">
                  <div className="section-title mb-30">
                    <h2>Ask another question</h2>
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
