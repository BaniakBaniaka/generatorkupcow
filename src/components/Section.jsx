import { motion } from "framer-motion";
import pergamin from "../assets/pergamin.svg";
import { sectionAnimation } from "../lib/animations";

const MotionSection = motion.section;

// Sekcja na tle pergaminu, z nagłówkiem i ikoną – rama dla tabel targu.
export default function Section({ title, icon, children }) {
  return (
    <MotionSection
      variants={sectionAnimation}
      initial="hidden"
      animate="show"
      style={{ backgroundImage: `url(${pergamin})` }}
      className="relative rounded-2xl border border-amber-900/40 bg-amber-100 bg-repeat [background-size:220px_220px] p-4 md:p-6 shadow-sm
                 before:content-[''] before:absolute before:inset-0 before:rounded-2xl before:pointer-events-none
                 before:shadow-[inset_0_0_0_1px_rgba(120,53,15,0.2),inset_0_12px_28px_rgba(120,53,15,0.08)]"
    >
      <div className="mb-4 flex items-center gap-3 text-amber-900">
        <div className="shrink-0 rounded-xl bg-amber-900/10 p-2">{icon}</div>
        <h2 className="font-serif text-2xl md:text-3xl tracking-tight drop-shadow-sm">{title}</h2>
      </div>
      <div>{children}</div>
    </MotionSection>
  );
}
