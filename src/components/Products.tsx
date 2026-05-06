import { ToolIcon } from "./Icons";

interface ProductCard {
  title: string;
  desc: string;
  tags: string[];
  badge?: string;
  bgColor: string;
}

const products: ProductCard[] = [
  {
    title: "Paints & Primers",
    desc: "Interior, exterior, waterproof, and industrial coatings from Asian Paints.",
    tags: ["Asian Paints", "Emulsion", "Enamel"],
    badge: "Bestseller",
    bgColor: "bg-yellow-50",
  },
  {
    title: "Cement & Building",
    desc: "Premium cement bags for all construction types — OPC, PPC, and PSC grades.",
    tags: ["Shree Cement", "ACC Cement", "Ambuja"],
    bgColor: "bg-blue-50",
  },
  {
    title: "Nuts, Bolts & Fasteners",
    desc: "High-tensile fasteners, anchor bolts, machine screws, and industrial hardware.",
    tags: ["MS Bolts", "SS Nuts", "Anchor Bolts"],
    bgColor: "bg-gray-50",
  },
  {
    title: "Sanitary Fittings",
    desc: "CP fittings, taps, flush valves, angle cocks, and complete bathroom hardware.",
    tags: ["CP Fittings", "Taps", "Flush Valves"],
    bgColor: "bg-green-50",
  },
  {
    title: "Wire Mesh & Fencing",
    desc: "GI wire mesh, barbed wire, chain-link fencing, and binding wire in all gauges.",
    tags: ["GI Mesh", "Barbed Wire", "PVC Coated"],
    bgColor: "bg-orange-50",
  },
  {
    title: "Machinery & Equipment",
    desc: "Mixers, grinders, generators, pumps, and industrial tools for all site needs.",
    tags: ["Mixers", "Pumps", "Grinders"],
    badge: "New Stock",
    bgColor: "bg-purple-50",
  },
];

const extraTags = [
  "PVC Pipes", "GI Pipes", "HDPE Pipes", "Electrical Wire",
  "Switches & Boards", "Paint Brushes", "Roller Sets", "Padlocks",
  "Handles", "Adhesives", "Sealants", "Safety Helmets", "Gloves", "Hand Tools",
];

export default function Products() {
  return (
    <section id="products" className="py-20 px-4 bg-muted">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="section-line mx-auto mb-4" />
          <h2 className="font-display text-4xl font-bold text-primary mb-3">Our Showcase</h2>
          <p className="text-gray-600 max-w-xl mx-auto">A selection of our finest engineering and fabrication projects.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="service-card">
            <img src="http://webrix.prsn.in/media/projects/trolley2.png" alt="Trolley Unit" className="w-full rounded-md mb-4" />
            <h3 className="font-display font-bold text-navy">Industrial Trolleys</h3>
            <p className="text-gray-500 text-sm">Project scope: 850 heavy-duty industrial trolleys.</p>
          </div>

          <div className="service-card">
            <img src="http://webrix.prsn.in/media/projects/mega-shed.png" alt="Shed" className="w-full rounded-md mb-4" />
            <h3 className="font-display font-bold text-navy">Warehouse Shed Construction</h3>
            <p className="text-gray-500 text-sm">Project scope: 3,200 MT structural steel.</p>
          </div>

          <div className="service-card">
            <img src="http://webrix.prsn.in/media/projects/shed3.png" alt="Mega Shed" className="w-full rounded-md mb-4" />
            <h3 className="font-display font-bold text-navy">Mega Industrial Shed</h3>
            <p className="text-gray-500 text-sm">Project scope: 5,000 MT structural steel.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
