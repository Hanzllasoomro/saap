import { url, contact } from "@/components/site";
import {
  Header,
  MainFooter,
  Studio,
  WebsitePricing,
} from "@/components/sections";
export const metadata = { title: "Software development" };
export default function Page() {
  return (
    <>
      <Header variant="main" />
      <main>
        <section
          className="hero-area hero-style-one bg_cover"
          style={{
            backgroundImage:
              "url(" + url("/assets/images/hero/hero-bg-1.png") + ")",
          }}
        >
          <div className="hero-shape shape-one scene">
            <span data-depth="1"></span>
          </div>
          <div className="hero-shape shape-two scene">
            <span data-depth="2"></span>
          </div>
          <div className="hero-shape shape-three scene">
            <span data-depth=".5"></span>
          </div>
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-8">
                <div className="hero-content text-center">
                  <h1 data-aos="fade-up">Custom software for growing teams</h1>
                  <p>Websites, apps and dashboards by Hanzlla Soomro.</p>
                  <a
                    href={url("/portfolio/")}
                    className="main-btn btn-white"
                    data-aos="fade-up"
                  >
                    Explore projects <i className="far fa-arrow-right"></i>
                  </a>
                </div>
              </div>
            </div>
            <div className="hero-img animate-float-y">
              <img
                src={url("/assets/images/hero/hero-img-1.svg")}
                alt="Saap analytics dashboard preview"
              />
            </div>
          </div>
        </section>
        <section className="features-area pb-30">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-6">
                <div
                  className="section-title text-center mb-55"
                  data-aos="fade-up"
                >
                  <span className="sub-title sub-title-bg">What I do</span>
                  <h2>From a sketch to a working product</h2>
                </div>
              </div>
            </div>
            <div className="row justify-content-center">
              <div className="col-lg-4 col-md-6 col-sm-12">
                <div
                  className="block-style-one block-icon-animate animated-hover-icon mb-40"
                  data-aos="fade-up"
                  data-aos-delay="30"
                >
                  <div className="icon">
                    <i className="flaticon-shuttle"></i>
                  </div>
                  <div className="text">
                    <h3 className="title">Fast development</h3>
                    <p>
                      See the main flow early with a working Next.js prototype.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-sm-12">
                <div
                  className="block-style-one block-icon-animate animated-hover-icon mb-40"
                  data-aos="fade-up"
                  data-aos-delay="60"
                >
                  <div className="icon">
                    <i className="flaticon-line-graph"></i>
                  </div>
                  <div className="text">
                    <h3 className="title">Website optimization</h3>
                    <p>
                      Reduce page weight and keep the most important content
                      quick to load.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-sm-12">
                <div
                  className="block-style-one block-icon-animate animated-hover-icon mb-40"
                  data-aos="fade-up"
                  data-aos-delay="90"
                >
                  <div className="icon">
                    <i className="flaticon-responsive"></i>
                  </div>
                  <div className="text">
                    <h3 className="title">Responsive design</h3>
                    <p>
                      Give every screen a layout that works with touch, mouse
                      and keyboard.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="fancy-text-block fancy-text-block-one pb-45">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-5">
                <div className="text-wrapper mb-25" data-aos="fade-up">
                  <div className="section-title mb-20">
                    <span className="sub-title sub-title-bg">
                      Data analysis
                    </span>
                    <h2>See what changed and why</h2>
                  </div>
                  <p>
                    Track activity over time, compare channels and find the
                    numbers behind each trend.
                  </p>
                  <a
                    href={url("/services/")}
                    className="main-btn bordered-btn bordered-blue"
                  >
                    View services
                  </a>
                </div>
              </div>
              <div className="col-lg-7">
                <div className="img-holder mb-25">
                  <div className="shape shape-one scene">
                    <span data-depth="3">
                      <img
                        src={url("/assets/images/shape/object-1.png")}
                        alt=""
                        loading="lazy"
                      />
                    </span>
                  </div>
                  <img
                    src={url("/assets/images/block/img-1.svg")}
                    className="img-one animate-float-y"
                    alt=""
                    loading="lazy"
                  />
                  <img
                    src={url("/assets/images/block/img-2.svg")}
                    className="img-two animate-float-x"
                    alt=""
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="fancy-text-block fancy-text-block-two pb-55">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-7">
                <div className="img-holder mb-50">
                  <div className="shape shape-one scene">
                    <span data-depth="4">
                      <img
                        src={url("/assets/images/shape/object-1.png")}
                        alt=""
                        loading="lazy"
                      />
                    </span>
                  </div>
                  <img
                    src={url("/assets/images/block/img-3.svg")}
                    className="img-one animate-float-y"
                    alt=""
                    loading="lazy"
                  />
                  <img
                    src={url("/assets/images/block/img-4.svg")}
                    className="img-two animate-float-X"
                    alt=""
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="col-lg-5">
                <div className="text-wrapper mb-50" data-aos="fade-up">
                  <div className="section-title mb-20">
                    <span className="sub-title sub-title-bg">
                      Web development
                    </span>
                    <h2>A website you can update</h2>
                  </div>
                  <p>
                    Reusable components keep the navigation, page layouts and
                    contact details consistent as your site grows.
                  </p>
                  <ul className="check-list-one mb-40">
                    <li className="bg-one">Responsive layouts</li>
                    <li className="bg-two">Simple content updates</li>
                  </ul>
                  <a
                    href={url("/about/")}
                    className="main-btn bordered-btn bordered-blue"
                  >
                    About the studio
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="counter-area counter-style-one blue-dark pt-100 pb-55">
          <div className="shape shape-one scene">
            <span data-depth="4"></span>
          </div>
          <div className="shape shape-two scene">
            <span data-depth="3"></span>
          </div>
          <div className="shape shape-three scene">
            <span data-depth=".5"></span>
          </div>
          <div className="container">
            <div className="row">
              <div className="col-lg-3 col-md-6 col-sm-12">
                <div
                  className="counter-item mb-40 animated-hover-icon text-center"
                  data-aos="fade-up"
                  data-aos-delay="30"
                >
                  <div className="icon">
                    <i className="flaticon-project-management"></i>
                  </div>
                  <div className="text">
                    <h2 className="number">
                      <span className="count">6</span>
                    </h2>
                    <p>Featured projects</p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 col-sm-12">
                <div
                  className="counter-item mb-40 animated-hover-icon text-center"
                  data-aos="fade-up"
                  data-aos-delay="40"
                >
                  <div className="icon">
                    <i className="flaticon-rating"></i>
                  </div>
                  <div className="text">
                    <h2 className="number">
                      <span className="count">6</span>
                    </h2>
                    <p>Services</p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 col-sm-12">
                <div
                  className="counter-item mb-40 text-center animated-hover-icon"
                  data-aos="fade-up"
                  data-aos-delay="50"
                >
                  <div className="icon">
                    <i className="flaticon-medal"></i>
                  </div>
                  <div className="text">
                    <h2 className="number">
                      <span className="count">3</span>
                    </h2>
                    <p>Studio articles</p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 col-sm-12">
                <div
                  className="counter-item mb-40 text-center animated-hover-icon"
                  data-aos="fade-up"
                  data-aos-delay="60"
                >
                  <div className="icon">
                    <i className="flaticon-crown"></i>
                  </div>
                  <div className="text">
                    <h2 className="number">
                      <span className="count">8</span>
                    </h2>
                    <p>FAQ answers</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="services-area pt-130 pb-100">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-6">
                <div
                  className="section-title text-center mb-55"
                  data-aos="fade-up"
                >
                  <span className="sub-title sub-title-bg">Services</span>
                  <h2>What can I build for you?</h2>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-md-6 col-sm-12">
                <div
                  className="block-style-two block-icon-animate animated-hover-icon d-flex mb-30"
                  data-aos="fade-up"
                  data-aos-delay="30"
                >
                  <div className="icon bg-one">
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
              <div className="col-md-6 col-sm-12">
                <div
                  className="block-style-two block-icon-animate animated-hover-icon d-flex mb-30"
                  data-aos="fade-up"
                  data-aos-delay="40"
                >
                  <div className="icon bg-two">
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
              <div className="col-md-6 col-sm-12">
                <div
                  className="block-style-two block-icon-animate animated-hover-icon d-flex mb-30"
                  data-aos="fade-up"
                  data-aos-delay="50"
                >
                  <div className="icon bg-three">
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
              <div className="col-md-6 col-sm-12">
                <div
                  className="block-style-two block-icon-animate animated-hover-icon d-flex mb-30"
                  data-aos="fade-up"
                  data-aos-delay="60"
                >
                  <div className="icon bg-four">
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
            </div>
          </div>
        </section>
        <Studio />
        <section className="testimonial-area testimonial-style-one gray-light pt-120 pb-70">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-4">
                <div
                  className="text-wrapper mb-50"
                  data-sal="slide-up"
                  data-sal-delay="400"
                >
                  <div className="section-title mb-30">
                    <span className="sub-title sub-title-bg">Studio notes</span>
                    <h2>How I approach a project</h2>
                  </div>
                  <p>From the development desk</p>
                  <div className="testimonial-arrows d-flex"></div>
                </div>
              </div>
              <div className="col-lg-8">
                <div className="testimonial-slider-one mb-50">
                  <div className="testimonial-item" data-aos="fade-up">
                    <div className="testimonial-content">
                      <p>
                        A useful dashboard answers one question first. I sketch
                        the decision a reader needs to make before choosing a
                        chart.
                      </p>
                      <div className="author-thumb-title">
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
                  <div className="testimonial-item" data-aos="fade-up">
                    <div className="testimonial-content">
                      <p>
                        I test forms on a small phone first. A keyboard can hide
                        the very button a visitor needs to reach.
                      </p>
                      <div className="author-thumb-title">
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
                  <div className="testimonial-item" data-aos="fade-up">
                    <div className="testimonial-content">
                      <p>
                        A preview is the fastest way to find missing details.
                        Try a real task with real content before signing off.
                      </p>
                      <div className="author-thumb-title">
                        <div className="author-thumb">
                          <img
                            src={url("/hanzlla.jpg")}
                            alt="Hanzlla Soomro"
                            loading="lazy"
                          />
                        </div>
                        <div className="author-title">
                          <h5>Hanzlla Soomro</h5>
                          <p className="position">Testing</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <WebsitePricing />
        <section className="blog-area blog-three-column pb-80">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-6">
                <div
                  className="section-title text-center mb-55"
                  data-aos="fade-up"
                  data-aos-delay="30"
                >
                  <span className="sub-title sub-title-bg">Studio journal</span>
                  <h2>Latest articles</h2>
                </div>
              </div>
            </div>
            <div className="row justify-content-center">
              <div className="col-xl-4 col-lg-6 col-md-6 col-sm-12">
                <div
                  className="blog-post-item mb-40"
                  data-aos="fade-up"
                  data-aos-delay="40"
                  id="article-1"
                >
                  <div className="post-thumbnail">
                    <img
                      src={url("/assets/images/blog/img-1.svg")}
                      alt=""
                      loading="lazy"
                    />
                  </div>
                  <div className="entry-content">
                    <div className="post-meta">
                      <ul>
                        <li>
                          <span className="date">
                            <i className="far fa-calendar-alt"></i>
                            <a href={url("/blog-details/")}>18 Dec 2026</a>
                          </span>
                        </li>
                      </ul>
                    </div>
                    <h3 className="title">
                      <a href={url("/blog-details/")}>
                        Design a dashboard around one decision
                      </a>
                    </h3>
                    <p>
                      Start with the question someone will ask when they open
                      the report.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-xl-4 col-lg-6 col-md-6 col-sm-12">
                <div
                  className="blog-post-item mb-40"
                  data-aos="fade-up"
                  data-aos-delay="50"
                  id="article-2"
                >
                  <div className="post-thumbnail">
                    <img
                      src={url("/assets/images/blog/img-2.svg")}
                      alt=""
                      loading="lazy"
                    />
                  </div>
                  <div className="entry-content">
                    <div className="post-meta">
                      <ul>
                        <li>
                          <span className="date">
                            <i className="far fa-calendar-alt"></i>
                            <a href={url("/mobile-forms/")}>11 Dec 2026</a>
                          </span>
                        </li>
                      </ul>
                    </div>
                    <h3 className="title">
                      <a href={url("/mobile-forms/")}>
                        Make a contact form work on mobile
                      </a>
                    </h3>
                    <p>
                      Try sending a message with one hand and the on-screen
                      keyboard open.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-xl-4 col-lg-6 col-md-6 col-sm-12">
                <div
                  className="blog-post-item mb-40"
                  data-aos="fade-up"
                  data-aos-delay="60"
                  id="article-3"
                >
                  <div className="post-thumbnail">
                    <img
                      src={url("/assets/images/blog/img-3.svg")}
                      alt=""
                      loading="lazy"
                    />
                  </div>
                  <div className="entry-content">
                    <div className="post-meta">
                      <ul>
                        <li>
                          <span className="date">
                            <i className="far fa-calendar-alt"></i>
                            <a href={url("/launch-checklist/")}>04 Dec 2026</a>
                          </span>
                        </li>
                      </ul>
                    </div>
                    <h3 className="title">
                      <a href={url("/launch-checklist/")}>
                        A practical checklist for launch
                      </a>
                    </h3>
                    <p>
                      Check the links, images and page titles from the address
                      visitors will use.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="cta-area cta-style-one blue-dark">
          <div className="shape shape-one scene">
            <span data-depth="5"></span>
          </div>
          <div className="shape shape-two scene">
            <span data-depth=".5"></span>
          </div>
          <div className="shape shape-three scene">
            <span data-depth="3"></span>
          </div>
          <div className="shape shape-four scene">
            <span data-depth="4"></span>
          </div>
          <div className="container">
            <div className="row">
              <div className="col-lg-6">
                <div
                  className="text-wrapper pt-90 pb-100"
                  data-aos="fade-up"
                  data-aos-delay="30"
                >
                  <div className="section-title section-title-white">
                    <h2>Get studio news by email</h2>
                  </div>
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
                        className="main-btn btn-blue-dark"
                        aria-label="Request updates via email"
                      >
                        Request updates
                      </button>
                    </div>
                    <small className="draft-hint" role="status">
                      Opens your email app to send.
                    </small>
                  </form>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="cta-img">
                  <img
                    src={url("/assets/images/cta/cta-img-1.svg")}
                    alt=""
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <MainFooter />
    </>
  );
}
