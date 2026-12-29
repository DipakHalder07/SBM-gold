import type { ApprovalItem } from "@/lib/products";

const APPROVAL_LOGOS: Record<ApprovalItem["code"], { src: string; alt: string; width: number; height: number }> = {
  ISI: {
    src: "/images/approvals/isi-mark.svg",
    alt: "ISI certification mark — Bureau of Indian Standards",
    width: 56,
    height: 43,
  },
  BIS: {
    src: "/images/approvals/bis-logo.svg",
    alt: "Bureau of Indian Standards (BIS) official logo",
    width: 56,
    height: 40,
  },
  PHED: {
    src: "/images/approvals/wb-emblem.png",
    alt: "Government of West Bengal emblem — WB PHED",
    width: 56,
    height: 37,
  },
  PWD: {
    src: "/images/approvals/wb-emblem.png",
    alt: "Government of West Bengal emblem — PWD West Bengal",
    width: 56,
    height: 37,
  },
  WBSEDCL: {
    src: "/images/approvals/wbsedcl-logo.svg",
    alt: "WBSEDCL — West Bengal State Electricity Distribution Company Limited official logo",
    width: 44,
    height: 58,
  },
  AMRUT: {
    src: "/images/approvals/amrut-logo.png",
    alt: "AMRUT — Atal Mission for Rejuvenation and Urban Transformation official logo",
    width: 72,
    height: 30,
  },
  MES: {
    src: "/images/approvals/mes-logo.png",
    alt: "MES — Military Engineer Services, Ministry of Defence official emblem",
    width: 48,
    height: 55,
  },
};

/** Row of official logos for the product's certifications and government approvals. */
export default function ApprovalsStrip({ items }: { items: ApprovalItem[] }) {
  return (
    <section className="sh-approvals" aria-label="Certifications and government approvals">
      <div className="ip-wrap">
        <ul className={items.length > 4 ? "is-six" : undefined}>
          {items.map((item) => {
            const logo = APPROVAL_LOGOS[item.code];
            return (
              <li key={`${item.code}-${item.label}`}>
                <img
                  src={logo.src}
                  alt={logo.alt}
                  width={logo.width}
                  height={logo.height}
                  loading="lazy"
                  decoding="async"
                />
                <span>
                  <strong>{item.label}</strong>
                  <span>{item.detail}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
