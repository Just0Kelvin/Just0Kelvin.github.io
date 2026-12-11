import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

export function ContactSection() {
  return (
    <section className="py-14 md:py-[4.75rem]" id="contact" aria-labelledby="contact-heading">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="group mx-auto grid w-[min(100%-3rem,1100px)] grid-cols-1 items-start gap-9 lg:grid-cols-2 lg:gap-14"
      >
        <div>
          <div className="mb-4 inline-flex flex-col gap-2">
            <h2
              id="contact-heading"
              className="m-0 font-mono text-[0.82rem] font-medium tracking-[0.16em] text-[#f1f5f9]"
            >
              CONTACT
            </h2>
            <span
              className="grad-primary-bg block h-[2px] w-11 rounded-[2px] transition-all duration-300 group-hover:w-[72px]"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="border-t border-white/[0.08]">
          <a
            href="mailto:kelvinquachbusiness@gmail.com"
            className="group/link flex items-center justify-between gap-4 border-b border-white/[0.08] px-3.5 py-4.5 transition-all duration-200 hover:border-b-[#8b5cf6]/35 hover:bg-[#8b5cf6]/[0.08] hover:pl-5"
          >
            <span className="font-mono text-[0.74rem] tracking-[0.14em] text-[#6f7d90]">
              EMAIL
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[0.86rem] break-all text-[#f1f5f9] transition-colors group-hover/link:text-[#60a5fa]">
              <span>kelvinquachbusiness@gmail.com</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#c084fc] transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
            </span>
          </a>

          <a
            href="https://www.linkedin.com/in/kelvin-quach-095764291/"
            target="_blank"
            rel="noopener noreferrer"
            className="group/link flex items-center justify-between gap-4 border-b border-white/[0.08] px-3.5 py-4.5 transition-all duration-200 hover:border-b-[#8b5cf6]/35 hover:bg-[#8b5cf6]/[0.08] hover:pl-5"
          >
            <span className="font-mono text-[0.74rem] tracking-[0.14em] text-[#6f7d90]">
              LINKEDIN
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[0.86rem] break-all text-[#f1f5f9] transition-colors group-hover/link:text-[#60a5fa]">
              <span>linkedin.com/in/kelvin-quach-095764291</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#c084fc] transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
            </span>
          </a>

          <a
            href="tel:+15626889584"
            className="group/link flex items-center justify-between gap-4 border-b border-white/[0.08] px-3.5 py-4.5 transition-all duration-200 hover:border-b-[#8b5cf6]/35 hover:bg-[#8b5cf6]/[0.08] hover:pl-5"
          >
            <span className="font-mono text-[0.74rem] tracking-[0.14em] text-[#6f7d90]">
              PHONE
            </span>
            <span className="font-mono text-[0.86rem] text-[#f1f5f9] transition-colors group-hover/link:text-[#60a5fa]">
              (562) 688-9584
            </span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
