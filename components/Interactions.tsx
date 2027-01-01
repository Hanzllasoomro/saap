"use client";
import { useEffect } from "react";
import { url, contact } from "./site";
import pages from "./search.json";

// Initialize the supplied theme after hydration, in dependency order.
const scripts = [
  "vendor/jquery-3.6.0.min",
  "vendor/popper/popper.min",
  "vendor/bootstrap/js/bootstrap.min",
  "vendor/slick/slick.min",
  "vendor/magnific-popup/dist/jquery.magnific-popup.min",
  "vendor/jquery.waypoints",
  "vendor/jquery.counterup.min",
  "vendor/parallax.min",
  "vendor/aos/aos",
  "js/theme",
];
let theme: Promise<void> | undefined;
function activateTheme() {
  return Promise.all(
    scripts.map(
      (src) =>
        new Promise<void>((resolve, reject) => {
          const el = document.createElement("script");
          el.async = false;
          el.src = url("/assets/" + src + ".js");
          el.onload = () => resolve();
          el.onerror = () => reject(new Error("Failed to load " + src));
          document.body.append(el);
        }),
    ),
  ).then(() => {
    document.body.classList.add("enhanced");
  });
}
function search(form: HTMLFormElement) {
  const panel = form.querySelector<HTMLElement>(".results")!;
  const input = form.querySelector("input")!;
  const query = input.value.toLowerCase().trim();
  panel.replaceChildren();
  if (!query) return;
  const matches = pages.filter((p) =>
    query
      .split(/\s+/)
      .every((word) => (p.name.toLowerCase() + " " + p.terms).includes(word)),
  );
  matches.sort(
    (a, b) =>
      Number(b.name.toLowerCase().includes(query)) -
      Number(a.name.toLowerCase().includes(query)),
  );
  for (const page of matches) {
    const link = document.createElement("a");
    link.href = url(page.route);
    link.textContent = page.name;
    panel.append(link);
  }
  if (!matches.length)
    panel.textContent = "No matches. Try “portfolio” or “contact”.";
}
function submit(event: SubmitEvent) {
  const form = event.target;
  if (!(form instanceof HTMLFormElement) || !form.dataset.kind) return;
  event.preventDefault();
  if (form.dataset.kind === "search") return search(form);
  const data = new FormData(form);
  const updates = form.dataset.kind === "updates";
  const subject = updates
    ? "Saap newsletter request"
    : String(data.get("subject") || document.title);
  const body = updates
    ? "Please send Saap updates to " + data.get("email") + "."
    : data.get("message") +
      "\n\n" +
      data.get("name") +
      "\n" +
      data.get("email") +
      "\n" +
      location.href;
  const href =
    contact.mail +
    "?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(body);
  const hint = form.querySelector(".draft-hint")!;
  hint.textContent =
    "Send the draft in your email app. If it didn’t open, email " +
    contact.email +
    ".";
  location.href = href;
}
export default function Interactions() {
  useEffect(() => {
    theme ??= activateTheme();
    const onInput = (event: Event) => {
      const input = event.target;
      if (
        input instanceof HTMLInputElement &&
        input.form?.dataset.kind === "search"
      )
        search(input.form);
    };
    document.addEventListener("input", onInput);
    document.addEventListener("submit", submit);
    return () => {
      document.removeEventListener("input", onInput);
      document.removeEventListener("submit", submit);
    };
  }, []);
  return null;
}
