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

/** Official ISI mark pill shown in the product header when SBM Gold holds an active BIS ISI licence. */
export function IsiMarkBadge({ standard, note }: { standard: string; note: string }) {
  return (
    <span className="sh-badge--isi" title={note}>
      <img src="/images/approvals/isi-mark.svg" alt={`Official ISI mark for ${standard}`} width="24" height="18" />
      <span className="sh-badge--isi-sep" aria-hidden="true" />
      <span>{standard} · BIS Licensed</span>
    </span>
  );
}

/** Clean shadcn approvals section with real official logos on every product page. */
export default function ApprovalsStrip({ items }: { items: ApprovalItem[] }) {
  const gridClass = items.length > 4 ? "sh-approvals--grid is-six" : "sh-approvals--grid";
  return (
    <section className="sh-approvals" aria-label="Certifications and government approvals">
      <div className="sh-wrap">
        <p className="sh-approvals--label">Approvals &amp; Certifications</p>
        <ul className={gridClass}>
          {items.map((item) => {
            const logo = APPROVAL_LOGOS[item.code];
            return (
              <li key={`${item.code}-${item.label}`} className="sh-approvals--item">
                <span className="sh-approvals--logo">
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    width={logo.width}
                    height={logo.height}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <span className="sh-approvals--copy">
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
