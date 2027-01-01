import { url, contact } from "@/components/site";
import { Header, DefaultFooter, Breadcrumbs } from "@/components/sections";
export const metadata = { title: "Studio journal" };
export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs title="Studio journal" label="Studio journal" />
        <section className="blog-area pt-120 pb-70">
          <div className="container">
            <div className="row">
              <div className="col-xl-8 col-lg-7">
                <div className="blog-standard-wrapper mb-50">
                  <div
                    className="blog-post-item mb-30"
                    data-aos="fade-up"
                    data-aos-delay="20"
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
                      <div className="post-bottom d-flex justify-content-between">
                        <a href={url("/blog-details/")} className="btn_link">
                          Read article
                        </a>
                        <a
                          href={url("/blog-details/#notes")}
                          className="comment"
                        >
                          <i className="far fa-comment-dots"></i>3 notes
                        </a>
                      </div>
                    </div>
                  </div>
                  <div
                    className="blog-post-item mb-30"
                    data-aos="fade-up"
                    data-aos-delay="30"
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
                      <div className="post-bottom d-flex justify-content-between">
                        <a href={url("/mobile-forms/")} className="btn_link">
                          Read article
                        </a>
                        <a
                          href={url("/mobile-forms/#notes")}
                          className="comment"
                        >
                          <i className="far fa-comment-dots"></i>3 notes
                        </a>
                      </div>
                    </div>
                  </div>
                  <div
                    className="blog-post-item mb-30"
                    data-aos="fade-up"
                    data-aos-delay="40"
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
                              <a href={url("/launch-checklist/")}>
                                04 Dec 2026
                              </a>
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
                      <div className="post-bottom d-flex justify-content-between">
                        <a
                          href={url("/launch-checklist/")}
                          className="btn_link"
                        >
                          Read article
                        </a>
                        <a
                          href={url("/launch-checklist/#notes")}
                          className="comment"
                        >
                          <i className="far fa-comment-dots"></i>3 notes
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="page-pagination mb-50"
                  data-aos="fade-up"
                  data-aos-delay="45"
                >
                  <ul>
                    <li>
                      <a href="#article-1">01</a>
                    </li>
                    <li>
                      <a href="#article-2">02</a>
                    </li>
                    <li>
                      <a href="#article-3">03</a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-xl-4 col-lg-5">
                <div className="sidebar-widget-area mb-20">
                  <div
                    className="widget search-widget mb-30"
                    data-aos="fade-up"
                    data-aos-delay="20"
                  >
                    <h4 className="widget-title">Search</h4>
                    <div className="search-form">
                      <form data-kind="search">
                        <div className="form_group">
                          <input
                            type="search"
                            className="form_control"
                            placeholder="Search Saap…"
                            name="query"
                            required
                            aria-label="Search Saap…"
                          />
                          <button className="search-btn" aria-label="Search">
                            <i className="fas fa-search"></i>
                          </button>
                        </div>
                        <div className="results" aria-live="polite"></div>
                      </form>
                    </div>
                  </div>
                  <div
                    className="widget category-widget mb-30"
                    data-aos="fade-up"
                    data-aos-delay="25"
                  >
                    <h4 className="widget-title">Topics</h4>
                    <ul className="category-nav">
                      <li>
                        <a href={url("/blog-details/")}>Analytics</a>
                      </li>
                      <li>
                        <a href={url("/mobile-forms/")}>Mobile design</a>
                      </li>
                      <li>
                        <a href={url("/launch-checklist/")}>Deployment</a>
                      </li>
                      <li>
                        <a href={url("/mobile-forms/")}>Product design</a>
                      </li>
                      <li>
                        <a href={url("/launch-checklist/")}>Web development</a>
                      </li>
                    </ul>
                  </div>
                  <div
                    className="widget recent-post-widget mb-30"
                    data-aos="fade-up"
                    data-aos-delay="30"
                  >
                    <h4 className="widget-title">Articles</h4>
                    <ul className="recent-post-list">
                      <li className="post-thumbnail-content">
                        <img
                          src={url("/assets/images/blog/post-thumb-1.svg")}
                          alt=""
                          loading="lazy"
                        />
                        <div className="post-title-date">
                          <span className="posted-on">
                            <i className="far fa-calendar-alt"></i>
                            <a href={url("/blog-details/")}>18 Dec 2026</a>
                          </span>
                          <h6>
                            <a href={url("/blog-details/")}>
                              Design a dashboard around one decision
                            </a>
                          </h6>
                        </div>
                      </li>
                      <li className="post-thumbnail-content">
                        <img
                          src={url("/assets/images/blog/post-thumb-2.svg")}
                          alt=""
                          loading="lazy"
                        />
                        <div className="post-title-date">
                          <span className="posted-on">
                            <i className="far fa-calendar-alt"></i>
                            <a href={url("/mobile-forms/")}>11 Dec 2026</a>
                          </span>
                          <h6>
                            <a href={url("/mobile-forms/")}>
                              Make a contact form work on mobile
                            </a>
                          </h6>
                        </div>
                      </li>
                      <li className="post-thumbnail-content">
                        <img
                          src={url("/assets/images/blog/post-thumb-3.svg")}
                          alt=""
                          loading="lazy"
                        />
                        <div className="post-title-date">
                          <span className="posted-on">
                            <i className="far fa-calendar-alt"></i>
                            <a href={url("/launch-checklist/")}>04 Dec 2026</a>
                          </span>
                          <h6>
                            <a href={url("/launch-checklist/")}>
                              A practical checklist for launch
                            </a>
                          </h6>
                        </div>
                      </li>
                    </ul>
                  </div>
                  <div
                    className="widget tag-cloud-widget mb-30"
                    data-aos="fade-up"
                    data-aos-delay="35"
                  >
                    <h4 className="widget-title">Tags</h4>
                    <a href={url("/blog-details/")}>Charts</a>
                    <a href={url("/mobile-forms/")}>Forms</a>
                    <a href={url("/launch-checklist/")}>Hosting</a>
                    <a href={url("/blog-details/")}>SaaS</a>
                    <a href={url("/launch-checklist/")}>Testing</a>
                    <a href={url("/mobile-forms/")}>Design</a>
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
