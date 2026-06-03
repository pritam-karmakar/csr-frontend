import React, { useEffect, useRef, useState } from "react";
import axiosInstance from "../../Services/AxiosInstance";
import {
  Card,
  Col,
  Container,
  Row,
  CardHeader,
  CardBody,
  Spinner,
  Input,
} from "reactstrap";
import { Breadcrumbs } from "../../AbstractElements";
import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik";
import { FormGroup, Label } from "reactstrap";
import { paginationPerPage } from "../../Config/Config";
import Add from "./add";
import Edit from "./edit";
import { useAppSelector } from "../../Redux/hooks";
import { dateFormatUTC, truncateString } from "../../utils/utility";
import DataTable from "react-data-table-component";
import Import from "./import";
import { Search, X } from "react-feather";
import ProgressModal from "./ProgressModal";
import useSocket from "../../Helper/CustomHooks/useSocket";
import { toast } from "react-toastify";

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
  const [openImportModal, setOpenImportModal] = useState(false);
  const [selectedImportProject, setSelectedImportProject] = useState(null);
  const [selected, setSelected] = useState(null);
  const [reload, setReload] = useState("");
  const [projectCategory, setProjectCategory] = useState([]);
  const [esgsList, setEsgsList] = useState([]);
  const [projectDetails, setProjectDetails] = useState();
  const [projectDetailsLoading, setProjectDetailsLoading] = useState({});
  const [projectProcessLoading, setProjectProcessLoading] = useState({});
  const [implementingPartners, setImplementingPartners] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [disableSearch, setdisableSearch] = useState(true);
  const [openProgressModal, setOpenProgressModal] = useState(false);
  const [progress, setProgress] = useState(0);
  const [progressStatus, setProgressStatus] = useState("");
  const [jobStatuses, setJobStatuses] = useState({});
  const [jobId, setJobId] = useState(null);

  const socket = useSocket();
  const isCompletedFired = useRef(false); // Track if completed event was fired
  const datatableColumns = [
    {
      name: "Project Name",
      selector: (row) => row.projectName,
      accessor: "projectName",
      sortable: true,
      center: false,
      grow: 1,
    },
    {
      name: "Category Name",
      selector: (row) => (row.category !== "" ? row.category : "N/A"),
      accessor: "category",
      sortable: false,
      center: false,
      grow: 1,
    },
    {
      name: "Implementing Partner Name",
      selector: (row) => row.implementingPartner,
      accessor: "implementingPartner",
      sortable: false,
      center: false,
      grow: 1,
    },
    {
      name: "Vertical Name",
      selector: (row) => row.verticalName,
      accessor: "verticalName",
      sortable: false,
      center: false,
      grow: 1,
    },
    {
      name: "Inception Date",
      selector: (row) =>
        row.inception_date !== "" ? dateFormatUTC(row.inception_date) : "N/A",
      accessor: "inception_date",
      sortable: false,
      center: false,
      grow: 1,
    },
    {
      name: "Description",
      selector: (row) => truncateString(row.description, 20),
      accessor: "description",
      sortable: false,
      center: false,
      grow: 1,
    },
    {
      name: "Action",
      cell: (row) => (
        // <div className="d-flex gap-2">
        //   <button className="btn btn-primary btn-sm" onClick={() => { fetchProjectDetails(row.projectId); setOpenEditModal(true) }}>{projectDetailsLoading[row.projectId] ? <Spinner size="sm" /> : 'Edit'}</button>
        //   <button className="btn btn-primary btn-sm" onClick={() => handleImportModal(row) }>Import</button>
        // </div>
        <div className="d-flex justify-content-center">
          <div>
            {row.isFileAvailable ? (
              <button
                className="btn btn-danger btn-sm"
                onClick={() => {
                  handleProcessData(row);
                  handleProcessModal(true);
                }}
              >
                {projectProcessLoading[row.projectId] ? (
                  <Spinner size="sm" />
                ) : (
                  "Process"
                )}
              </button>
            ) : (
              <button
                className="btn btn-primary btn-sm"
                onClick={() => handleImportModal(row)}
              >
                Import
              </button>
            )}
            <button
              className="btn btn-primary btn-sm ms-1"
              onClick={() => {
                fetchProjectDetails(row.projectId);
                setOpenEditModal(true);
              }}
            >
              {projectDetailsLoading[row.projectId] ? (
                <Spinner size="sm" />
              ) : (
                "Edit"
              )}
            </button>
          </div>
        </div>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      center: true,
      grow: 1,
      // button: true,
    },
  ];

  const handleImportModal = (row) => {
    console.log(row);

    setOpenImportModal(true);
    setSelectedImportProject(row);
  };

  const handleProcessModal = (row) => {
    setOpenProgressModal(true);
  };

  const handleProcessData = async (row) => {
    setProjectProcessLoading((prev) => ({ ...prev, [row.projectId]: true }));
    try {
      const url = `csr/process_documents`;
      // Send initial request to start the task
      const res = await axiosInstance.post(url, { projectId: row.projectId });
      const jobId = res.data; // Assuming backend returns a jobId
      console.log(jobId);

      if (jobId) {
        // store job id
        setJobId(jobId);
        // Store jobId and initial status
        // setJobStatuses((prev) => ({
        //   ...prev,
        //   [row.projectId]: { jobId, status: "pending", progress: 0 },
        // }));
        // pollJobStatus(jobId, row.projectId); // Start polling
      } else {
        throw new Error("No jobId returned from the server");
      }
    } catch (error) {
      console.error("Error starting process:", error);
      toast.error("Failed to start processing project");
      setProjectProcessLoading((prev) => ({ ...prev, [row.projectId]: false }));
    }
  };

  // // Polling function to check job status
  // const pollJobStatus = (jobId, projectId) => {
  //   const interval = setInterval(async () => {
  //     try {
  //       const statusRes = await axiosInstance.get(`csr/UpdatePollingStatus/${jobId}`);
  //       const { status, progress, total, error } = statusRes.data;
  //       console.log(statusRes);

  //       // Update job status in state
  //       setJobStatuses((prev) => ({
  //         ...prev,
  //         [projectId]: { jobId, status, progress },
  //       }));

  //       // Handle completion or failure
  //       if (status === "completed") {
  //         console.log(status);

  //         clearInterval(interval);
  //         // setProjectDetails(data[0]); // Assuming data contains project details
  //         toast.success("Project Processed successfully");
  //         setReload(Math.random() * 999); // Trigger reload
  //         setProjectProcessLoading((prev) => ({ ...prev, [projectId]: false }));
  //       } else if (status === "failed") {
  //         clearInterval(interval);
  //         toast.error(`Processing failed: ${error || "Unknown error"}`);
  //         setProjectProcessLoading((prev) => ({ ...prev, [projectId]: false }));
  //       }
  //     } catch (error) {
  //       console.error("Error polling job status:", error);
  //       clearInterval(interval);
  //       toast.error("Error checking job status");
  //       setProjectProcessLoading((prev) => ({ ...prev, [projectId]: false }));
  //     }
  //   }, 5000); // Poll every 5 seconds
  // };

  const fetchProject = async (
    page,
    size = perPage,
    searchKeyword = keyword
  ) => {
    setLoading(true);
    let url = `csr/project_list?page=${page}&limit=${size}&`;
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

  const fetchProjectDetails = async (projectId) => {
    setProjectDetailsLoading((prev) => ({ ...prev, [projectId]: true }));
    try {
      let url = `csr/projectwithcategoryList/${projectId}`;
      const res = await axiosInstance.get(url);
      if (res.status) {
        setProjectDetails(res.data[0]);
      }
    } finally {
      setProjectDetailsLoading((prev) => ({ ...prev, [projectId]: false }));
    }
  };

  const fetchProjectCategory = async () => {
    setLoading(true);
    let url = `csr/project_category`;
    // if (sortField != "") {
    //   url += `sort=${sortField}&`;
    // }
    // if (sortOrder != "") {
    //   url += `order=${sortOrder}&`;
    // }
    const res = await axiosInstance.get(url + pageFilter);
    if (res.status) {
      setProjectCategory(res.data);
      // setTotalRows(res.totalRows);
    }
    setLoading(false);
  };

  const fetchEsgsList = async () => {
    setLoading(true);
    let url = `csr/esgs-list`;
    const res = await axiosInstance.get(url);
    if (res.status) {
      setEsgsList(res.data);

      // setTotalRows(res.totalRows);
    }
    setLoading(false);
  };

  async function fetchImplementingPartner() {
    setLoading(true);
    let url = `lrms/implementing_partners`;
    const res = await axiosInstance.get(url);
    if (res.status) {
      // console.log(res.data);
      setImplementingPartners(res.data);
    }
    setLoading(false);
  }

  const inputChangeHandler = (e) => {
    setKeyword(e.target.value);
    if (e.target.value !== "") {
      setdisableSearch(false);
    } else {
      setdisableSearch(true);
    }
  };

  useEffect(() => {
    fetchProjectCategory();
    fetchProject(1, perPage);
    fetchEsgsList();
    fetchImplementingPartner();
  }, [pageFilter, sortOrder]);

  const handlePageChange = (page) => {
    fetchProject(page);
    setCurrentPage(page);
  };

  const handlePerRowsChange = async (newPerPage, page) => {
    fetchProject(page, newPerPage);
    setPerPage(newPerPage);
  };

  const sortFunction = (selectedColumn, sortDirection, sortedRows) => {
    // console.log(selectedColumn, sortDirection, sortedRows);
    let orders = {
      asc: "ascending",
      desc: "descending",
    };
    setSortField(selectedColumn.accessor);
    setSortOrder(orders[sortDirection]);
  };
  useEffect(() => {
    fetchProject(currentPage, perPage);
    // fetchEsgsList();
  }, [reload]);

  useEffect(() => {
    if (socket) {
  
      const handleProgress = (data) => {
        console.log(data);
        setProgress(data.progress);
        setProgressStatus(data.status);
  
        if (data.status === "completed") {
          if (!isCompletedFired.current) { // Ensure success message is shown only once
            toast.success("Project Processed successfully");
            setReload(Math.random() * 999); // Trigger reload
            isCompletedFired.current = true; // Mark as completed
          }
          setProjectProcessLoading((prev) => ({ ...prev, [data.projectId]: false }));
        } else if (data.status === "failed") {
          toast.error(`Processing failed: "Unknown error"`);
          setProjectProcessLoading((prev) => ({ ...prev, [data.projectId]: false }));
        }
      };
  
      socket.off("progress", handleProgress); // Remove existing listener
      socket.on("progress", handleProgress);
  
      return () => {
        socket.off("progress", handleProgress); // Cleanup on unmount
        isCompletedFired.current = false; // Reset when effect runs again
      };
    }
  }, [socket]);
  

  return (
    <Container fluid={true}>
      <Breadcrumbs mainTitle="Projects" parent="Apps" title="Projects" />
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
                      id="searchProject"
                      name="searchProject"
                      placeholder="Search by Project Name"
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
                    onClick={() => fetchProject(1, perPage)}
                  >
                    <Search color="#ffffff" />
                  </button>
                  <button
                    className="btn btn-light btn-sm"
                    onClick={() => {
                      setKeyword("");
                      fetchProject(1, perPage, "");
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
                    Add Project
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
          projectCategory={projectCategory}
          verticals={verticals}
          setAddModal={setAddModal}
          addModal={addModal}
          setReload={setReload}
          esgsList={esgsList}
          implementingPartners={implementingPartners}
        ></Add>
      )}

      {openEditModal && projectDetails && (
        <Edit
          projectCategory={projectCategory}
          verticals={verticals}
          setOpenModal={setOpenEditModal}
          openModal={openEditModal}
          setReload={setReload}
          data={projectDetails}
          setprojectDetails={setProjectDetails}
          esgsList={esgsList}
          implementingPartners={implementingPartners}
        />
      )}

      {openImportModal && (
        <Import
          openModal={openImportModal}
          setOpenModal={setOpenImportModal}
          project={selectedImportProject}
          setReload={setReload}
        />
      )}

      {/* Progress Modal */}
      {openProgressModal && (
        <ProgressModal
          openProgressModal={openProgressModal}
          setOpenProgressModal={setOpenProgressModal}
          progress={progress}
          setProgress={setProgress}
          status={progressStatus}
        />
      )}
    </Container>
  );
};
export default Index;
