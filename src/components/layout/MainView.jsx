import { useEffect, useState } from "react";
import $ from "jquery";
import "jquery-scrollify";

import Section from "./Section";
import SectionsData from "../../constants/Sections";
import BubbleEffect from "../BubbleEffect";

// The full page: side navigation + snap-scrolling sections.
// Loaded lazily so the loading screen can appear before three.js & co. are downloaded.
function MainView() {
  const [activeSection, setActiveSection] = useState("about");
  // Sections whose 3D canvases keep animating. During a scroll this holds both the
  // section being left and the one arriving, so neither freezes mid-animation.
  const [animatedSections, setAnimatedSections] = useState(["about"]);

  useEffect(() => {
    const $navigateItems = $(".js--navigate-items");

    $navigateItems.on("click", ".js--navigate-link", (ev) => {
      ev.preventDefault();
      // Get the path from href (e.g., "/about" -> "about")
      const path = $(ev.currentTarget).attr("href").replace("/", "");
      $.scrollify.move("#" + path);
    });

    // Ease in AND out: gentler than the built-in "easeOutExpo", which starts abruptly
    $.easing.easeInOutCubic = (x, t, b, c, d) =>
      (t /= d / 2) < 1 ? (c / 2) * t * t * t + b : (c / 2) * ((t -= 2) * t * t + 2) + b;

    $.scrollify({
      section: ".js--scrollify",
      sectionName: "section-name", // allows named navigation
      updateHash: false, // URL is updated manually below (no hash)
      easing: "easeInOutCubic",
      scrollSpeed: 900,
      overflowScroll: true,
      before(index, sections) {
        const ref = sections[index].data("section-name");
        setActiveSection(ref);
        setAnimatedSections((prev) => (prev.includes(ref) ? prev : [...prev, ref]));

        // Update URL without hash using History API
        const newPath = ref === "about" ? "/" : `/${ref}`;
        window.history.replaceState(null, "", newPath);
      },
      after(index, sections) {
        // Scroll finished: only the section now on screen keeps animating
        setAnimatedSections([sections[index].data("section-name")]);
      },
      afterRender() {
        $("body").css("overflow-x", "hidden");

        // Deep linking on initial load (e.g. /contact): jump straight there instead of
        // visibly scrolling down from the top
        const initialPath = window.location.pathname.replace(/^\/|\/$/g, "");
        if (initialPath) {
          // Small delay to ensure the DOM is ready for scrollify movement
          setTimeout(() => {
            $.scrollify.instantMove("#" + initialPath);
          }, 300);
        }
      },
    });

    return () => {
      $navigateItems.off("click", ".js--navigate-link");
      $.scrollify.destroy();
    };
  }, []);

  return (
    <div className="app-container">
      <nav className="section-navigate js--navigate">
        <ul className="flex flex-col items-center section-navigate__items js--navigate-items">
          {SectionsData.map((section) => {
            const isActive = activeSection === section.name;
            return (
              <li key={section.name} className="section-navigate__item">
                <a
                  href={`/${section.name}`}
                  aria-label={section.panelSection}
                  className={`section-navigate__link js--navigate-link ${isActive ? "is--active" : ""}`}
                >
                  {isActive && <BubbleEffect isActive icon={section.icon} />}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
      <div>
        {SectionsData.map((section) => (
          <Section
            key={section.name}
            section={section}
            isActive={animatedSections.includes(section.name)}
          />
        ))}
      </div>
    </div>
  );
}

export default MainView;
