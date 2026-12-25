import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/site";
import { ServiceCard } from "./ServiceCard";

export function Services() {
  return (
    <Section id="services" labelledBy="services-title" alt>
      <div className="reveal mb-12 grid gap-6 lg:grid-cols-[1fr_380px] lg:items-end lg:gap-20">
        <SectionHeading
          id="services-title"
          label={services.label}
          title={services.title}
          className="max-w-[640px]"
        />
        <p className="text-muted">{services.note}</p>
      </div>
      <ul className="reveal grid gap-5 md:grid-cols-2 xl:grid-cols-6">
        {services.items.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </ul>
    </Section>
  );
}
