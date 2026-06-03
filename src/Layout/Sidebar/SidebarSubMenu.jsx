import { useEffect, useState } from "react";
import { Href } from "../../Constant";
import { ActiveNavLinkUrl } from "../../Helper/ActioveNavUrl";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";

const SidebarSubMenu = ({ menu, className, setIsOpen, isOpen, level }) => {
  const [newMenu, setNewMenu] = useState([]);
  const { pathname } = useLocation();
  const [permittedMenu, setPermittedMenu] = useState([
    {
      roleId: 1,
      roleName: "ADMIN",
      moduleId: 1,
      moduleName: "Gallery",
      moduleSlug: "gallery",
      permissions: ["view", "add", "import", "export"],
    },
    {
      roleId: 1,
      roleName: "ADMIN",
      moduleId: 2,
      moduleName: "Project List",
      moduleSlug: "project-list",
      permissions: ["view", "add", "edit", "delete", "import", "export"],
    },
    {
      roleId: 1,
      roleName: "ADMIN",
      moduleId: 3,
      moduleName: "Verticals",
      moduleSlug: "project",
      permissions: ["view"],
    },
  ]);

  const filterMenuByPermissions = (menuList, permissions) => {
    return menuList
      .map((item) => {
        const matchedPermission = permissions.find(
          (perm) =>
            perm.moduleSlug &&
            item.slug &&
            item.slug.toLowerCase().includes(perm.moduleSlug.toLowerCase()) &&
            perm.permissions.includes("view")
        );

        // Recursively filter nested menu items if any
        if (item.menu && Array.isArray(item.menu)) {
          const filteredSubMenu = filterMenuByPermissions(
            item.menu,
            permissions
          );
          if (filteredSubMenu.length > 0) {
            return { ...item, menu: filteredSubMenu };
          }
        }

        // Only include top-level menu if a matching permission exists
        if (matchedPermission) {
          return item;
        }

        return null;
      })
      .filter(Boolean); // Remove null values
  };
  useEffect(() => {
    const newMenu = filterMenuByPermissions(menu, permittedMenu);
    setNewMenu(newMenu);
  }, [permittedMenu]);

  function shouldSetActive({ item }) {
    var returnValue = false;
    if (item?.url === pathname) {
      returnValue = true;
    }
    if (!returnValue && item?.menu) {
      item?.menu.every((subItem) => {
        returnValue = shouldSetActive({ item: subItem });
        return !returnValue;
      });
    }
    return returnValue;
  }

  // console.log(newMenu);
  

  useEffect(() => {
    menu.forEach((item) => {
      let gotValue = shouldSetActive({ item });
      if (gotValue) {
        let temp = isOpen;
        temp[level] = item.title;
        setIsOpen(temp);
      }
    });
  }, []);

  return (
    <ul className={`${className ? className : ""}`} style={{ paddingLeft: 0 }}>
      {menu.map((item, i) => (
        <li
          key={i}
          className={`${className ? "" : "sidebar-link sidebar-title"}  ${
            (item.menu
              ? item.menu
                  .map((innerItem) => ActiveNavLinkUrl(innerItem.url))
                  .includes(true)
              : ActiveNavLinkUrl(item.url)) || isOpen[level] === item.title
              ? "active"
              : ""
          } ${item.color ? item.color : ""}`}
        >
          <Link
            className={`${className ? "" : "sidebar-link sidebar-title"}  ${
              (item.menu
                ? item.menu
                    .map((innerItem) => ActiveNavLinkUrl(innerItem.url))
                    .includes(true)
                : ActiveNavLinkUrl(item.url)) || isOpen[level] === item.title
                ? "active"
                : ""
            } text-decoration-none`}
            to={item.url ? item.url : Href}
            onClick={() => {
              const temp = isOpen;
              temp[level] = item.title !== temp[level] && item.title;
              setIsOpen(temp);
            }}
          >
            {item.icon ? item.icon : ""}
            <span className={`${item.class ? item.class : ""}`}>
              {item.title}
            </span>
            {item.menu && (
              <div className="according-menu">
                <i className="fa fa-angle-right"></i>
              </div>
            )}
          </Link>
          {item.menu && (
            <SidebarSubMenu
              menu={item.menu}
              isOpen={isOpen}
              setIsOpen={setIsOpen}
              level={level + 1}
              className="sidebar-submenu "
            />
          )}
        </li>
      ))}
    </ul>
  );
};

export default SidebarSubMenu;
