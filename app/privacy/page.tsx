import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How qAI37 handles information on this website.",
};

export default function Privacy() {
  return (
    <div className="p-privacy">
      <section className="intro">
        <div className="wrap privacy-body">
          <span className="eyebrow reveal">Last updated December 2026</span>
          <h1 className="reveal s1">Privacy</h1>
          <p className="lede reveal s2">
            This page explains what information qai37.com collects and how we use it.
          </p>

          <h2>Website analytics</h2>
          <p>
            We use Google Analytics to understand how people use this site, such as which pages are
            visited, how visitors arrive, and roughly where they are located. Google Analytics uses
            cookies and similar technologies. We look at this information as totals and do not use it
            to identify individual visitors. You can opt out with your browser&apos;s cookie settings or
            Google&apos;s{" "}
            <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
              opt-out browser add-on
            </a>
            . Google&apos;s own use of this data is described in its{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
              privacy policy
            </a>
            .
          </p>

          <h2>Information you send us</h2>
          <p>
            If you email us or sign up for updates, we use your email address only to reply to you or
            send the updates you asked for. We do not sell your information.
          </p>

          <h2>Ask qAI37</h2>
          <p>
            The &ldquo;Ask qAI37&rdquo; chat on this site runs entirely in your browser. What you type
            is not sent to us or stored.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about this page? Email{" "}
            <a href="mailto:contact@qai37.com">contact@qai37.com</a>.
          </p>
        </div>
      </section>
    </div>
  );
}
