import { motion } from "framer-motion";
import Section from "./Section";
import { education } from "../data/education";
import { useLang } from "../i18n/LanguageContext";

export default function Education() {
  const { lang, ui } = useLang();
  return (
    <Section id="educacion" n="05" label={ui.education.label} title={ui.education.title}>
      <div className="border-t border-line">
        {education[lang].map((edu, i) => (
          <motion.div
            key={edu.title}
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="group grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-8 border-b border-line hover:bg-panel/70 transition-colors px-2"
          >
            <p className="md:col-span-3 mono text-sm text-muted pt-1">{edu.period}</p>
            <div className="md:col-span-9">
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight group-hover:text-accent transition-colors">{edu.title}</h3>
              <p className="text-sm text-accent mt-1">{edu.subtitle} · {edu.institution}</p>
              <p className="text-muted mt-3 leading-relaxed max-w-2xl">{edu.note}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
