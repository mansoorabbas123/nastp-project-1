import { Outlet } from "react-router-dom";
import { Footer } from "./common/Footer";
import { Navbar } from "./common/Navbar";


export function Layout({children}) {
  return <div className="container">
     <Navbar />
       <Outlet />
     <Footer />
  </div>
}