import React from "react";
import { Link } from "react-router-dom";
import { Col, Row, Container, Card } from "reactstrap";
import {
  Aperture,
  Activity,
  Airplay,
  Anchor,
  Award,
  Bell,
  Camera,
  Cloud,
  Compass,
  Edit,
  Eye,
  Film,
  Folder,
  Gift,
  Heart,
  Home,
  Layers,
  Monitor,
  Music,
  Package,
  PieChart,
  Shield,
  ShoppingCart,
  Star,
  Truck,
  User,
  Wifi,
} from "react-feather";
import * as FaIcons from 'react-icons/fa';

const IconComponent = ({ iconName }) => {
 
  
  // Access the icon dynamically using the iconName prop


  // let SelectedIcon = FaIcons['FaAccessibleIcon'];
  const SelectedIcon = FaIcons[iconName];
  console.log("icon",SelectedIcon);
  // Handle cases where the icon doesn't exist
  if (!SelectedIcon || iconName == null) {
    return <FaIcons.FaAccessibleIcon/>;
  }else{
    return <SelectedIcon size={21}/>;
  }

 
};

const ProjectBlock = ({ project, linkPrefix, index,uniqueIcon }) => {
  const { projectSlug, projectName, description,unique_icon } = project;

  const colors = [
    {
      background: "linear-gradient(180deg, #d8b5fd 10%, #bc83f8 0%)",
      text: "#ffffff",
    },
    {
      background: "linear-gradient(180deg, #feb048 10%, #ff9f1c 0%)",
      text: "#ffffff",
    },
    {
      background: "linear-gradient(180deg, #bcc6f9 10%, #4460f0 0%)",
      text: "#ffffff",
    },
    {
      background: "linear-gradient(180deg, #F5B3B1 10%, #FF6B6B 0%)",
      text: "#ffffff",
    },
    {
      background: "linear-gradient(180deg, #85D5D4 10%, #3ABCB4 0%)",
      text: "#ffffff",
    },
    {
      background: "linear-gradient(180deg, #B2FBD1 10%, #2CCC6F 0%)",
      text: "#ffffff",
    },
    {
      background: "linear-gradient(180deg, #D9FFE2 10%, #4CAF81 0%)",
      text: "#ffffff",
    },
    {
      background: "linear-gradient(180deg, #FFE1F0 10%, #FF69B4 0%)",
      text: "#ffffff",
    },
    {
      background: "linear-gradient(180deg, #E1D3FB 10%, #7848F4 0%)",
      text: "#ffffff",
    },    
  ];

  const icons = [
    Aperture,
    Activity,
    Airplay,
    Anchor,
    Award,
    Bell,
    Camera,
    Cloud,
    Compass,
    Edit,
    Eye,
    Film,
    Folder,
    Gift,
    Heart,
    Home,
    Layers,
    Monitor,
    Music,
    Package,
    PieChart,
    Shield,
    ShoppingCart,
    Star,
    Truck,
    User,
    Wifi,
  ];
  const randomColor = colors[index % colors.length];
  // const IconComponent = icons[index % icons.length];
// console.log(unique_icon);

  return (
    <Col lg={4} md={6} sm={12} className="mb-4">
      <Link
        to={`${linkPrefix}/${projectSlug}`}
        className="text-decoration-none"
      >
        <div
          className="project-block h-100 p-4 shadow overflow-hidden position-relative"
          style={{
            background: randomColor.background,
            color: randomColor.text,
            borderTopLeftRadius: "1.25rem",
            borderBottomRightRadius: "1.25rem",
            transition:
              "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.07)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          <h5 className="font-weight-bold text-capitalize mb-2 d-flex justify-content-between align-items-center">
            {projectName}
            <div
              className="icon"
              style={{
                marginBottom: "10px",
                padding: "8px",
                borderRadius: "12px",
                backdropFilter: "blur(10px)",
                backgroundColor: "rgba(255, 255, 255, 0.2)",
                // boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                // border: "1px solid rgba(255, 255, 255, 0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
            {/* <FaIcons/> */}
            <IconComponent iconName={unique_icon} />
              {/* <IconComponent /> */}
            </div>
          </h5>
          <p className="mb-3" style={{ color: randomColor.text }}>
            {description}
          </p>
          <div>
            <button
              className="btn btn-outline-success btn-sm"
              style={{ borderColor: randomColor.text, color: randomColor.text }}
            >
              Explore Project
            </button>
          </div>
        </div>
      </Link>
    </Col>
  );
};

const ProjectLanding = ({ projects, title, linkPrefix,uniqueIcon }) => {
  return (
    <Container>
      <Card className="p-5">
        <Row>
          {projects.map((project, index) => (
            <ProjectBlock
              key={project.projectId}
              project={project}
              linkPrefix={linkPrefix}
              index={index}
              uniqueIcon={uniqueIcon}
            />
          ))}
        </Row>
      </Card>
    </Container>
  );
};

export default ProjectLanding;
