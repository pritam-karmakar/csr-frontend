import React, { Fragment } from "react";
import { Container, Row, Col } from "reactstrap";
import { Link, useLocation } from "react-router-dom";
import H3 from "../Headings/H3Element";
import { Home } from "react-feather";

const Breadcrumbs = (props) => {
  const location = useLocation();
  const pathSegments = location.pathname.split("/").filter(Boolean);

  const isProjectRoute = (() => {
    const projectIndex = pathSegments.indexOf("project");
    return projectIndex !== -1 && pathSegments.length === projectIndex + 3;
  })();

  return (
    <Fragment>
      <Container fluid={true}>
        <div className="page-title pb-3">
          <Row>
            <Col sm="6">
              <H3>
                {isProjectRoute
                  ? props.mainTitle.replaceAll("_", " ").toUpperCase()
                  : props.mainTitle.replaceAll("_", " ")}
              </H3>
            </Col>
            <Col sm="6">
              <ol className="breadcrumb">
                <li className="breadcrumb-item">
                  <Link to={`${process.env.PUBLIC_URL}/dashboard`}>
                    <Home />
                  </Link>
                </li>
                <li className="breadcrumb-item">{props.parent}</li>
                {props.subParent ? (
                  <li className="breadcrumb-item">{props.subParent}</li>
                ) : (
                  ""
                )}
                {props.grandParent ? (
                  <li className="breadcrumb-item">{props.grandParent}</li>
                ) : (
                  ""
                )}
                <li className="breadcrumb-item active">{props.title}</li>
              </ol>
            </Col>
          </Row>
        </div>
      </Container>
    </Fragment>
  );
};

export default Breadcrumbs;
