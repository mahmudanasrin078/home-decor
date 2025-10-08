import { createBrowserRouter } from "react-router";

import Home from "../Pages/Home";
import Products from "../Pages/Products";
import MainLayouts from "../Layouts/MainLayouts";
import ErrorPage from "../Pages/ErrorPage";
import Wishlist from "../Pages/Wishlist";
import ProductDetails from "../Pages/ProductDetails";

// named export
export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayouts />,
    //error dekhanor latest process
    errorElement: <ErrorPage></ErrorPage>,
    hydrateFallbackElement: <p>Loading....</p>,
    children: [
      {
        path: "/",
        element: <Home />,
        loader: () => fetch("../furnitureData.json"),
      },
      {
        path: "/products",
        element: <Products />,
      },
      {
        path: "/wishlist",
        element: <Wishlist />,
      },
      {
        path: "/product/:id",
        element: <ProductDetails />,
      },
    ],
  },
  //error dekhanor aager process

  //   {
  //     path: "*",
  //     element: <ErrorPage />,
  //   },
]);
