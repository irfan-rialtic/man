import { lazy, Suspense, useEffect } from "react";
import { Atom } from "react-loading-indicators";

import "./App.css";
import { useLoader } from "./contexts/LoaderContext";

// Heavy parts (three.js, drei, lottie, page content) live in separate chunks,
// so this file + the spinner are all that's needed for the first paint.
const loadMainView = () => import("./components/layout/MainView");
const MainView = lazy(loadMainView);
const Preloader = lazy(() => import("./components/layout/PreLoader"));

const LoadingScreen = () => (
  <div className="flex items-center justify-center h-screen bg-black">
    <Atom
      color={["#b53939", "#7739b5", "#2e55d7ff", "#bba122ff"]}
      size="large"
      text="Loading..."
      textColor="#ffffff"
    />
  </div>
);

function App() {
  const { isLoaded } = useLoader(); // centralized loader state

  // Start downloading the main view while the loading screen is showing
  useEffect(() => {
    loadMainView();
  }, []);

  if (!isLoaded) {
    return (
      <>
        {/* Preload 3D assets */}
        <Suspense fallback={null}>
          <Preloader />
        </Suspense>
        <LoadingScreen />
      </>
    );
  }

  return (
    <Suspense fallback={<LoadingScreen />}>
      <MainView />
    </Suspense>
  );
}

export default App;
