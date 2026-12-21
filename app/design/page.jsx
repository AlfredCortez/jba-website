import { Suspense } from "react";
import DesignStudioFromLink, { DesignStudio } from "@/components/DesignStudio";
import { PageHeader } from "@/components/Layout";

export const metadata = {
  title: "Design your shade",
  description:
    "Try canopy types, finishes, fabrics and sizes on a drawn building, then add the design to your quote request.",
};

export default function DesignPage() {
  return (
    <>
      <PageHeader
        title="Design your canopy or awning"
        intro="Try the main choices here. We'll confirm real sizes, colors and mounting when we measure."
      />
      <section className="section">
        {/* The address is only known in the browser, so the built page holds the default design. */}
        <Suspense fallback={<DesignStudio />}>
          <DesignStudioFromLink />
        </Suspense>
      </section>
    </>
  );
}
