import { url, contact } from "@/components/site";
import { Header, MainFooter, CommonQuestions } from "@/components/sections";
export const metadata = { title: "Product design" };
export default function Page() {
  return (
    <>
      <Header variant="purple" />
      <main>
        <section className="hero-area hero-style-two">
          <div className="shape shape-one scene">
            <span data-depth="5"></span>
          </div>
          <div className="shape shape-two scene">
            <span data-depth="6"></span>
          </div>
          <div className="shape shape-three scene">
            <span data-depth="8"></span>
          </div>
          <svg className="curve-one" viewBox="0 0 968 900">
            <path d="M188.052 371.04C-93.1774 403.662 2.44024 38.7207 85.4027 -147.828H1005.02V929.28H297.731C378.35 729.607 469.281 338.417 188.052 371.04Z"></path>
          </svg>
          <div className="hero-img">
            <img
              src={url("/assets/images/hero/hero-img-2.svg")}
              alt="Saap analytics dashboard preview"
            />
          </div>
          <div className="container">
            <div className="row">
              <div className="col-xl-7 col-lg-9">
                <div className="hero-content">
                  <span
                    className="sub-title sub-title-bg"
                    data-aos="fade-up"
                    data-aos-delay="30"
                  >
                    Product design
                  </span>
                  <h1 data-aos="fade-up" data-aos-delay="70">
                    From rough sketch to first release
                  </h1>
                  <p data-aos="fade-up" data-aos-delay="90">
                    Explore a design in your browser, check the flow on your
                    phone and refine the details before launch.
                  </p>
                  <a
                    href={url("/about/")}
                    className="main-btn bordered-purple bordered-btn"
                    data-aos="fade-up"
                    data-aos-delay="100"
                  >
                    About the studio
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="features-area features-style-one purple-dark pt-120 pb-70">
          <div className="shape shape-one scene">
            <span data-depth="5"></span>
          </div>
          <div className="shape shape-two">
            <span></span>
          </div>
          <div className="shape shape-three scene">
            <span data-depth="8"></span>
          </div>
          <div className="shape shape-four scene">
            <span data-depth="5"></span>
          </div>
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-6">
                <div
                  className="section-title section-title-white text-center mb-55"
                  data-aos="fade-up"
                  data-aos-delay="40"
                >
                  <span className="sub-title sub-title-bg">
                    Design services
                  </span>
                  <h2>Make every screen easier to use</h2>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-4 col-md-6 col-sm-12">
                <div
                  className="block-style-three animated-hover-icon mb-40"
                  data-aos="fade-up"
                  data-aos-delay="50"
                >
                  <div className="icon">
                    <i className="flaticon-idea"></i>
                  </div>
                  <div className="text">
                    <h3 className="title">Map the user journey</h3>
                    <a href={url("/services/")} className="btn_link">
                      Explore
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-sm-12">
                <div
                  className="block-style-three animated-hover-icon mb-40"
                  data-aos="fade-up"
                  data-aos-delay="60"
                >
                  <div className="icon">
                    <i className="flaticon-sound-mixer"></i>
                  </div>
                  <div className="text">
                    <h3 className="title">Build a consistent interface</h3>
                    <a href={url("/services/")} className="btn_link">
                      Explore
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-sm-12">
                <div
                  className="block-style-three animated-hover-icon mb-40"
                  data-aos="fade-up"
                  data-aos-delay="70"
                >
                  <div className="icon">
                    <i className="flaticon-high-performance"></i>
                  </div>
                  <div className="text">
                    <h3 className="title">Test on real devices</h3>
                    <a href={url("/services/")} className="btn_link">
                      Explore
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="fancy-text-block fancy-text-block-three pt-120 pb-70">
          <div className="container">
            <div className="row">
              <div className="col-xl-5 col-lg-6">
                <div className="img-holder text-xl-center text-lg-left mb-50">
                  <img
                    src={url("/assets/images/block/img-5.svg")}
                    className="img-position img-one animate-float-x"
                    alt=""
                    loading="lazy"
                  />
                  <img
                    src={url("/assets/images/block/img-6.svg")}
                    className="img-position img-two animate-float-y"
                    alt=""
                    loading="lazy"
                  />
                  <img
                    src={url("/assets/images/block/img-7.svg")}
                    className="img-three animate-float-y"
                    alt=""
                    loading="lazy"
                  />
                  <img
                    src={url("/assets/images/block/img-8.svg")}
                    className="img-position img-four animate-float-x"
                    alt=""
                    loading="lazy"
                  />
                  <img
                    src={url("/assets/images/block/img-9.svg")}
                    className="img-position img-five animate-float-y"
                    alt=""
                    loading="lazy"
                  />
                  <img
                    src={url("/assets/images/block/img-10.svg")}
                    className="img-position img-six animate-float-x"
                    alt=""
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="col-xl-7 col-lg-6">
                <div className="text-wrapper mb-50">
                  <div
                    className="section-title mb-25"
                    data-aos="fade-up"
                    data-aos-delay="30"
                  >
                    <span className="sub-title sub-title-bg">
                      Interface design
                    </span>
                    <h2>Fewer steps for everyday tasks</h2>
                  </div>
                  <p>
                    Start with a frequent task and remove anything that gets in
                    the way.
                  </p>
                  <div
                    className="block-style-eight d-flex animated-hover-icon mb-25"
                    data-aos="fade-up"
                    data-aos-delay="40"
                  >
                    <div className="icon bg-two">
                      <i className="flaticon-graphic-design"></i>
                    </div>
                    <div className="text">
                      <h4>Clear labels</h4>
                      <p>Use the words people already know.</p>
                    </div>
                  </div>
                  <div
                    className="block-style-eight d-flex animated-hover-icon mb-25"
                    data-aos="fade-up"
                    data-aos-delay="50"
                  >
                    <div className="icon bg-one">
                      <i className="flaticon-easy-to-use"></i>
                    </div>
                    <div className="text">
                      <h4>Simple controls</h4>
                      <p>Keep common actions within reach.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="fancy-text-block fancy-text-block-four pb-70">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6">
                <div
                  className="text-wrapper mb-50"
                  data-aos="fade-up"
                  data-aos-delay="50"
                >
                  <div className="section-title mb-25">
                    <span className="sub-title sub-title-bg">
                      Data analysis
                    </span>
                    <h2>Make sense of the numbers</h2>
                  </div>
                  <p>
                    Combine a clear comparison with the detail behind each
                    result. See the services that can help turn a report into a
                    dashboard.
                  </p>
                  <a
                    href={url("/services/")}
                    className="main-btn btn-blue-dark"
                  >
                    View services
                  </a>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="img-holder mb-50">
                  <div className="shape shape-one scene">
                    <span data-depth="1">
                      <img
                        src={url("/assets/images/shape/object-2.png")}
                        alt=""
                        loading="lazy"
                      />
                    </span>
                  </div>
                  <img
                    src={url("/assets/images/block/img-11.svg")}
                    className="img-position img-one animate-float-x"
                    alt=""
                    loading="lazy"
                  />
                  <img
                    src={url("/assets/images/block/img-12.svg")}
                    className="img-position img-two animate-float-y"
                    alt=""
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="service-area gray-light pt-120 pb-80">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-6">
                <div
                  className="section-title text-center mb-55"
                  data-aos="fade-up"
                  data-aos-delay="50"
                >
                  <span className="sub-title sub-title-bg">Development</span>
                  <h2>From interface to integration</h2>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-xl-3 col-lg-6 col-md-6 col-sm-12">
                <div
                  className="block-style-four animated-hover-icon mb-40"
                  data-aos="fade-up"
                  data-aos-delay="70"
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
              <div className="col-xl-3 col-lg-6 col-md-6 col-sm-12">
                <div
                  className="block-style-four animated-hover-icon mb-40"
                  data-aos="fade-up"
                  data-aos-delay="80"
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
              <div className="col-xl-3 col-lg-6 col-md-6 col-sm-12">
                <div
                  className="block-style-four animated-hover-icon mb-40"
                  data-aos="fade-up"
                  data-aos-delay="90"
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
              <div className="col-xl-3 col-lg-6 col-md-6 col-sm-12">
                <div
                  className="block-style-four animated-hover-icon mb-40"
                  data-aos="fade-up"
                  data-aos-delay="100"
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
            </div>
          </div>
        </section>
        <CommonQuestions />
        <section className="testimonial-area testimonial-style-two pt-120 pb-70">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-6">
                <div className="section-title section-title-white text-center mb-55">
                  <span className="sub-title sub-title-bg">Studio notes</span>
                  <h2>How I approach a project</h2>
                </div>
              </div>
            </div>
            <div className="testimonial-slider-two">
              <div className="testimonial-item" data-aos="fade-up">
                <div className="testimonial-content">
                  <div className="author-thumb-title d-flex">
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
                  <p>
                    A useful dashboard answers one question first. I sketch the
                    decision a reader needs to make before choosing a chart.
                  </p>
                </div>
              </div>
              <div className="testimonial-item" data-aos="fade-up">
                <div className="testimonial-content">
                  <div className="author-thumb-title d-flex">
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
                  <p>
                    I test forms on a small phone first. A keyboard can hide the
                    very button a visitor needs to reach.
                  </p>
                </div>
              </div>
              <div className="testimonial-item" data-aos="fade-up">
                <div className="testimonial-content">
                  <div className="author-thumb-title d-flex">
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
                  <p>
                    A preview is the fastest way to find missing details. Try a
                    real task with real content before signing off.
                  </p>
                </div>
              </div>
              <div className="testimonial-item" data-aos="fade-up">
                <div className="testimonial-content">
                  <div className="author-thumb-title d-flex">
                    <div className="author-thumb">
                      <img
                        src={url("/hanzlla.jpg")}
                        alt="Hanzlla Soomro"
                        loading="lazy"
                      />
                    </div>
                    <div className="author-title">
                      <h5>Hanzlla Soomro</h5>
                      <p className="position">Delivery</p>
                    </div>
                  </div>
                  <p>
                    A project is easier to maintain when someone else can build
                    it by following the README.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="blog-area blog-two-column pb-80">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-6">
                <div className="section-title text-center mb-55">
                  <span className="sub-title sub-title-bg">Studio journal</span>
                  <h2>Recent articles</h2>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-md-6 col-sm-12">
                <div
                  className="blog-post-item mb-40"
                  data-aos="fade-up"
                  data-aos-delay="40"
                  id="article-1"
                >
                  <div className="img-holder">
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
                    <a href={url("/blog-details/")} className="btn_link">
                      Read article
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-md-6 col-sm-12">
                <div
                  className="blog-post-item mb-40"
                  data-aos="fade-up"
                  data-aos-delay="50"
                  id="article-2"
                >
                  <div className="img-holder">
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
                    <a href={url("/mobile-forms/")} className="btn_link">
                      Read article
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="cta-area cta-style-two black-dark">
          <div className="shape shape-one">
            <span></span>
          </div>
          <div className="shape shape-two">
            <span></span>
          </div>
          <svg
            className="shape shape-three"
            viewBox="0 0 894 143"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M375.455 760.013C334.267 696.324 308.253 649.707 257.672 604.403C206.367 559.755 130.494 515.764 75.5768 443.54C20.6594 371.317 -14.0254 269.546 5.48474 174.999C24.9949 81.1077 98.7 -6.21765 195.528 0.348145C291.634 6.25739 411.585 106.058 524.31 117.22C637.758 127.725 743.258 50.2484 820.575 54.1879C897.171 58.1274 944.862 144.796 990.386 228.182C1035.91 311.568 1079.99 391.671 1058.31 461.268C1036.63 530.209 949.198 587.988 874.77 626.07C799.62 663.495 738.199 681.879 682.559 738.345C627.642 795.468 579.95 891.329 527.201 898.551C474.451 905.774 417.366 824.358 375.455 760.013Z"></path>
          </svg>
          <div className="container">
            <div className="row">
              <div className="col-lg-6">
                <div
                  className="text-wrapper pt-90 pb-100"
                  data-aos="fade-up"
                  data-aos-delay="50"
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
                    src={url("/assets/images/cta/cta-img-2.svg")}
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
