// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Hero from "./components/Hero/Hero";
import NavBar from "./components/NavBar/NavBar";
import RentalDeals from "./components/RentalDeals/RentalDeals";
import MasterLayout from "./components/MasterLayout/MasterLayout";
import NotFound from "./components/NotFound/NotFound";
import Home from "./components/Home/Home";
import Vehicles from "./components/Vehicles/Vehicles";
import CarDetails from './components/CarDetails/CarDetails';

function App() {
   let routes = createBrowserRouter([
      {
         path: "/",
         element: <MasterLayout />,
         errorElement: <NotFound />,
         children: [{ index: true, element: <Home /> },
            {path:'home',element:<Home/>,errorElement: <NotFound/>}
         ]
      },
            { path: "vehicles", element: <Vehicles />,errorElement: <NotFound />} ,
          
            {path:"vehicles/:id",element:<CarDetails/>,errorElement: <NotFound/>}
   ]);

   return (
      <>
         <RouterProvider router={routes}></RouterProvider>
      </>
   );
}

export default App;
