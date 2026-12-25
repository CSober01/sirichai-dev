import { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { ArticleSection } from "./components/ArticleSection";
import { Footer } from "./components/Footer";
import { HeroSection } from "./components/HeroSection";
import { NavBar } from "./components/NavBar";
import { MemberLayout } from "./components/MemberLayout";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ViewPostPage } from "./pages/ViewPostPage";
import { AdminWorkspace } from "./pages/AdminWorkspace";
import { ProfilePage } from "./pages/ProfilePage";
import { ResetPasswordPage } from "./pages/ResetPasswordPage";
import { Toaster } from "sonner";
import { LoginPage } from "./pages/LoginPage";
import { SignUpPage } from "./pages/SignUpPage";

const defaultProfile = { name: "Alex Morgan", username: "alexmorgan", email: "alex@example.com", bio: "", avatar: "" };
function readProfile() {
  try { return { ...defaultProfile, ...JSON.parse(localStorage.getItem("blog-profile") || "{}") }; }
  catch { return defaultProfile; }
}
function HomePage() { return <><HeroSection /><ArticleSection /></>; }

function App() {
  const { pathname } = useLocation();
  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");
  const [users, setUsers] = useState([]);
  const [profile, setProfile] = useState(readProfile);
  const [memberVisible, setMemberVisible] = useState(true);
  const addUser = (user) => setUsers((current) => [...current, user]);
  const saveProfile = (next) => {
    setProfile(next);
    try { localStorage.setItem("blog-profile", JSON.stringify(next)); } catch { /* Storage may be full. */ }
  };
  return <>
    {!isAdmin && <NavBar profile={profile} memberVisible={memberVisible} onLogout={() => setMemberVisible(false)} />}
    <Toaster position="bottom-right" richColors={!isAdmin} closeButton={isAdmin} offset={24} style={isAdmin ? { "--width": "min(640px, calc(100vw - 32px))" } : undefined} toastOptions={isAdmin ? { classNames: { toast: "admin-toast", success: "admin-toast-success", description: "admin-toast-description", closeButton: "admin-toast-close", icon: "admin-toast-icon" } } : undefined} />
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/post/:postId" element={<ViewPostPage />} />
      <Route path="/signup" element={<SignUpPage users={users} onSignUp={addUser} />} />
      <Route path="/login" element={<LoginPage users={users} onLogin={() => setMemberVisible(true)} />} />
      <Route element={<MemberLayout />}>
        <Route path="/profile" element={<ProfilePage profile={profile} onSave={saveProfile} />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />

      </Route>
      <Route path="/admin/*" element={<AdminWorkspace profile={profile} onSave={saveProfile} />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
    {!isAdmin && <Footer />}
  </>;
}
export default App;



