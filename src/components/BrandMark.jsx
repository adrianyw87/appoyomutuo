import { cn } from "@/lib/utils";

export default function BrandMark({ className = "w-9 h-9", alt = "" }) {
  return (
    <img
      src="/logo.png"
      alt={alt}
      width={170}
      height={170}
      className={cn("rounded-md object-cover ring-1 ring-white/20 shadow-sm", className)}
    />
  );
}
