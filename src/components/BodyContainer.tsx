import { useSelector } from "react-redux";
import type { RootState } from "../store/store";
import Sidebar from "./Sidebar";
import MainContainer from "./MainContainer";

const BodyContainer = () => {
  const isMenuOpen = useSelector((state: RootState) => state.app.isMenuOpen);

  return (
    <div className="flex">
      <Sidebar />
      <div className={`flex-1 transition-all duration-300 ${isMenuOpen ? "" : "ml-0"}`}>
        <MainContainer />
      </div>
    </div>
  );
};

export default BodyContainer;
