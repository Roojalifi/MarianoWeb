import { showPending } from "@/content/site";

/** Marca visible solo con NEXT_PUBLIC_SHOW_PENDING=1 para datos que faltan confirmar. */
export function Pending({ label }: { label: string }) {
  if (!showPending) return null;
  return (
    <span className="inline-flex items-center gap-2 border border-dashed border-olive px-2.5 py-1 text-xs font-medium text-olive-soft">
      <span className="h-1.5 w-1.5 rounded-full bg-olive" aria-hidden="true" />
      Pendiente: {label}
    </span>
  );
}
