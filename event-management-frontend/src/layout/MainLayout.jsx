import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useLocation } from "react-router-dom";

function MainLayout({ children }) {
  const location = useLocation();

  // ❌ Hide footer only for /events
  const hideFooter = location.pathname === "/events";

  return (
    <>
      <Navbar />
      {children}
      {!hideFooter && <Footer />}
    </>
  );
}
const location = useLocation();
  const hideFooterRoutes = ['/profilePage']; // 🔥 add route here

  return (
    <>
      {children}
      {!hideFooterRoutes.includes(location.pathname) && <Footer />}
    </>
  );


export default MainLayout;