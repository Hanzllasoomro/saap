import { url, contact } from "@/components/site";
import { Header, DefaultFooter, Breadcrumbs } from "@/components/sections";
const routes = ["/blog-details/", "/mobile-forms/", "/launch-checklist/"];
const articles = [
  {
    date: "18 Dec 2026",
    title: "Design a dashboard around one decision",
    intro:
      "Start with the question someone will ask when they open the report.",
    body: "A store owner checking orders each morning needs to know what needs attention. A lifetime revenue total can wait. Put overdue orders first, followed by the oldest shipment and a link to the queue.",
    tip: "Ask a colleague to use the screen without help. If they can identify the next order to review, the dashboard has done its job.",
    heading: "Choose a useful comparison",
    conclusion:
      "Compare this week with the same days last week. Label both periods and show the underlying counts. A change from two orders to four looks very different when all a chart says is 100% growth.",
  },
  {
    date: "11 Dec 2026",
    title: "Make a contact form work on mobile",
    intro:
      "Try sending a message with one hand and the on-screen keyboard open.",
    body: "Use a visible label for every field. Choose the email keyboard for an address and let the browser suggest a saved name. Ask only for information needed to respond.",
    tip: "If the site opens a mail app, say so before the visitor presses the button. They still need to send the draft.",
    heading: "Test the difficult cases",
    conclusion:
      "Try a long address and an empty message. Give the person a way to correct each field without retyping the others. Keep a direct email link near the form.",
  },
  {
    date: "04 Dec 2026",
    title: "A practical checklist for launch",
    intro:
      "Check the links, images and page titles from the address visitors will use.",
    body: "Open an inner page in a fresh tab. Reload it, follow the logo back home and try the same steps on a phone. This catches broken paths and navigation that depends on a previous visit.",
    tip: "Save the last working release. If a later update breaks a critical page, you have a known version to restore.",
    heading: "Check the handover",
    conclusion:
      "Use a clean copy of the code to test the installation steps. Keep the build command and hosting settings together in the project README.",
  },
];
export default function Article({ index }: { index: 0 | 1 | 2 }) {
  const article = articles[index];
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs title="Studio journal" label="Article" />
        <section className="blog-details-section pt-120 mb-70">
          <div className="container">
            <div className="row">
              <div className="col-xl-8 col-lg-7">
                <div className="blog-details-wrapper mb-50">
                  <div
                    className="blog-post-item"
                    data-aos="fade-up"
                    data-aos-delay="20"
                    id="article"
                  >
                    <div className="img-holder">
                      <img
                        src={url(
                          "/assets/images/blog/img-" + (index + 1) + ".svg",
                        )}
                        alt=""
                        loading="lazy"
                      />
                    </div>
                    <div className="post-content">
                      <div className="post-meta">
                        <ul>
                          <li>
                            <span className="date">
                              <i className="far fa-calendar-alt"></i>
                              <a href={url(routes[index])}>{article.date}</a>
                            </span>
                          </li>
                          <li>
                            <span className="comment">
                              <i className="far fa-comment-dots"></i>
                              <a href={url(routes[index] + "#notes")}>
                                3 notes
                              </a>
                            </span>
                          </li>
                        </ul>
                      </div>
                      <h3 className="title">{article.title}</h3>
                      <p>{article.intro}</p>
                      <p>{article.body}</p>
                      <blockquote>
                        <h5>{article.tip}</h5>
                      </blockquote>
                      <div className="row">
                        <div className="col-md-6">
                          <div className="block-img">
                            <img
                              src={url("/assets/images/blog/blog-single-2.svg")}
                              alt=""
                              loading="lazy"
                            />
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="block-img">
                            <img
                              src={url("/assets/images/blog/blog-single-3.svg")}
                              alt=""
                              loading="lazy"
                            />
                            <div className="play-content">
                              <a
                                href="#studio-tour"
                                className="video-popup"
                                aria-label="Play video"
                              >
                                <i className="fas fa-play"></i>
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      <h3>{article.heading}</h3>
                      <p>{article.conclusion}</p>
                      <div className="tags-box">
                        <ul>
                          <li>
                            <span className="tags-title">Related topics</span>
                          </li>
                          <li>
                            <a href={url(routes[index])}>Design</a>
                          </li>
                          <li>
                            <a href={url(routes[index])}>Testing</a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div
                    className="comments-area mt-100"
                    data-aos="fade-up"
                    data-aos-delay="30"
                    id="notes"
                  >
                    <h3 className="comments-title">Discussion notes</h3>
                    <ul className="comments-list">
                      <li className="comment">
                        <div className="comment-avatar">
                          <img
                            src={url("/assets/images/blog/comment-1.svg")}
                            alt=""
                            loading="lazy"
                          />
                        </div>
                        <div className="comment-wrap">
                          <div className="comment-author-content">
                            <div className="author-title-reply">
                              <div className="author-title">
                                <span className="author-name">
                                  Before you begin
                                  <span className="date">Step 1</span>
                                </span>
                              </div>
                              <div className="author-reply">
                                <a href="#respond" className="reply">
                                  Reply
                                </a>
                              </div>
                            </div>
                            <p>
                              Write down who will use this screen and what they
                              need to do first.
                            </p>
                          </div>
                        </div>
                      </li>
                      <li className="comment">
                        <div className="comment-avatar">
                          <img
                            src={url("/assets/images/blog/comment-2.svg")}
                            alt=""
                            loading="lazy"
                          />
                        </div>
                        <div className="comment-wrap">
                          <div className="comment-author-content">
                            <div className="author-title-reply">
                              <div className="author-title">
                                <span className="author-name">
                                  During the build
                                  <span className="date">Step 2</span>
                                </span>
                              </div>
                              <div className="author-reply">
                                <a href="#respond" className="reply">
                                  Reply
                                </a>
                              </div>
                            </div>
                            <p>
                              Try the main task with a keyboard and a narrow
                              screen.
                            </p>
                          </div>
                        </div>
                      </li>
                      <li className="comment">
                        <div className="comment-avatar">
                          <img
                            src={url("/assets/images/blog/comment-3.svg")}
                            alt=""
                            loading="lazy"
                          />
                        </div>
                        <div className="comment-wrap">
                          <div className="comment-author-content">
                            <div className="author-title-reply">
                              <div className="author-title">
                                <span className="author-name">
                                  Before launch
                                  <span className="date">Step 3</span>
                                </span>
                              </div>
                              <div className="author-reply">
                                <a href="#respond" className="reply">
                                  Reply
                                </a>
                              </div>
                            </div>
                            <p>
                              Share the preview with a fresh reader and ask what
                              they would do next.
                            </p>
                          </div>
                        </div>
                      </li>
                    </ul>
                  </div>
                  <div
                    className="comments-respond mt-100"
                    data-aos="fade-up"
                    data-aos-delay="40"
                    id="respond"
                  >
                    <h3 className="comments-heading">Email a comment</h3>
                    <form className="comment-form" data-kind="message">
                      <div className="row">
                        <div className="col-lg-6">
                          <div className="form_group">
                            <input
                              type="text"
                              className="form_control"
                              placeholder="Your Full Name"
                              name="name"
                              required
                              aria-label="Your Full Name"
                            />
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="form_group">
                            <input
                              type="email"
                              className="form_control"
                              placeholder="Email Address"
                              name="email"
                              required
                              aria-label="Email Address"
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
                          <div className="form_group">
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
        <div id="studio-tour" className="studio-tour mfp-hide">
          <video
            aria-label="Saap studio tour"
            controls
            playsInline
            preload="none"
            src={url("/studio.mp4")}
          />
        </div>
      </main>
      <DefaultFooter />
    </>
  );
}
