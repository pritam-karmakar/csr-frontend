import React, { useEffect, useState } from "react";
import axiosInstance from "../../Services/AxiosInstance";
import { Card, Col, Container, Row, CardHeader, CardBody, Input } from "reactstrap";
import { Breadcrumbs } from "../../AbstractElements";
import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik";
import { FormGroup, Label } from "reactstrap";
import { paginationPerPage } from "../../Config/Config";
import Add from "./add";
import Edit from "./edit";
import DataTable from "react-data-table-component";
import { truncateString } from "../../utils/utility";
import { Search, X } from "react-feather";

const Index = () => {
  const [candidate, setCandidate] = useState([]);
  const [openAdvanceSearch, setOpenAdvanceSearch] = useState(false);
  const [pageFilter, setPageFilter] = useState("");

  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [perPage, setPerPage] = useState(paginationPerPage);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  const [reload, setReload] = useState("");
  const [openAddModal, setOpenAddModal] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false);
  const [selected, setSelected] = useState(null);
  const [keyword, setKeyword] = useState("");
  const [disableSearch, setdisableSearch] = useState(true);

  const datatableColumns = [
    {
      name: "Vertical Name",
      selector: (row) => row.verticalName,
      accessor: "verticalName",
      sortable: true,
      center: false,
    },
    {
      name: "Description",
      selector: (row) => truncateString(row.description, 100),
      accessor: "status",
      sortable: true,
      center: false,
      wrap: true,
    },

    {
      name: "Action",
      cell: (row) => (
        <>
          <button
            className="btn btn-primary btn-xs"
            onClick={() => {
              setSelected(row);
              setOpenEditModal(true);
            }}
          >
            Edit
          </button>
        </>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },
  ];

  const fetchVertical = async (
    page,
    size = perPage,
    searchKeyword = keyword
  ) => {
    setLoading(true);
    let url = `csr/vertical?page=${page}&limit=${size}&`;
    if (sortField != "") {
      url += `sort=${sortField}&`;
    }
    if (sortOrder != "") {
      url += `order=${sortOrder}&`;
    }
    if (searchKeyword !== "") {
      url += `keyword=${searchKeyword}`;
    } else {
      setdisableSearch(true);
    }
    const res = await axiosInstance.get(url + pageFilter);
    if (res.status) {
      setCandidate(res.data);
      setTotalRows(res.totalRows);
    }
    setLoading(false);
  };
  // useEffect(() => {
  //   fetchVertical(1, perPage);
  // }, [pageFilter]);

  useEffect(() => {
    setCurrentPage(1);
    fetchVertical(currentPage, perPage);
  }, [reload, sortOrder]);

  const handlePageChange = (page) => {
    fetchVertical(page);
    setCurrentPage(page);
  };

  const handlePerRowsChange = async (newPerPage, page) => {
    fetchVertical(page, newPerPage);
    setPerPage(newPerPage);
  };

  const sortFunction = (selectedColumn, sortDirection, sortedRows) => {
    console.log(selectedColumn, sortDirection, sortedRows);
    let orders = {
      asc: "ascending",
      desc: "descending",
    };
    setSortField(selectedColumn.accessor);
    setSortOrder(orders[sortDirection]);
  };

  const inputChangeHandler = (e) => {
    setKeyword(e.target.value);
    if (e.target.value !== "") {
      setdisableSearch(false);
    } else {
      setdisableSearch(true);
    }
  };

  return (
    <>
      <Container fluid={true}>
        <Breadcrumbs mainTitle="Verticals" parent="Apps" title="Verticals" />
        <Row className="general-widget">
          <Col>
            <Card className={`o-hidden card`}>
              <CardHeader className="pb-0">
                <Row className="d-flex mb-2">
                  <Col sm={3}>
                    <div className="position-relative ">
                      <div
                        className="position-absolute"
                        style={{ top: "10px", left: "10px", zoom: "0.8" }}
                      >
                        <Search color="#5C61F2" />
                      </div>
                      <Input
                        id="searchVertical"
                        name="searchVertical"
                        placeholder="Search by Vertical Name"
                        value={keyword}
                        onChange={(e) => inputChangeHandler(e)}
                        style={{
                          paddingLeft: "35px",
                          borderColor: "#5C61F2",
                        }}
                      />
                    </div>
                  </Col>
                  <Col sm={4}>
                    <button
                      className="btn btn-primary btn-sm mx-1"
                      disabled={disableSearch}
                      onClick={() => fetchVertical(1, perPage)}
                    >
                      <Search color="#ffffff" />
                    </button>
                    <button
                      className="btn btn-light btn-sm"
                      onClick={() => {
                        setKeyword("");
                        fetchVertical(1, perPage, "");
                      }}
                    >
                      <X color="black" />
                    </button>
                  </Col>
                  <Col>
                    <button
                      className="btn btn-primary btn-sm pull-right"
                      onClick={() => setOpenAddModal(true)}
                    >
                      + Add Vertical
                    </button>
                  </Col>
                </Row>
              </CardHeader>
              <CardBody>
                <DataTable
                  className="data-tables theme-scrollbar"
                  data={candidate}
                  columns={datatableColumns}
                  striped={true}
                  pagination
                  paginationServer
                  paginationTotalRows={totalRows}
                  onChangeRowsPerPage={handlePerRowsChange}
                  onChangePage={handlePageChange}
                  sortServer={true}
                  onSort={sortFunction}
                  progressPending={loading}
                />
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>
      {openAddModal && (
        <Add
          setOpenModal={setOpenAddModal}
          openModal={openAddModal}
          setReload={setReload}
        />
      )}
      {openEditModal && (
        <Edit
          setOpenModal={setOpenEditModal}
          openModal={openEditModal}
          setReload={setReload}
          data={selected}
        />
      )}
    </>
  );
};
export default Index;
