import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Body from "./components/routes/Body";
import About from "./components/routes/About";
import Layout from "./components/routes/Layout";
import RestaurantMenu from "./components/RestaurantMenu";
import { lazy, Suspense, useEffect, useState } from "react";
import UserContext from "./components/utils/UserContext";
import { Provider } from "react-redux";
import store from "./components/redux/store";
import Cart from "./components/routes/Cart";

function App() {
  const Contact = lazy(() => import("./components/routes/Contact"));

  const [userName, setUsername] = useState("")

  const fetchUserData = () => {
    const data = {
      name: "Piyush Joshi"
    }
    setUsername(data.name)
  }

  useEffect(() => {
    fetchUserData()
  }, []);

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Body />,
        },
        {
          path: "/about",
          element: <About name="Piyush Joshi" age="24" />,
        },
        {
          path: "/contact",
          element: (
            <Suspense fallback={<div>Loading...</div>}>
              <Contact />
            </Suspense>
          ),
        },
        {
          path: "/restaurant/:resId",
          element: <RestaurantMenu />,
        },
        {
          path: "/cart",
          element: <Cart />,
        },
      ],
    },
  ]);
  return (
    <>
      <Provider store={store}>
        <UserContext.Provider value={{loggedInUser: userName, setUsername}}>
          <RouterProvider router={router} />
        </UserContext.Provider>
      </Provider>
    </>
  );
}

export default App;
