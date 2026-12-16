import SectionTitle from './SectionTitle.jsx';
import InventionCard from './InventionCard.jsx';
import { inventions } from '../data.jsx';
import './Inventions.css';

export default function Inventions() {
  return (
    <section id="inventions" className="section-colored">
      <div className="wrap">
        <SectionTitle title="Amazing Muggle Inventions 🔌">
          As lovingly (mis)understood by our wizard neighbours.
        </SectionTitle>
        <div className="grid">
          {inventions.map((inv) => (
            <InventionCard key={inv.name} {...inv} />
          ))}
        </div>
      </div>
    </section>
  );
}
