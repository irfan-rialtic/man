import { Suspense } from "react";
import Pages from "../../constants/Pages";

function Section({ section, isActive }) {
  const Component = section.component;

  return (
    <section
      className={`section__${section.name} is--scrolled js--scrollify sticky top-0 fullHeight`}
      data-section-name={section.name}
    >
      <div className="absolute w-full h-full bg-black">
        <Suspense fallback={<div className="h-full w-full bg-black" />}>
          <Pages.GalaxyAnimation isActive={isActive} />
        </Suspense>
      </div>
      <div
        className={`section-content ${isActive ? "is-active" : ""} ${section.name === "about" ? "absolute" : ""} w-full top-0 left-0 p-4`}
      >
        <Suspense
          fallback={
            <div className="flex items-center justify-center h-screen">
              <div className="text-white text-xl">Loading...</div>
            </div>
          }
        >
          <Component isActive={isActive} />
        </Suspense>
      </div>
    </section>
  );
}

export default Section;
