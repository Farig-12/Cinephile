import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import NavBar from "./NavBar";
import "./App.css";
import Home from "./Home";
import SignIn from "./components/SignIn";
import SignUp from "./components/SignUp";
import MovieDetails from "./components/MovieDetails";
import SearchResults from "./components/SearchResults";
import UserDashboard from "./components/UserDashboard";
import AdminDashboard from "./components/AdminDashboard";
import Featured from "./Featured";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

const Trending = () => <h1>Trending Now</h1>;

const AppContent = () => {
  const location = useLocation();
  const hideNavbarPaths = ['/signin', '/signup'];
  const shouldShowNavbar = !hideNavbarPaths.includes(location.pathname);

  return (
    <>
      {shouldShowNavbar && <NavBar />}
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/SignUp" element={<SignUp/>}/>
        <Route path="/signin" element={<SignIn />} />
        <Route path="/featured" element={<Featured />} />
        <Route path="/trending" element={<Trending />} />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <UserDashboard />
          </ProtectedRoute>
        } />
        <Route path="/admin" element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        } />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/movie/:id" element={
          <ProtectedRoute>
            <MovieDetails />
          </ProtectedRoute>
        } />
      </Routes>
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;