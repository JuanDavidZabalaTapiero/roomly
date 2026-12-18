import { Routes, Route } from "react-router";
import RequireAuth from "./components/auth/RequireAuth";

import Layout from "./components/layouts/Layout";
import NotFoundLayout from "./components/layouts/NotFoundLayout";
import DashboardLayout from "./components/layouts/DashboardLayout";
import UserLayout from "./components/layouts/UserLayout";

import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import NotFound from "./pages/NotFound";

import Dashboard from "./pages/admin/Dashboard";
import EditUserPage from "./pages/admin/EditUserPage";
import CreateRoomPage from "./pages/admin/CreateRoomPage";
import EditRoomPage from "./pages/admin/EditRoomPage";

import UserHome from "./pages/user/UserHome";
import AccountSettings from "./pages/user/AccountSettings";

function App() {
  return (
    <Routes>
      <Route element={<NotFoundLayout />}>
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      <Route element={<RequireAuth role="user" />}>
        <Route path="/app" element={<UserLayout />}>
          <Route index element={<UserHome />} />
          <Route path="config" element={<AccountSettings />} />
        </Route>
      </Route>

      <Route element={<RequireAuth role="admin" />}>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="users/:userId/edit" element={<EditUserPage />} />
          <Route path="rooms/new" element={<CreateRoomPage />} />
          <Route path="rooms/:roomId/edit" element={<EditRoomPage />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
