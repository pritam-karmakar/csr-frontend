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
  Label,
  Input,
} from "reactstrap";
import { Breadcrumbs } from "../../AbstractElements";
import axiosInstance from "../../Services/AxiosInstance";
import { paginationPerPage } from "../../Config/Config";
import Pagination from "rc-pagination";
import Add from "./add";
import Edit from "./edit";
import DataTable from "react-data-table-component";
import { ErrorMessage, Field, Formik, Form as FormikForm } from "formik";
import { Plus, Search, X } from "react-feather";

const Index = () => {
  const [areas, setAreas] = useState([]);
  const [addModal, setAddModal] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false);
  const [selected, setSelected] = useState(null);
  const [reload, setReload] = useState("");
  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [perPage, setPerPage] = useState(paginationPerPage);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [pageFilter, setPageFilter] = useState("");
  const [villagelist, setVillagelist] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [disableSearch, setdisableSearch] = useState(true);
  const datatableColumns = [
    {
      name: "Area Name",
      selector: (row) => row.area_name,
      accessor: "area_name",
      sortable: true,
      center: false,
      grow: 2,
    },
    {
      name: "Village Name",
      selector: (row) => row.VillageName,
      accessor: "village_name",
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

  async function fetchArea(page, size = perPage, searchKeyword = keyword) {
    setLoading(true);
    let url = `lrms/areas?page=${page}&limit=${size}&`;
    if (sortField !== "") {
      url += `sort=${sortField}&`;
    }
    if (sortOrder !== "") {
      url += `order=${sortOrder}&`;
    }
    if (searchKeyword !== "") {
      url += `keyword=${searchKeyword}`;
    } else {
      setdisableSearch(true);
    }
    const res = await axiosInstance.get(url + pageFilter);
    if (res.status) {
      console.log(res.data);
      setAreas(res.data);
      setTotalRows(res.count);
    }
    setLoading(false);
  }

  async function fetchVillage() {
    const res = await axiosInstance.get(`/lrms/village`);
    if (res.status) {
      setVillagelist(res.data);
    }
  }

  const handlePageChange = (page) => {
    fetchArea(page);
    setCurrentPage(page);
  };

  const handlePerRowsChange = async (newPerPage, page) => {
    fetchArea(page, newPerPage);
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
    fetchArea(currentPage, perPage);
    fetchVillage();
  }, [reload, sortOrder, sortField]);

  // useEffect(() => {
  //   const timeoutId = setTimeout(() => {
  //     fetchArea(1);
  //   }, 300);
  //   return () => {
  //     clearTimeout(timeoutId);
  //   };
  // }, [pageFilter]);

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
        mainTitle="area List"
        parent="Apps"
        title="area"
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
                        id="searchArea"
                        name="searchArea"
                        placeholder="Search by Area Name"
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
                      onClick={() => fetchArea(1, perPage)}
                    >
                      <Search color="#ffffff" />
                    </button>
                    <button
                      className="btn btn-light btn-sm"
                      onClick={() => {
                        setKeyword("");
                        fetchArea(1, perPage, "");
                      }}
                    >
                      <X color="black" />
                    </button>
                  </Col>
                  <Col>
                    <button
                      className="btn btn-primary btn-sm"
                      // style={{ float: "right"}}
                      style={{ float: "right", fontSize: "17px" }}
                      onClick={() => setAddModal(true)}
                    >
                      Add Area
                      {/* <Plus/> Add Area */}
                    </button>
                  </Col>
                </Row>
              </CardHeader>
              <CardBody>
                <DataTable
                  className="data-tables theme-scrollbar"
                  data={areas}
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
          villageList={villagelist}
        />
      )}
    </Fragment>
  );
};
export default Index;
