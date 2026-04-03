import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";

const About = () => {
  return (
    <main className="pt-[70px]">
      <PageHero
        label="About Co3er"
        title="Four builders."
        titleAccent="Real craft."
        description="We're a boutique digital studio based in Pakistan, building websites, Discord bots, and digital tools for clients worldwide. Small team, serious craft, zero outsourcing."
      />

      {/* STORY */}
      <section className="py-32">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-16 items-start mb-20">
            <div>
              <div className="font-mono text-[0.72rem] font-bold text-co3er-accent-2 tracking-[0.18em] uppercase mb-4">Our story</div>
              <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.1] tracking-tight">
                Started small.
                <br />
                Built with intent.
              </h2>
            </div>
            <div className="space-y-5">
              <p className="text-co3er-text-2 leading-[1.8]">Co3er Development started as a small group of developers who cared deeply about the craft. We were tired of seeing mediocre work shipped at premium prices — so we decided to do it better.</p>
              <p className="text-co3er-text-2 leading-[1.8]">Every project we take on is treated as if it were our own. We obsess over performance, design, and reliability. We communicate like partners, not vendors. And we ship on time, every time.</p>
              <p className="text-co3er-text-2 leading-[1.8]">Today, we serve 50+ clients across Pakistan, the USA, and beyond — and we're still a tight four-person team. That's intentional.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-co3er-border border border-co3er-border rounded-xl overflow-hidden">
            {[
              { num: "01", title: "Craft over speed", desc: "We move fast but never cut corners. Quality is non-negotiable at every stage." },
              { num: "02", title: "Radical transparency", desc: "Daily updates, honest timelines, clear pricing. No surprises, ever." },
              { num: "03", title: "Client ownership", desc: "When we hand over a project, you own everything. Code, assets, domains — all yours." },
              { num: "04", title: "Long-term thinking", desc: "We build things that scale. Not quick fixes — proper foundations." },
            ].map((v, i) => (
              <motion.div
                key={v.num}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-co3er-bg-card p-7 hover:bg-co3er-bg-3 transition-colors"
              >
                <div className="font-mono text-[0.68rem] text-primary tracking-[0.12em] mb-3">{v.num}</div>
                <div className="font-display font-bold text-[0.95rem] text-foreground mb-2">{v.title}</div>
                <div className="text-[0.82rem] text-co3er-text-3 leading-relaxed">{v.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="py-32 bg-co3er-bg-2 border-t border-co3er-border">
        <div className="container">
          <div className="mb-16">
            <div className="font-mono text-[0.72rem] font-bold text-co3er-accent-2 tracking-[0.18em] uppercase mb-4">The team</div>
            <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.1] tracking-tight">
              The people behind
              <br />
              the builds.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              { letter: "A", gradient: "from-primary to-co3er-accent-2", name: "Lead Developer", role: "Full-Stack · Architecture", bio: "The engine behind every major build. Specializes in Next.js, Node.js, and complex API architecture.", skills: ["Next.js", "Node.js", "React", "MongoDB"] },
              { letter: "B", gradient: "from-[hsl(235,86%,65%)] to-[hsl(230,70%,72%)]", name: "Bot Engineer", role: "Discord.js · Systems Design", bio: "Discord's most complex systems are his playground. Antinuke, economy, slash commands — built right the first time.", skills: ["Discord.js", "Node.js", "MongoDB", "Express"] },
              { letter: "C", gradient: "from-purple-400 to-co3er-accent-warm", name: "UI Designer", role: "Design · Front-End · Motion", bio: "Every screen should feel intentional. From wireframe to pixel-perfect, she turns ideas into interfaces.", skills: ["Figma", "CSS", "Tailwind", "Motion"] },
              { letter: "D", gradient: "from-sky-400 to-primary", name: "Infra & DevOps", role: "Cloudflare · Vercel · Security", bio: "The invisible backbone. DNS, hosting, SSL, CDN — everything runs through him.", skills: ["Cloudflare", "Vercel", "GoDaddy", "SSL"] },
            ].map((member, i) => (
              <motion.div
                key={member.letter}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-co3er-bg-card border border-co3er-border rounded-xl p-7 flex gap-5 items-start hover:border-co3er-border-2 hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className={`w-[52px] h-[52px] shrink-0 rounded-full bg-gradient-to-br ${member.gradient} flex items-center justify-center font-display font-extrabold text-lg text-primary-foreground shadow-lg`}>
                  {member.letter}
                </div>
                <div>
                  <div className="font-display font-bold text-foreground">{member.name}</div>
                  <div className="font-mono text-[0.68rem] text-co3er-accent-2 tracking-wide mt-0.5 mb-3">{member.role}</div>
                  <p className="text-sm text-co3er-text-2 leading-[1.7] mb-3">{member.bio}</p>
                  <div className="flex gap-1.5 flex-wrap">
                    {member.skills.map(s => (
                      <span key={s} className="font-mono text-[0.62rem] text-co3er-text-3 bg-primary/[0.07] border border-co3er-border px-2 py-0.5 rounded">{s}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-32">
        <div className="container">
          <div className="text-center mb-16">
            <div className="font-mono text-[0.72rem] font-bold text-co3er-accent-2 tracking-[0.18em] uppercase mb-4">How we work</div>
            <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.1] tracking-tight">
              Our process is
              <br />
              intentionally simple.
            </h2>
          </div>

          <div className="max-w-[680px] mx-auto space-y-0">
            {[
              { num: "01", title: "You reach out", desc: "Tell us what you need via Discord, WhatsApp, or our contact form. We reply within 24 hours — always." },
              { num: "02", title: "We scope and quote", desc: "We define deliverables, timeline, and price. Everything confirmed in writing before a single line of code." },
              { num: "03", title: "We build", desc: "Your dedicated builder starts immediately. Preview links shared daily so you watch your project come to life." },
              { num: "04", title: "Review and refine", desc: "We walk through the finished build together. Revision rounds are included — we iterate until it's right." },
              { num: "05", title: "Launch and hand off", desc: "We deploy, configure Cloudflare, and hand over full ownership. Post-launch support included." },
            ].map((step, i, arr) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="grid grid-cols-[56px_24px_1fr] gap-x-5 items-start"
              >
                <div className="font-mono text-sm font-bold text-primary text-right pt-1">{step.num}</div>
                <div className="flex flex-col items-center pt-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-primary border-2 border-background shadow-[0_0_12px_hsl(var(--co3er-accent)/0.3)] shrink-0" />
                  {i < arr.length - 1 && (
                    <div className="w-px flex-1 min-h-[56px] bg-gradient-to-b from-primary to-co3er-border mt-1.5" />
                  )}
                </div>
                <div className="pb-10">
                  <div className="font-display font-bold text-foreground mb-1.5">{step.title}</div>
                  <div className="text-sm text-co3er-text-2 leading-[1.7]">{step.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
};

export default About;
