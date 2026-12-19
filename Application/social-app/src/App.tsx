import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { ToastContainer } from "react-toastify";
import Layout from "./components/layout/Layout";
import Home from "./features/Home/Home";
import Profile from "./features/profile/Profile";
import Feed from "./features/feed/Feed";
import AuthPage from "./features/auth/AuthPage";
import Notifications from "./features/notifications/Notifications";
import { CounterProvider } from "./components/context/CounterContext";
import PostDetails from "./features/posts/PostDetails";
import { ProtectedRoute } from "./components/guards/Guards";
import MyPosts from "./features/myPosts";
const queryClient = new QueryClient();

const routes = createBrowserRouter([
{ path: "/", element: <AuthPage /> },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <Layout />,
        children: [
          { path: "home", element: <Home /> },
          { path: "profile", element: <Profile /> },
          { path: 'profile/:id', element: <Profile /> },
          { path: "feed", element: <Feed /> },
          { path: "notifications", element: <Notifications /> },
          { path: "posts/:id", element: <PostDetails /> },
          { path: "my-posts/", element: <MyPosts /> },
        ],
        
      },
    ],
  },
]);
export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ReactQueryDevtools initialIsOpen={false} />
      <CounterProvider>
        <ToastContainer />
        <RouterProvider router={routes} />
      </CounterProvider>
    </QueryClientProvider>
  );
}