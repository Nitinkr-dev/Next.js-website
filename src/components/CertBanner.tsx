import { CheckIcon } from "./Icons";

const certs = [
  "GST Registered",
  "Asian Paints Authorized Dealer",
  "Shree Cement Stockist",
  "ACC Cement Stockist",
];

export default function CertBanner() {
  return (
    <div className="bg-secondary py-3 px-4">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
        {certs.map((cert, i) => (
          <span key={cert} className="flex items-center gap-2">
            {i > 0 && (
              <span className="hidden sm:inline text-navyDark opacity-30 text-lg font-light">|</span>
            )}
            <span className="text-navy font-display font-semibold text-sm tracking-wide">
              <span className="inline-flex items-center gap-2"><CheckIcon className="w-4 h-4 text-green-500" /> {cert}</span>
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
