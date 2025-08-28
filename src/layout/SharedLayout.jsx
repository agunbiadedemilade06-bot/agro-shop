import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const SharedLayout = () => {
  return (
    <div>
      <Navbar />
          <main className="pt-20 lg:pt-24">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default SharedLayout;