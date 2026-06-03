import React, { Fragment, useState } from "react";
import {
  Card,
  CardImg,
  CardImgOverlay,
  CardText,
  CardBody,
} from "reactstrap";

function LabelsMenuIcon({ image, title, onClick, className }) {

  // const [isHovered, setIsHovered] = useState(false);

  // const handleMouseEnter = () => {
  //   setIsHovered(true);
  // };

  // const handleMouseLeave = () => {
  //   setIsHovered(false);
  // };

  return (
    <Fragment>
      <Card
        className={`border border-3 rounded rounded-3 m-0 overflow-hidden ${className} user-select-none`}
        color="light"
        outline
        style={{
          width: "80px",
          height: "80px",
          // scale: isHovered ? "1.2" : "1",
          // zIndex: isHovered ? 1000 : 1,
        }}
        onClick={onClick}
        // onMouseEnter={handleMouseEnter}
        // onMouseLeave={handleMouseLeave}
      >
        <CardImg
          alt="Card image cap"
          src={image}
          style={{
            height: "100%",
            width: "100%",
            objectFit: "fill",
          }}
          top
        />
        <CardImgOverlay className="m-0 p-0 d-flex justify-content-center align-items-end">
          <CardBody
            className="p-0"
            style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          >
            <CardText className="text-white text-center">{title}</CardText>
          </CardBody>
        </CardImgOverlay>
      </Card>
    </Fragment>
  );
}

export default LabelsMenuIcon;
