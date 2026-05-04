import Link from "next/link";
import { ChevronRight } from "lucide-react";

export const Breadcrumbs = ({ items }: { items: { label: string; to?: string }[] }) => (
  <nav className="flex items-center gap-1.5 text-sm text-foreground/60">
    {items.map((item, i) => (
      <span key={i} className="flex items-center gap-1.5">
        {item.to ? (
          <Link href={item.to} className="hover:text-foreground">{item.label}</Link>
        ) : (
          <span className="text-foreground">{item.label}</span>
        )}
        {i < items.length - 1 && <ChevronRight size={14} className="opacity-60" />}
      </span>
    ))}
  </nav>
);
