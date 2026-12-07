import ReactDOM from "react-dom/client";
import App from "./App";
import AboutPage from "./About/AboutPage";
import { createBrowserRouter, RouterProvider } from "react-router";
import DownloadPage from "./Download/DownloadPage";
import ProductPage from "./Products/ProductPage";
import DetailsPage from "./Details/DetailsPage";
import { ApiData } from "./Data/ApiData";
import CartPage from "./Cart/CartPage";
import { CartProvider } from "react-use-cart";

const ahmed = createBrowserRouter(
    [
        {
            path: "/",
            element: <App/>

        },
        {
            path: "about",
            element: <AboutPage/>

        },
        {
            path: "download",
            element: <DownloadPage/>

        },
        {
            path: "product",
            element: <ProductPage/>

        },
        {
            path: "details/:id",
            element: <DetailsPage/>

        },
        {
            path: "cart",
            element: <CartPage/>

        },


    ]
 );

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
<ApiData>
<RouterProvider router={ahmed} />
    </ApiData>
);
