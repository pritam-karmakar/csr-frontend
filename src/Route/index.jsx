import React from "react";
import { Suspense, useState } from "react";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import Loader from "../Layout/Loader";
import LayoutRoutes from "../Route/LayoutRoutes";
import Signin from "../Auth/Signin";
import PrivateRoute from "./PrivateRoute";
import DynamicTitle from "../utils/DynamicTitle";
import { HelmetProvider } from "react-helmet-async";

const Routers = () => {
  const [authenticated, setAuthenticated] = useState(
    localStorage.getItem("login")
  );

  return (
    <HelmetProvider>
      <BrowserRouter basename={"/"}>
        <>
          <Suspense fallback={<Loader />}>
            <DynamicTitle />
            <Routes>
              <Route path={"/"} element={<PrivateRoute />}>
                {authenticated ? (
                  <>
                    <Route
                      exact
                      path={`${process.env.PUBLIC_URL}`}
                      element={
                        <Navigate to={`${process.env.PUBLIC_URL}/dashboard`} />
                      }
                    />
                    <Route
                      exact
                      path={`/`}
                      element={
                        <Navigate to={`${process.env.PUBLIC_URL}/dashboard`} />
                      }
                    />
                  </>
                ) : (
                  ""
                )}
                <Route path={`/*`} element={<LayoutRoutes />} />
              </Route>
              <Route
                exact
                path={`${process.env.PUBLIC_URL}/login`}
                element={<Signin />}
              />
            </Routes>
          </Suspense>
        </>
      </BrowserRouter>
    </HelmetProvider>
  );
};

export default Routers;
