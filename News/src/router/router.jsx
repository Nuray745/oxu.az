import { createBrowserRouter, createRoutesFromElements, Route } from "react-router";
import PublicPage from "../layouts/PublicPage";
import Home from "../pages/Home";
import Details from "../pages/Details";
import Login from "../pages/Login";
import AuthLayouts from "../layouts/AuthLayouts";
import Registerlogin from "../pages/registerlogin";

export const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/" element={<PublicPage />}>
        <Route index element={<Home />} />
        <Route path="details/:id" element={<Details />} />
      </Route>
      <Route path="/auth" element={<AuthLayouts />}>
        <Route index element={<Login />} /> 
        <Route path="register" element={<Registerlogin />} />
      </Route>
    </>
  )
);