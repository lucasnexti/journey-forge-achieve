import { useState } from "react";
import defaultCover from "@/assets/hero-universidade.jpg";
import { cn } from "@/lib/utils";

/** Course cover with the Nexti Academy default image when none is set (16:9, cropped). */
export default function CourseCover({ url, title, className }: { url?: string | null; title: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  const custom = !!url && !failed;
  return (
    <div className={cn("relative aspect-video w-full overflow-hidden bg-primary/10", className)}>
      <img src={custom ? url! : defaultCover} alt={custom ? `Capa do curso ${title}` : ""} loading="lazy" onError={() => setFailed(true)} className="h-full w-full object-cover" />
      {!custom && (
        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-primary/85 via-primary/40 to-transparent p-3">
          <span className="text-xs font-semibold tracking-wide text-primary-foreground">Nexti Academy</span>
        </div>
      )}
    </div>
  );
}
