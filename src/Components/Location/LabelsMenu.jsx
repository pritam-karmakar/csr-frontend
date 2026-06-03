import React, { Fragment, useState } from "react";
import labelsMenuImg from "../../assets/images/labels-menu/labels-menu.jpg";
import hybrid from "../../assets/images/labels-menu/hybrid.jpeg";
import satellite from "../../assets/images/labels-menu/satellite.png";
import terrain from "../../assets/images/labels-menu/terrain.jpeg";
import roadmap from "../../assets/images/labels-menu/roadmap.png";
import LabelsMenuIcon from "./LabelsMenuIcon";

function LabelsMenu({ setLayer, activeLayer }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenu = () => {
    setIsMenuOpen((prevState) => !prevState);
  };

  const handleLayer = (layerType) => {
    setLayer(layerType);
  };

  const labelsIconData = [
    {
      image: hybrid,
      title: "Hybrid",
      layerType: "hybrid",
    },
    {
      image: terrain,
      title: "Terrain",
      layerType: "terrain",
    },
    {
      image: labelsMenuImg,
      title: "Drone",
      layerType: "none",
    },
    {
      image: satellite,
      title: "Satellite",
      layerType: "satellite",
    },
    {
      image: roadmap,
      title: "Road Map",
      layerType: "roadmap",
    },
  ];

  return (
    <Fragment>
      <div className="d-flex">
        {/* main icon */}
        <div className="me-2" onClick={handleMenu}>
          <LabelsMenuIcon image={labelsMenuImg} title={"Labels"} />
        </div>

        {/* menu icons */}
        <div className={isMenuOpen ? "d-flex" : "d-none"}>
          {labelsIconData.map((icon, index) => (
            <LabelsMenuIcon
              key={index}
              image={icon.image}
              title={icon.title}
              onClick={() => handleLayer(icon.layerType)}
              activeLayer={activeLayer}
              className={
                activeLayer === icon.layerType ? "border-dark me-1" : "me-1"
              }
            />
          ))}
        </div>
      </div>
    </Fragment>
  );
}

export default LabelsMenu;
