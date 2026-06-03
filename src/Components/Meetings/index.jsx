import React, { useEffect, useState } from "react";
import axiosInstance from "../../Services/AxiosInstance";
import {
  Card,
  Col,
  Container,
  Row,
  CardHeader,
  CardBody,
  Input,
  Form,
} from "reactstrap";
import { Breadcrumbs } from "../../AbstractElements";

import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik";
import { FormGroup, Label } from "reactstrap";
import { paginationPerPage } from "../../Config/Config";
import Add from "./add";
import Edit from "./edit";
import View from "./view";
import { useAppSelector } from "../../Redux/hooks";
import { dateFormat } from "../../utils/utility";
import DataTable from "react-data-table-component";
import { Search, X } from "react-feather";

const Index = () => {
  const verticals = useAppSelector((state) => state.common.verticals);
  const [candidate, setCandidate] = useState([]);
  const [openAdvanceSearch, setOpenAdvanceSearch] = useState(false);
  const [pageFilter, setPageFilter] = useState("");

  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [perPage, setPerPage] = useState(paginationPerPage);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  const [addModal, setAddModal] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false);
  const [openViewModal, setOpenViewModal] = useState(false);
  const [selected, setSelected] = useState(null);
  const [reload, setReload] = useState("");
  const [stakeholderList, setStakeholderList] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [disableSearch, setdisableSearch] = useState(true);
  const datatableColumns = [
    {
      name: "SL No",
      selector: (row) => row.slno,
      accessor: "slno",
      sortable: true,
      center: true,
      grow: 1,
      cell: (row, index) => (currentPage - 1) * perPage + index + 1,
    },
    {
      name: "Title",
      selector: (row) => row.title,
      accessor: "title",
      sortable: true,
      center: true,
      grow: 2,
    },
    {
      name: "Stakeholder Name",
      selector: (row) => row.stakeholderName,
      accessor: "stakeholderName",
      sortable: true,
      center: true,
      grow: 2,
    },
    {
      name: "Date",
      selector: (row) => dateFormat(row.dateHeldOn),
      accessor: "dateHeldOn",
      sortable: true,
      center: true,
      grow: 1,
    },
    {
      name: "Action",
      selector: (row) => (
        <>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => {
              setSelected(row);
              setOpenViewModal(true);
            }}
          >
            View
          </button>
          {"     "}
          <button
            className="btn btn-info text-white btn-sm"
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
      // button: true,
      center: true,
    },
  ];

  const fetchMeeting = async (
    page,
    size = perPage,
    searchKeyword = keyword
  ) => {
    setLoading(true);
    let url = `csr/GetAllMeetingsList?page=${page}&limit=${size}&`;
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
      setTotalRows(res.count);
    }
    setLoading(false);
  };

  const fetchStackholderList = async (page, size = perPage) => {
    let url = `csr/stakeHolderList`;
    const res = await axiosInstance.get(url);
    if (res.status) {
      setStakeholderList(res.data);
    }
  };

  useEffect(() => {
    fetchMeeting(1, perPage);
    fetchStackholderList();
  }, [pageFilter, sortOrder]);

  const handlePageChange = (page) => {
    console.log("page", page);

    fetchMeeting(page);
    setCurrentPage(page);
  };

  const handlePerRowsChange = async (newPerPage, page) => {
    fetchMeeting(page, newPerPage);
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
    fetchMeeting(currentPage, perPage);
  }, [reload]);

  const inputChangeHandler = (e) => {
    setKeyword(e.target.value);
    if (e.target.value !== "") {
      setdisableSearch(false);
    } else {
      setdisableSearch(true);
    }
  };
  return (
    <Container fluid={true}>
      <Breadcrumbs mainTitle="Meetings" parent="Apps" title="Meetings" />
      <Row className="general-widget">
        <Col>
          {/* <Card className={`card advance-search`}>
            <CardHeader onClick={() => setOpenAdvanceSearch(!openAdvanceSearch)}>
              Advance Search
            </CardHeader>
            {openAdvanceSearch === true ? (
              <CardBody>
                <Formik
                  initialValues={{ stakeholder: "" }}
                  // validationSchema={validationSchema}
                  onSubmit={async (values, { setSubmitting }) => {
                    let newValue = '';
                    Object.keys(values).forEach((key, index) => {
                      if (values[key] !== "") {
                        if (index > 0 && newValue !== '') {
                          newValue += '&'
                        }
                        // newValue[key] = values[key];
                        newValue += `${key}=${values[key]}`
                      }
                    });

                    setPageFilter(newValue)
                  }}
                >
                  {({ isSubmitting, setFieldValue }) => (
                    <FormikForm>
                      <Row className="general-widget">

                        <Col sm="6" lg="3">
                          <FormGroup>
                            <Label className="col-form-label">Meeting Name</Label>
                            <Field
                              type="text"
                              name="meeting"
                              className="form-control"
                            />
                            <ErrorMessage name="stakeholder" component="div" />
                          </FormGroup>
                        </Col>

                      </Row>

                      <div style={{
                        display: 'flex',
                        gap: '10px',
                        justifyContent: 'flex-end'
                      }}>
                        <button
                          type="submit"
                          className="d-block  mt-2 btn btn-primary"
                          disabled={isSubmitting}
                        >
                          Search
                        </button>

                      </div>
                    </FormikForm>
                  )}
                </Formik>
              </CardBody>
            ) : null}

          </Card> */}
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
                      id="searchMeeting"
                      name="searchMeeting"
                      placeholder="Search by Meeting Name"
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
                    onClick={() => fetchMeeting(1, perPage)}
                  >
                    <Search color="#ffffff" />
                  </button>
                  <button
                    className="btn btn-light btn-sm"
                    onClick={() => {
                      setKeyword("");
                      fetchMeeting(1, perPage, "");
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
                    Add Meeting
                  </button>
                </Col>
              </Row>
              {/* <button className="btn btn-primary btn-sm" style={{ float: 'right' }} onClick={() => setAddModal(true)}>Add Meeting</button> */}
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
      {addModal && (
        <Add
          stakeholderList={stakeholderList}
          setAddModal={setAddModal}
          addModal={addModal}
          setReload={setReload}
        ></Add>
      )}
      {openEditModal && (
        <Edit
          stakeholderList={stakeholderList}
          setOpenModal={setOpenEditModal}
          openModal={openEditModal}
          setReload={setReload}
          data={selected}
        />
      )}
      {openViewModal && (
        <View
          stakeholderList={stakeholderList}
          setOpenModal={setOpenViewModal}
          openModal={openViewModal}
          setReload={setReload}
          data={selected}
        />
      )}
    </Container>
  );
};
export default Index;
