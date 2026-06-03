import React, { Fragment } from 'react';
import { Route, Routes } from 'react-router-dom';
import { routes } from './Routes';
import AppLayout from '../Layout/Layout';
import Project from '../Components/Project'


const LayoutRoutes = () => {

  return (
    <>
      <Routes>
        {routes.map(({ path, Component }, i) => (
          <Fragment key={i}>
          <Route element={<AppLayout />} key={i}>
            <Route path={path} element={Component} />
          </Route>
          </Fragment>
        ))}
        <Route element={<AppLayout />} >
          <Route path="project/:verticalId" element={<Project />} />
          <Route path="project/:verticalId/:projectId" element={<Project />} />
          <Route path="project/:verticalId/:projectId/:subProjectId" element={<Project />} />
        </Route>
      </Routes>
    </>                                                                                                                               
  );
};

export default LayoutRoutes;