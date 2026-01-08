import { Provider } from "react-redux";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { store } from "./store/store";
import { Home } from "./pages/Home";
import { WatchPage } from "./components/WatchPage";
import Login from "./pages/Login";
import Unauthorized from "./pages/Unauthorized";
import NotFound from "./pages/NotFound";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { ROLES } from "./utils/roles";
import { UploadVideo } from "./pages/UploadVideo";
import { AdminDashboard } from "./pages/AdminDashboard";

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/watch" element={<WatchPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/unauthorized" element={<Unauthorized />} />

          {/* Routes protected for Creators and Admins only */}
          <Route element={<ProtectedRoute allowedRoles={[ROLES.Creator, ROLES.Admin]} />}>
            <Route path="/upload" element={<UploadVideo />} />
          </Route>

          {/* Routes restricted to Admin role only */}
          <Route element={<ProtectedRoute allowedRoles={[ROLES.Admin]} />}>
            <Route path="/admin" element={<AdminDashboard />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
