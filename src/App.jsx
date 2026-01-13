import { Route, Routes, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import Header from "./components/Header";
import routes from "./routes/route";
import Footer from "./components/Footer";
import NewsLetterSection from "./components/utils/NewsLetterSection";
import BackToTop from "./components/utils/BackToTop";
import MainLoader from "./components/loaderAndSkeletons/MainLoader";

function App() {
  const location = useLocation();
const [loading, setLoading] = useState(true); // start true for first load

useEffect(() => {
  // whenever route changes, trigger loading
  setLoading(true);
  // wait for next paint — ensures loader hides right after render completes
  const handle = requestAnimationFrame(() => setLoading(false));

  return () => cancelAnimationFrame(handle);
}, [location.pathname]);

  // 👇 Define all the paths where you want to hide layout
  const hideLayoutRoutes = ["/dec-plans-list","/checkout", "/student-plans-list"];

  const shouldHideLayout = hideLayoutRoutes.includes(location.pathname);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return (
    <>
    {loading && <MainLoader/>}
      {!shouldHideLayout && <Header />}
      <Routes>
        {routes.map((route, index) => (
          <Route key={index} path={route.path} element={route.element} />
        ))}
      </Routes>
      {!shouldHideLayout && <NewsLetterSection />}
      {!shouldHideLayout && <Footer />}
      {!shouldHideLayout && <BackToTop />}
   
    </>
  );
}

export default App;
