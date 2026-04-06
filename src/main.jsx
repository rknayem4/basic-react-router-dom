import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./Component/Home/Home.jsx";
import Mobiles from "./Component/Mobile/Mobiles.jsx";
import Cards from "./Component/Card/Cards.jsx";
import Laptops from "./Component/Laptops/Laptops.jsx";
import Users from "./Component/Users/Users.jsx";
import Posts from "./Component/Posts/Posts.jsx";
import UsersDetails from "./Component/Users/UsersDetails/UsersDetails.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      { index: true, Component: Home },
      { path: "mobiles", Component: Mobiles },
      { path: "cards", Component: Cards },
      { path: "laptops", Component: Laptops },
      {
        path: "users",
        loader: () => fetch("https://jsonplaceholder.typicode.com/users"),
        Component: Users,
      },
      {
        path: "posts",
        loader: () => fetch("https://jsonplaceholder.typicode.com/posts"),
        Component: Posts,
      },
      {
        path:'users/:usersId',
        loader: ({params})=> fetch(`https://jsonplaceholder.typicode.com/users/${params.usersId}`),
        Component: UsersDetails
      }
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Suspense fallback={<span>Loading......</span>}>
      <RouterProvider router={router}></RouterProvider>
    </Suspense>
  </StrictMode>,
);
