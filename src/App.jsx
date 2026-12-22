import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { ArticleSection } from "./components/ArticleSection";
import { Footer } from "./components/Footer";
import { HeroSection } from "./components/HeroSection";
import { NavBar } from "./components/NavBar";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ViewPostPage } from "./pages/ViewPostPage";
import { Toaster } from "sonner";
import { LoginPage } from "./pages/LoginPage";
import { SignUpPage } from "./pages/SignUpPage";

function HomePage() {
  return (
    <>
      <HeroSection />
      <ArticleSection />
    </>
  );
}

function App() {
  const [users, setUsers] = useState([]);

  const addUser = (user) => {
    setUsers((currentUsers) => [...currentUsers, user]);
  };

  return (
    <>
      <NavBar />
      <Toaster position="top-right" richColors />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/post/:postId" element={<ViewPostPage />} />
        <Route
          path="/signup"
          element={<SignUpPage users={users} onSignUp={addUser} />}
        />
        <Route path="/login" element={<LoginPage users={users} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
