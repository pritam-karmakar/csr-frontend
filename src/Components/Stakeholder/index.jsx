import React, { useEffect, useState } from "react";
import axiosInstance from "../../Services/AxiosInstance";
import {
  Card,
  Col,
  Container,
  Row,
  Form,
  FormGroup,
  CardHeader,
  CardBody,
  Input,
  Badge,
} from "reactstrap";
import { Breadcrumbs } from "../../AbstractElements";

// import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik";
// import { FormGroup, Label } from "reactstrap";
import { paginationPerPage } from "../../Config/Config";
import Add from "./add";
import Edit from "./edit";
import View from "./view";
import { useAppSelector } from "../../Redux/hooks";
import { truncateString } from "../../utils/utility";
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
  const [stakeholderGroupType, setStakeholderGroupType] = useState([]);
  const [stakeholderList, setStakeholderList] = useState([]);
  const [frequencyTypeList, setfrequencyTypeList] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [disableSearch, setdisableSearch] = useState(true);
  const datatableColumns = [
    {
      name: "Stakeholder Name",
      selector: (row) => row.stakeholder,
      accessor: "stakeholder",
      sortable: true,
      center: false,
      grow: 2,
    },
    {
      name: "Material Risk",
      selector: (row) =>
        row.materialRisk === "Critical" ? (
          <h5>
            <span className="badge rounded-5 text-bg-danger">
              {row.materialRisk}
            </span>
          </h5>
        ) : (
          <h5>
            <span className="badge rounded-5 text-bg-secondary">
              {row.materialRisk}
            </span>
          </h5>
        ),
      accessor: "materialRisk",
      sortable: true,
      center: true,
      grow: 1.5,
    },
    {
      name: "Responsibility",
      selector: (row) => row.responsibility,
      accessor: "responsibility",
      sortable: true,
      center: false,
      grow: 1.5,
    },
    {
      name: "StakeHolder Type",
      selector: (row) => row.stakeHolderGroupTypeName,
      accessor: "stakeHolderGroupTypeName",
      sortable: true,
      center: false,
      grow: 1.5,
    },
    {
      name: "Meeeting Frequency",
      selector: (row) => row.frequency,
      accessor: "frequency",
      sortable: true,
      center: false,
      grow: 1.5,
    },
    {
      name: "Action",
      selector: (row) => (
        <div className="gap-2 d-flex">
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
          {/* <button className="btn btn-primary btn-xs" onClick={() => { setSelected(row); setOpenEditModal(true) }}>Update Meeting Status</button> */}
        </div>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      // button: true,
      center: true,
      grow: 2,
    },
  ];

  const fetchStackholder = async (
    page,
    size = perPage,
    searchKeyword = keyword
  ) => {
    setLoading(true);
    let url = `csr/stakeholder?page=${page}&limit=${size}&`;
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
    const res = await axiosInstance.get(url);
    if (res.status) {
      setCandidate([]);
      setCandidate(res.data);
      setTotalRows(res.count);
    }
    setLoading(false);
  };
  const fetchStackholderGroupType = async (page, size = perPage) => {
    let url = `csr/stakeHolderGroupTypes`;
    const res = await axiosInstance.get(url);
    if (res.status) {
      setStakeholderGroupType(res.data);
    }
  };
  const fetchStackholderList = async (page, size = perPage) => {
    let url = `csr/stakeHolderList`;
    const res = await axiosInstance.get(url);
    if (res.status) {
      setStakeholderList(res.data);
    }
  };
  const fetchFrequencyTypes = async (page, size = perPage) => {
    let url = `csr/meetingFrequencyTypes`;
    const res = await axiosInstance.get(url);
    if (res.status) {
      setfrequencyTypeList(res.data);
    }
  };
  useEffect(() => {
    fetchStackholder(1, perPage);
    fetchStackholderGroupType();
    fetchStackholderList();
    fetchFrequencyTypes();
  }, [reload, sortOrder]);

  const handlePageChange = (page) => {
    fetchStackholder(page);
    setCurrentPage(page);
  };

  const handlePerRowsChange = async (newPerPage, page) => {
    fetchStackholder(page, newPerPage);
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

  // useEffect(() => {
  //   fetchStackholder(currentPage, perPage);
  // }, [reload]);

  // useEffect(() => {
  //   const timeoutId = setTimeout(() => {
  //     fetchStackholder(1, perPage);
  //   }, 500);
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
    <Container fluid={true}>
      <Breadcrumbs
        mainTitle="Stakeholders"
        parent="Apps"
        title="Stakeholders"
      />
      <Row className="general-widget">
        <Col>
          {/* <Card className={`card advance-search`}>
            <CardHeader
              onClick={() => setOpenAdvanceSearch(!openAdvanceSearch)}
            >
              Advance Search
            </CardHeader>
            {openAdvanceSearch === true ? (
              <CardBody>
                <Formik
                  initialValues={{ stakeholder: "" }}
                  // validationSchema={validationSchema}
                  onSubmit={async (values, { setSubmitting }) => {
                    let newValue = "";
                    Object.keys(values).forEach((key, index) => {
                      if (values[key] !== "") {
                        if (index > 0 && newValue !== "") {
                          newValue += "&";
                        }
                        // newValue[key] = values[key];
                        newValue += `keyword=${values[key]}`;
                      }
                    });

                    setPageFilter(newValue);
                  }}
                >
                  {({ isSubmitting, setFieldValue }) => (
                    <FormikForm>
                      <Row className="general-widget">
                        <Col sm="6" lg="3">
                          <FormGroup>
                            <Label className="col-form-label">
                              Stakeholder Name
                            </Label>
                            <Field
                              type="text"
                              name="stakeholder"
                              className="form-control"
                            />
                            <ErrorMessage name="stakeholder" component="div" />
                          </FormGroup>
                        </Col>
                      </Row>

                      <div
                        style={{
                          display: "flex",
                          gap: "10px",
                          justifyContent: "flex-end",
                        }}
                      >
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
                      id="searchStakeHolder"
                      name="searchStakeHolder"
                      placeholder="Search by Stakeholder Name"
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
                    onClick={() => fetchStackholder(1, perPage)}
                  >
                    <Search color="#ffffff" />
                  </button>
                  <button
                    className="btn btn-light btn-sm"
                    onClick={() => {
                      setKeyword("");
                      fetchStackholder(1, perPage, "");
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
                    Add Stakeholder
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
      {addModal && (
        <Add
          setAddModal={setAddModal}
          addModal={addModal}
          setReload={setReload}
          grouptype={stakeholderGroupType}
          stakeholderlist={stakeholderList}
          frequencyTypeList={frequencyTypeList}
        />
      )}
      {openEditModal && (
        <Edit
          setOpenModal={setOpenEditModal}
          openModal={openEditModal}
          setReload={setReload}
          data={selected}
          grouptype={stakeholderGroupType}
          stakeholderlist={stakeholderList}
          frequencyTypeList={frequencyTypeList}
        />
      )}
      {openViewModal && (
        <View
          setOpenModal={setOpenViewModal}
          openModal={openViewModal}
          setReload={setReload}
          data={selected}
          grouptype={stakeholderGroupType}
          stakeholderlist={stakeholderList}
          frequencyTypeList={frequencyTypeList}
        />
      )}
    </Container>
  );
};
export default Index;
