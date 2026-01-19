import React from "react";

/**
 * React Router components:
 * Routes  → container for all routes
 * Route   → defines a single route
 * Navigate → used for redirects
 */
import { Routes, Route, Navigate } from "react-router-dom";

import NavBar from "./components/Navbar";
import BlogIndex from "./pages/BlogIndex";
import Post from "./pages/Post";
import LoginPage from "./pages/LoginPage";
import AdminPage from "./pages/AdminPage";
import RequireAuth from "./routes/RequireAuth";

export default function App(): JSX.Element {
  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: 16 }}>
      {/* Navigation bar shown on every page */}
      <NavBar />

      <main>
        <Routes>
          {/* Redirect "/" → "/blog" */}
          <Route path="/" element={<Navigate to="/blog" replace />} />

          {/* Public blog list */}
          <Route path="/blog" element={<BlogIndex />} />

          {/* Dynamic route using URL parameter :slug */}
          <Route path="/blog/:slug" element={<Post />} />

          {/* Login page */}
          <Route path="/login" element={<LoginPage />} />

          {/* Protected admin route */}
          <Route
            path="/admin"
            element={
              <RequireAuth>
                <AdminPage />
              </RequireAuth>
            }
          />

          {/* Catch-all route for unknown URLs */}
          <Route path="*" element={<div>Page not found</div>} />
        </Routes>
      </main>
    </div>
  );
}
