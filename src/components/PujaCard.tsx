import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Puja = {
  name: string;
  hindi: string;
  icon: string;
  description: string;
};

export default function PujaCard({ puja }: { puja: Puja }) {
  return (
    <article className="puja-card">
      <div className="puja-icon" aria-hidden="true">{puja.icon}</div>
      <h3>{puja.name}</h3>
      <p style={{ color: "#a75a27", fontWeight: 700 }}>{puja.hindi}</p>
      <p>{puja.description}</p>
      <Link href="/contact" className="card-link">
        Enquire Now <ArrowRight size={16} />
      </Link>
    </article>
  );
}
