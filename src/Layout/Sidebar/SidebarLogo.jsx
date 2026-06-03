import React, { useContext } from "react";
import { Grid, X } from "react-feather";
import { Link } from "react-router-dom";
import CustomizerContext from "../../Helper/Customizer";
import cubaimg from "../../assets/images/logo/logo.jpg";
import { Image } from "../../AbstractElements";
const SidebarLogo = () => {
  const { togglSidebar, setTogglSidebar } = useContext(CustomizerContext);

  return (
    <div style={{position: "relative"}}>
      <Link to={`${process.env.PUBLIC_URL}/dashboard`}>
        <Image
          attrImage={{
            className: "img-fluid for-light",
            src: cubaimg,
            alt: "",
          }}
        />
      </Link>
      <div className="close-btn" onClick={() => setTogglSidebar(!togglSidebar)}>
        <X />
      </div>
      <div
        className="toggle-sidebar"
        onClick={() => setTogglSidebar(!togglSidebar)}
      >
        <Grid className="status_toggle middle sidebar-toggle" />
      </div>
    </div>
  );
};

export default SidebarLogo;
