import React, { useEffect, useRef, useState } from "react";
import * as Icons from "react-icons/fa";
import { Input, Tooltip } from "reactstrap";
const IconComponent = ({ iconName }) => {
 
  
  // Access the icon dynamically using the iconName prop


  // let SelectedIcon = FaIcons['FaAccessibleIcon'];
  const SelectedIcon = Icons[iconName];
  console.log("icon",SelectedIcon);
  // Handle cases where the icon doesn't exist
  if (!SelectedIcon || iconName == null) {
    return <Icons.FaAccessibleIcon/>;
  }else{
    return <SelectedIcon size={21}/>;
  }

 
};
const CustomDropdownWithIcons = ({ setFieldValue,iconValue }) => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [tooltipOpen, setTooltipOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef(null);

  const iconArray = Object.keys(Icons)
    .filter((key) => typeof Icons[key] === "function")
    .map((key) => ({
      value: key,
      icon: React.createElement(Icons[key], { size: 21 }),
    }));

  const filteredOptions = iconArray.filter((icon) =>
    icon.value.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleTooltip = () => setTooltipOpen(!tooltipOpen);

  useEffect(() => {
    if(iconValue){
      setFieldValue('unique_icon',iconValue)
    }
  
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleOptionClick = (option) => {
    setSelectedOption(option);
    setFieldValue("unique_icon", option.value);
    setIsOpen(false);
    setSearchTerm("");
  };

  return (
    <div ref={dropdownRef} style={{ cursor: "pointer" }}>
      {/* Button to open the dropdown */}
      <div
        id="iconButtonTooltip"
        className="d-flex justify-content-center align-items-center border px-3 py-2 cursor-pointer"
        style={{ maxWidth: "60px", borderRadius: "7px" }}
        onClick={() => setIsOpen(!isOpen)}
      >
        {selectedOption ? selectedOption.icon : <IconComponent iconName={iconValue}/>}
      </div>
      <Tooltip
        isOpen={tooltipOpen}
        target="iconButtonTooltip"
        toggle={toggleTooltip}
        placement="bottom"
        style={{
          backgroundColor: "#000000",
          color: "#fff",
          padding: "8px 12px",
          border: "1px solid #ccc",
        }}
      >
        Click to select an icon
      </Tooltip>
      {/* Dropdown container */}
      {isOpen && (
        <div
          className="position-absolute mt-2 w-100 bg-white shadow rounded "
          style={{
            maxHeight: "300px",
            maxWidth: "300px",
            overflow: "hidden",
            zIndex: 1000,
            border: "1px solid #F1F1F1",
          }}
        >
          {/* Fixed Search Input */}
          <div className="p-2" style={{ borderBottom: "1px solid #f1f1f1" }}>
            <Input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search icons..."
              className="custom-inputs"
            />
          </div>

          {/* Scrollable Icons Grid */}
          <div
            className="icon-modal d-grid gap-2 position-relative"
            style={{
              gridTemplateColumns: "repeat(auto-fit, minmax(40px, 1fr))",
              maxHeight: "250px",
              overflowY: "auto",
              borderBottom: "5px solid white",
            }}
          >
            {filteredOptions.length ? (
              filteredOptions.map((option) => (
                <div
                  key={option.value}
                  className={`icon-container d-flex justify-content-center align-items-center rounded-circle cursor-pointer ${
                    selectedOption?.value === option.value ? "bg-info" : ""
                  }`}
                  onClick={() => handleOptionClick(option)}
                >
                  {option.icon || <div>Invalid Icon</div>}{" "}
                </div>
              ))
            ) : (
              <div className="text-center">No Icons found!</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomDropdownWithIcons;
