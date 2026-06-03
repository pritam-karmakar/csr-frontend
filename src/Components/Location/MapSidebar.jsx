import React, { useEffect, useState } from "react";
import { Button, Collapse, Nav, NavItem, NavLink, Spinner } from "reactstrap";
import {
  Award,
  Book,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  DollarSign,
  HardDrive,
  Heart,
  Users,
  Sun,
} from "react-feather";
import SimpleBar from "simplebar-react";
import * as FaIcons from "react-icons/fa";

const MenuIcons = [
  <Book />,
  <Heart />,
  <Award />,
  <DollarSign />,
  <Users />,
  <HardDrive />,
  <BookOpen />,
  <Sun />,
];

const IconComponent = ({ iconName, color }) => {
  const SelectedIcon = FaIcons[iconName];
  if (!SelectedIcon || iconName == null) {
    return <FaIcons.FaAccessibleIcon size={21} style={{ color: color }} />;
  } else {
    return <SelectedIcon size={21} style={{ color: color }} />;
  }
};

const iconColor = [
  "#FF6B47",
  "#FFD366",
  "#85FF47",
  "#47FF6E",
  "#47FFF0",
  "#477FFF",
  "#7847FF",
  "#FF47E8",
  "#FF478D",
  "#FFD147",
];

const MapSidebar = ({
  verticalsData,
  isLoading,
  refetchData,
  activeProjectId,
  setActiveProjectId,
  activeVertical,
  setActiveVertical,
  setActiveProjectSlug,
  clearShapes,
  setActiveVerticalMarker,
}) => {
  const [isOpen, setIsOpen] = useState(true);
  const [openVertical, setOpenVertical] = useState(null);

  const toggleSidebar = () => setIsOpen(!isOpen);

  const toggleVertical = (vertical) => {
    setOpenVertical((prevOpenVertical) =>
      prevOpenVertical === vertical.verticalId ? null : vertical.verticalId
    );
    setActiveVertical(vertical);
  };

  useEffect(() => {
    if (
      verticalsData &&
      verticalsData.length > 0 &&
      verticalsData[0].projects &&
      verticalsData[0].projects.length > 0
    ) {
      refetchData(verticalsData[0].projects[0], verticalsData[0]);
      setActiveProjectId(verticalsData[0].projects[0].projectId);
      setActiveProjectSlug(verticalsData[0].projects[0].projectSlug);
      setActiveVertical(verticalsData[0]);
      setOpenVertical(verticalsData[0].verticalId);
    }
  }, [verticalsData]);

  const handleMenuClick = (project, vertical) => {
    setActiveVerticalMarker(vertical.verticalId - 1);
    setActiveProjectId(project.projectId);
    setActiveProjectSlug(project.projectSlug);
    clearShapes();
    refetchData(project, vertical);
  };

  return (
    <div className="position-relative" style={{ height: "100vh" }}>
      <Button
        color="outline-light"
        size="sm"
        onClick={toggleSidebar}
        style={{
          position: "absolute",
          top: "50%",
          left: isOpen ? 280 : 0,
          transform: "translateY(-50%)",
          zIndex: 1050,
          borderRadius: "0 8px 8px 0",
          transition: "left 0.3s ease",
          boxShadow: "0 2px 6px rgba(0, 0, 0, 0.2)",
          backgroundColor: "white",
          color: "black",
          border: "1px solid #ddd",
        }}
        title="Verticals Menu"
      >
        {isOpen ? <ChevronLeft /> : <ChevronRight />}
      </Button>

      <div
        className="bg-white text-black shadow-lg"
        style={{
          width: "280px",
          height: "100%",
          transition: "all 0.3s ease",
          overflow: "hidden",
          position: "fixed",
          left: isOpen ? 0 : "-280px",
          boxShadow: "2px 0 8px rgba(0, 0, 0, 0.15)",
        }}
      >
        <div className="p-4">
          <h5
            className="text-center"
            style={{
              fontWeight: "600",
              borderBottom: "3px solid #78C14A",
              paddingBottom: "10px",
              color: "#0063A7",
            }}
          >
            Verticals Menu
          </h5>

          {isLoading ? (
            <div className="d-flex justify-content-center my-3">
              <Spinner color="dark" />
            </div>
          ) : (
            <SimpleBar style={{ maxHeight: "calc(100vh - 100px)" }}>
              <Nav vertical>
                {verticalsData &&
                  verticalsData.map((vertical, index) => (
                    <NavItem key={vertical.verticalId}>
                      <NavLink
                        href="#"
                        onClick={() => toggleVertical(vertical)}
                        className={`map-sidebar-navlink d-flex justify-content-between align-items-center ${
                          activeVertical.verticalId === vertical.verticalId
                            ? "active bg-white"
                            : ""
                        }`}
                        style={{
                          padding: "8px 12px",
                          margin: "4px 0",
                          backgroundColor:
                            activeVertical.verticalId === vertical.verticalId
                              ? "#3498db"
                              : "transparent",
                          color: "#000",
                          cursor: "pointer",
                          transition: "background-color 0.3s ease",
                        }}
                      >
                        <span>
                          {MenuIcons[index % MenuIcons.length]}{" "}
                          {vertical.verticalName}
                        </span>
                        <span>
                          {openVertical === vertical.verticalId ? (
                            <ChevronDown size={24} />
                          ) : (
                            <ChevronRight size={24} />
                          )}
                        </span>
                      </NavLink>

                      <Collapse isOpen={openVertical === vertical.verticalId}>
                        <Nav vertical className="ms-3">
                          {vertical.projects.map((project, id) => {
                            // const dotColor = projectColors[project.projectId];
                            return (
                              <NavItem key={project.projectId}>
                                <NavLink
                                  href="#"
                                  onClick={() =>
                                    handleMenuClick(project, vertical)
                                  }
                                  className={`map-sidebar-submenu d-flex align-items-center ${
                                    activeProjectId === project.projectId
                                      ? "fw-bold"
                                      : ""
                                  }`}
                                  style={{
                                    padding: "0.5rem 0.75rem",
                                    marginBottom: "4px",
                                    cursor: "pointer",
                                    transition: "background-color 0.3s ease",
                                    color: "#000",
                                  }}
                                >
                                  <span>
                                    {/* <span
                                      style={{
                                        width: "10px",
                                        height: "10px",
                                        borderRadius: "50%",
                                        marginRight: "10px",
                                        display: "inline-block",
                                        backgroundColor: dotColor,
                                      }}
                                    ></span> */}
                                    <IconComponent
                                      iconName={project.unique_icon}
                                      color={iconColor[id % 10]}
                                    />{" "}
                                    {project.projectName}
                                  </span>
                                </NavLink>
                              </NavItem>
                            );
                          })}
                        </Nav>
                      </Collapse>
                    </NavItem>
                  ))}
              </Nav>
            </SimpleBar>
          )}
        </div>
      </div>
    </div>
  );
};

export default MapSidebar;
