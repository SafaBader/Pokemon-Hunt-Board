import { createBrowserRouter, RouterProvider } from "react-router";
import RootLayout from "./layouts/RootLayout.jsx";
import ReadMe from "./components/ReadMe.jsx";
import TopBar from "./components/TopBar.jsx";

export default function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <RootLayout />,
      children: [
        { index: true, element: <ReadMe/> }, 
        { path: "pokemon", element: <TopBar /> },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}
