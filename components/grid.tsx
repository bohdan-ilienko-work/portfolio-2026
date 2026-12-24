import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { TechStack } from "@/components/tech-stack";
import { gridItems } from "@/data";

export const Grid = () => {
  return (
    <section id="about">
      <BentoGrid>
        {gridItems.map((gridItem) => (
          <BentoGridItem key={gridItem.id} {...gridItem}>
            {gridItem.id === 3 && <TechStack />}
          </BentoGridItem>
        ))}
      </BentoGrid>
    </section>
  );
};
