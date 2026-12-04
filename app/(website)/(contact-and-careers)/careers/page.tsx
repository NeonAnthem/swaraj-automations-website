import CareersPageSection from "@/components/cards/careers-page";
import { Section } from "@/components/features/section/index.section";

export default function CareersPage() {
  return (
    <>
      <Section spacing={"none"} className={""}>
        <CareersPageSection />
      </Section>
    </>
  );
}
