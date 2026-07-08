import { useState } from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubscribe = (event) => {
    event.preventDefault();

    if (!email.trim()) {
      setMessage("Please enter a valid email address.");
      return;
    }

    const subject = encodeURIComponent("New newsletter subscription");
    const body = encodeURIComponent(
      `Please add ${email} to the newsletter list.`
    );
    window.location.href =
      `mailto:sonukr7435@gmail.com?subject=${subject}&body=${body}`;

    setMessage("Opening your email app so you can send the subscription request.");
    setEmail("");
  };

  return (
    <div className="w-full mt-20 bg-slate-900 text-slate-100">
      <footer className="group fade-in-on-scroll px-6 md:px-16 lg:px-24 xl:px-32 py-16 w-full transition-all duration-300">
        <div className="grid gap-10 lg:grid-cols-[1.8fr_1fr_1.4fr] items-start border-b border-slate-700 pb-10 transition-colors duration-300 group-hover:border-cyan-500">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <img className="h-10" src={assets.logo} alt="Nexora AI logo" />
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate-400 transition-colors duration-300 group-hover:text-slate-300">
              Build faster with intelligent AI tools designed for creators,
              entrepreneurs, and teams. Generate content, images, and ideas from
              one clean workflow.
            </p>
            <div className="flex flex-wrap gap-3 text-sm text-slate-400">
              <span className="rounded-2xl border border-slate-700 px-4 py-2 transition hover:border-cyan-500 hover:text-cyan-200">
                AI Tools
              </span>
              <span className="rounded-2xl border border-slate-700 px-4 py-2 transition hover:border-cyan-500 hover:text-cyan-200">
                Design System
              </span>
              <span className="rounded-2xl border border-slate-700 px-4 py-2 transition hover:border-cyan-500 hover:text-cyan-200">
                Resources
              </span>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-slate-100 transition-colors duration-300 group-hover:text-sky-200">
              Company
            </h2>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <a className="hover:text-cyan-300 transition-colors duration-300" href="#">
                  Home
                </a>
              </li>
              <li>
                <a className="hover:text-cyan-300 transition-colors duration-300" href="#">
                  About
                </a>
              </li>
              <li>
                <a className="hover:text-cyan-300 transition-colors duration-300" href="#">
                  Services
                </a>
              </li>
              <li>
                <a className="hover:text-cyan-300 transition-colors duration-300" href="#">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="rounded-[32px] border border-slate-700 bg-slate-950/70 p-6 shadow-[0_25px_80px_rgba(15,23,42,0.25)] transition-colors duration-300 group-hover:border-sky-400 group-hover:bg-slate-900/90">
            <p className="text-sm font-semibold text-white">
              Subscribe for exclusive updates
            </p>
            <p className="mt-3 text-sm text-slate-400">
              Get the latest product launches, tips, and AI growth ideas delivered
              straight to your inbox.
            </p>

            <form className="mt-6 flex flex-col gap-3" onSubmit={handleSubscribe}>
              <label className="sr-only" htmlFor="footer-email">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-2xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400"
              >
                Subscribe
              </button>
              {message && (
                <p className="text-sm text-slate-300">{message}</p>
              )}
            </form>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-slate-700 pt-6 md:flex-row md:items-center md:justify-between text-sm text-slate-400 transition-colors duration-300 group-hover:text-slate-300">
          <p className="text-slate-300">
            Copyright 2026 ©
            <a
              className="ml-1 text-cyan-300 font-semibold hover:text-sky-200 transition-colors duration-300"
              href="https://animated-portfolio-pro.vercel.app"
              target="_blank"
              rel="noreferrer"
            >
              Sonu Kumar (Portfolio)
            </a>
          </p>
          <p className="text-slate-400 group-hover:text-slate-300">
            All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
