import { useState } from "react";
import { ChevronRight } from "lucide-react";
import {
  Card,
  Chip,
  LargeTitleHeader,
  ScreenContainer,
  SearchBar,
  SegmentedControl,
} from "@/components/native";
import { packageById, packages, serviceById, services } from "@/lib/mock-data";
import { useApp } from "@/lib/store";
import { useNav } from "@/lib/navigation";

export function ServicesScreen({ tabBar }: { tabBar?: boolean }) {
  const [query, setQuery] = useState("");
  const [segment, setSegment] = useState("Services");
  const [collapsed, setCollapsed] = useState(false);
  const { resetDraft, user, isGuest } = useApp();
  const { push } = useNav();

  const q = query.trim().toLowerCase();
  const filteredServices = services.filter(
    (s) =>
      !q ||
      s.title.toLowerCase().includes(q) ||
      s.short.toLowerCase().includes(q),
  );
  const filteredPackages = packages.filter(
    (p) =>
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q),
  );

  const bookPackage = (packageId: string) => {
    if (isGuest || !user) {
      push("login");
      return;
    }
    const pkg = packageById(packageId);
    resetDraft({ serviceIds: pkg?.services ?? [], packageId });
    push("booking-flow");
  };

  return (
    <ScreenContainer
      tabBar={tabBar}
      onScroll={(y) => setCollapsed(y > 28)}
      className="bg-white"
    >
      <LargeTitleHeader title="Services" collapsed={collapsed} />
      <div className="space-y-4 px-4 pb-4 pt-1">
        <SearchBar value={query} onChange={setQuery} placeholder="Search services" />
        <SegmentedControl
          options={["Services", "Packages"]}
          value={segment}
          onChange={setSegment}
        />

        {segment === "Services" ? (
          <div className="space-y-3">
            {filteredServices.length === 0 && (
              <p className="py-10 text-center text-[15px] text-muted-foreground">No results</p>
            )}
            {filteredServices.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => push("service-detail", { id: s.id })}
                className="pressable flex w-full items-center gap-3 overflow-hidden rounded-2xl border-[0.5px] border-hairline bg-white text-left shadow-[0_1px_2px_rgba(2,10,20,0.04)]"
              >
                <img src={s.image} alt="" className="h-[88px] w-[88px] object-cover" />
                <div className="min-w-0 flex-1 py-3 pr-1">
                  <p className="text-[17px] font-semibold">{s.title}</p>
                  <p className="mt-0.5 line-clamp-2 text-[13px] text-muted-foreground">{s.short}</p>
                </div>
                <ChevronRight size={18} className="mr-3 shrink-0 text-muted-foreground/60" />
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredPackages.length === 0 && (
              <p className="py-10 text-center text-[15px] text-muted-foreground">No results</p>
            )}
            {filteredPackages.map((p) => (
              <Card key={p.id} className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[18px] font-semibold">{p.title}</p>
                    {p.popular && <Chip className="mt-2">Most Popular</Chip>}
                  </div>
                </div>
                <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                  {p.description}
                </p>
                <p className="mt-2 text-[13px] text-muted-foreground">
                  Includes:{" "}
                  {p.services
                    .map((id) => serviceById(id)?.title)
                    .filter(Boolean)
                    .join(", ")}
                </p>
                <p className="mt-1 text-[13px] font-medium text-primary">
                  Duration {p.duration} · Request quote
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    className="pressable min-h-11 flex-1 rounded-xl bg-soft text-[15px] font-semibold text-primary"
                    onClick={() => bookPackage(p.id)}
                  >
                    Book package
                  </button>
                  <button
                    type="button"
                    className="pressable min-h-11 flex-1 rounded-xl border-[0.5px] border-hairline text-[15px] font-semibold"
                    onClick={() => push("quote")}
                  >
                    Request quote
                  </button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </ScreenContainer>
  );
}
