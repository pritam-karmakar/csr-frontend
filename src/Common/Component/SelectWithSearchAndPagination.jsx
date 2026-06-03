import React, { useState, useEffect, useRef } from "react";
import {
  Dropdown,
  DropdownToggle,
  DropdownMenu,
  Input,
  Pagination,
  PaginationItem,
  PaginationLink,
} from "reactstrap";

const SelectWithSearchAndPagination = ({
  location,
  options,
  onSelect,
  selectedValue,
  placeholder,
}) => {
  const [search, setSearch] = useState("");
  const [filteredOptions, setFilteredOptions] = useState(options);
  const [currentPage, setCurrentPage] = useState(1);
  const [optionsPerPage] = useState(10);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const filtered = options.filter((option) =>
      option.name.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredOptions(filtered);
    setCurrentPage(1);
  }, [search, options]);

  const handleOptionClick = (id) => {
    onSelect(id);
    setDropdownOpen(false);
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  const totalPages = Math.ceil(filteredOptions.length / optionsPerPage);
  const indexOfLastOption = currentPage * optionsPerPage;
  const indexOfFirstOption = indexOfLastOption - optionsPerPage;
  const currentOptions = filteredOptions.slice(
    indexOfFirstOption,
    indexOfLastOption
  );

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const selectedOption = options.find((option) => option.id === selectedValue);

  return (
    <Dropdown isOpen={dropdownOpen} toggle={toggleDropdown} className={`${location === '/dashboard' ? 'w-100' : 'w-20'}`}>
      <DropdownToggle caret className="w-100 bg-white text-dark border border-dark-subtle">
        {selectedOption ? selectedOption.name : placeholder}
      </DropdownToggle>

      <DropdownMenu className="w-100" ref={dropdownRef}>
        <div className="px-2 pt-2">
          <Input
            type="text"
            value={search}
            onChange={handleSearchChange}
            placeholder="Search..."
            className="mb-2 "
          />

          <div className="select-options">
            {currentOptions.length > 0 ? (
              currentOptions.map((option) => (
                <div
                  key={option.id}
                  className={`dropdown-item ${
                    selectedValue === option.id ? "active" : ""
                  }`}
                  onClick={() => handleOptionClick(option.id)}
                >
                  {option.name}
                </div>
              ))
            ) : (
              <div className="dropdown-item text-muted">No options found</div>
            )}
          </div>

            <div className="d-flex justify-content-between align-items-center">
            {totalPages > 1 && (
              <Pagination size="sm" className="mt-3">
                <PaginationItem disabled={currentPage === 1} className="px-2">
                  <PaginationLink
                    type="button"
                    previous
                    onClick={goToPreviousPage}
                    className="text-dark"
                  />
                </PaginationItem>
                <PaginationItem disabled={currentPage === totalPages}>
                  <PaginationLink next onClick={goToNextPage} type="button"/>
                </PaginationItem>
              </Pagination>
            )}

              <button
                className="btn btn-outline-secondary btn-sm ms-2"
                type="button"
                onClick={() => {
                  setSearch("");
                  onSelect("");
                  setCurrentPage(1);
                }}
              >
                Clear
              </button>
            </div>
        </div>
      </DropdownMenu>
    </Dropdown>
  );
};

export default SelectWithSearchAndPagination;
