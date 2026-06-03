import React, { Fragment } from "react";
import { Col, Container, Row } from "reactstrap";
import { Link } from "react-router-dom";
import LoginTab from "../Auth/Tabs/LoginTab";
import { Image } from "../AbstractElements";
import imgg from "../assets/images/logo/logo.png";

const LoginSample = () => {
  return (
    <Fragment>
      <Container
        fluid={true}
        className="p-0 signin_container"
      >
        <Row className="mx-0">
          <Col xs="12" className="px-0">
            <div className="login-card auth-login">
              <div>
                <Link className="logo" to={`${process.env.PUBLIC_URL}/`}>
                  <Image
                    attrImage={{
                      src: `${imgg}`,
                      alt: "",
                      style: { width: "200px" },
                    }}
                  />
                </Link>
              </div>
              <div className="login-main1 login-tab1 login-main">
                <LoginTab selected="simpleLogin" />
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </Fragment>
  );
};

export default LoginSample;
