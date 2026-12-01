import { motion } from "framer-motion";
import Section from "./Section";
import ScrollText from "./ScrollText";

import { useLang } from "../i18n/LanguageContext";

export default function About() {
  const { ui } = useLang();
  const { label, title, statement, areas } = ui.about;
  return (
    <Section id="perfil" n="01" label={label} title={title}>
      <ScrollText text={statement} className="text-[1.4rem] sm:text-3xl md:text-4xl font-semibold tracking-tight leading-[1.25] max-w-5xl" />

      <dl className="mt-14 md:mt-20 border-t border-line">
        {areas.map(([k, v], i) => (
          <motion.div
            key={k}
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="group grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 py-7 border-b border-line hover:bg-panel/70 transition-colors px-2"
          >
            <dt className="md:col-span-4 text-xl md:text-2xl font-bold tracking-tight group-hover:text-accent group-hover:translate-x-2 transition-all duration-300">{k}</dt>
            <dd className="md:col-span-8 text-muted self-center">{v}</dd>
          </motion.div>
        ))}
      </dl>
    </Section>
  );
}
