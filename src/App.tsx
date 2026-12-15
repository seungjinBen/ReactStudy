import SideMenu from "./components/try/SideMenu";
import "./App.css";
import { Outlet } from "react-router-dom";

function App() {
  return (
    <div className="layout">
      <SideMenu />
      <Outlet />
    </div>
  );
}

export default App;
