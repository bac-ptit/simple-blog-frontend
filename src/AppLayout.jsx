import { Link, Outlet, createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./Home";
import PostLists from "./PostLists";
import Post from "./Post";
import Login from "./Login";
import Stats from "./Stats";
import NewPost from "./NewPost";
import ProtectedRoute from "./ProtectedRoute";
import { useState } from "react";
import Posts from "./Posts";
import NoMatch from "./NoMatch";
import About from "./About";

export default function AppLayout() {
  const [user, setUser] = useState(null);
  const logOut = () => setUser(null);

  const rootElement = (
    <>
      <nav style={{ margin: 10 }}>
        <Link to="/" style={{ padding: 5 }}>
          Home
        </Link>
        <Link to="/posts" style={{ padding: 5 }}>
          Posts
        </Link>
        <Link to="/about" style={{ padding: 5 }}>
          About
        </Link>
        <span> | </span>

        {user && (
          <Link to="/stats" style={{ padding: 5 }}>
            Stats
          </Link>
        )}
        {user && (
          <Link to="/newpost" style={{ padding: 5 }}>
            New Post
          </Link>
        )}

        {!user && (
          <Link to="/login" style={{ padding: 5 }}>
            Login
          </Link>
        )}
        {user && (
          <span onClick={logOut} style={{ padding: 5, cursor: "pointer" }}>
            Logout
          </span>
        )}
      </nav>

      <Outlet />
    </>
  );

  const router = createBrowserRouter([
    {
      path: "/",
      element: rootElement,
      children: [
        { index: true, element: <Home /> },
        {
          path: "posts",
          element: <Posts />,
          children: [
            { index: true, element: <PostLists /> },
            { path: ":slug", element: <Post /> },
          ],
        },
        { path: "about", element: <About /> },
        { path: "login", element: <Login onLogin={setUser} /> },
        {
          path: "stats",
          element: (
            <ProtectedRoute user={user}>
              <Stats />
            </ProtectedRoute>
          ),
        },
        {
          path: "newpost",
          element: (
            <ProtectedRoute user={user}>
              <NewPost />
            </ProtectedRoute>
          ),
        },
        { path: "*", element: <NoMatch /> },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}