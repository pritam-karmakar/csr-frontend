import React, { Fragment, useEffect, useState } from "react";
import {
  Card,
  CardHeader,
  Col,
  Container,
  Row,
  CardBody,
  Form,
  FormGroup,
  // Label,
  Input,
} from "reactstrap";
import { Breadcrumbs } from "../../AbstractElements";
import axiosInstance from "../../Services/AxiosInstance";
import { paginationPerPage } from "../../Config/Config";
// import Pagination from "rc-pagination";
import Add from "./add";
import Edit from "./edit";
import DataTable from "react-data-table-component";
// import { ErrorMessage, Field, Formik, Form as FormikForm } from "formik";
import { Search, X } from "react-feather";

const Index = () => {
  const [blocks, setBlocks] = useState([]);
  const [addModal, setAddModal] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false);
  // const [openAdvanceSearch, setOpenAdvanceSearch] = useState(false);
  const [selected, setSelected] = useState(null);
  const [reload, setReload] = useState("");

  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [perPage, setPerPage] = useState(paginationPerPage);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [pageFilter, setPageFilter] = useState("");
  const [keyword, setKeyword] = useState("");
  const [disableSearch, setdisableSearch] = useState(true);

  const datatableColumns = [
    {
      name: "Implementing Partner Name",
      selector: (row) => row.name,
      accessor: "name",
      sortable: true,
      center: false,
      grow: 2,
    },
    {
      name: "Status",
      selector: (row) => (row.status ? "Active" : "Inactive"),
      accessor: "status",
      sortable: true,
      center: false,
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

  async function fetchImplementingPartner(
    page,
    size = perPage,
    searchKeyword = keyword
  ) {
    setLoading(true);
    let url = `lrms/implementing_partners?page=${page}&limit=${size}&`;
    if (sortField !== "") {
      url += `sort=${sortField}&`;
    }
    if (sortOrder !== "") {
      url += `order=${sortOrder}`;
    }
    if (pageFilter !== "") {
      url += `keyword=${pageFilter}`;
    }
    if (searchKeyword !== "") {
      url += `keyword=${searchKeyword}`;
    } else {
      setdisableSearch(true);
    }
    const res = await axiosInstance.get(url);
    if (res.status) {
      console.log(res.data);
      setBlocks(res.data);
      setTotalRows(res.count);
    }
    setLoading(false);
  }

  const handlePageChange = (page) => {
    fetchImplementingPartner(page);
    setCurrentPage(page);
  };

  const handlePerRowsChange = async (newPerPage, page) => {
    fetchImplementingPartner(page, newPerPage);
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

  useEffect(() => {
    fetchImplementingPartner(currentPage, perPage);
  }, [reload, sortOrder]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchImplementingPartner(1);
    }, 300);
    return () => {
      clearTimeout(timeoutId);
    };
  }, [pageFilter]);

  const inputChangeHandler = (e) => {
    setKeyword(e.target.value);
    if (e.target.value !== "") {
      setdisableSearch(false);
    } else {
      setdisableSearch(true);
    }
  };

  return (
    <Fragment>
      <Breadcrumbs
        className="bg-primary"
        mainTitle="Implementing Partner List"
        parent="Apps"
        title="Implementing Partner"
      />
      <Container fluid={true}>
        <Row>
          <Col sm="12">
            <Card>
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
                        id="searchPartner"
                        name="searchPartner"
                        placeholder="Search by Partner Name"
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
                      onClick={() => fetchImplementingPartner(1, perPage)}
                    >
                      <Search color="#ffffff" />
                    </button>
                    <button
                      className="btn btn-light btn-sm"
                      onClick={() => {
                        setKeyword("");
                        fetchImplementingPartner(1, perPage, "");
                      }}
                    >
                      <X color="black" />
                    </button>
                  </Col>
                  <Col>
                    <button
                      className="btn btn-primary btn-sm"
                      style={{ float: "right" }}
                      onClick={() => setAddModal(true)}
                    >
                      Add Partner
                    </button>
                  </Col>
                </Row>
              </CardHeader>
              <CardBody>
                <DataTable
                  className="data-tables theme-scrollbar"
                  data={blocks}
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
      {addModal && (
        <Add
          setAddModal={setAddModal}
          addModal={addModal}
          setReload={setReload}
        ></Add>
      )}
      {openEditModal && (
        <Edit
          setOpenModal={setOpenEditModal}
          openModal={openEditModal}
          setReload={setReload}
          data={selected}
        />
      )}
    </Fragment>
  );
};
export default Index;
