import { Outlet } from "react-router";
import "./App.css";
import Footer from "./Component/Footer/Footer";
import Home from "./Component/Home/Home";
import NavBer from "./Component/NavBer/NavBer";

function App() {
  return (
    <>
      <NavBer></NavBer>
      <Outlet>
        <Home></Home>
      </Outlet>
      <Footer></Footer>
    </>
  );
}

export default App;
