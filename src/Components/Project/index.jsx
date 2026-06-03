import React, { useEffect, useState } from "react";
import axiosInstance from "../../Services/AxiosInstance";
import {
  Card,
  Col,
  Container,
  Row,
  CardHeader,
  CardBody,
  Table,
  Spinner,
} from "reactstrap";
import { H4, P, Breadcrumbs, H5 } from "../../AbstractElements";
import Chart from "react-apexcharts";
import { Briefcase } from "react-feather";
import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik";
import { FormGroup, Label, Input } from "reactstrap";
import DatePicker from "react-datepicker";
import moment from "moment";
import { paginationPerPage } from "../../Config/Config";
import { useAppSelector } from "../../Redux/hooks";
import { useParams } from "react-router-dom";
import DataTable from "react-data-table-component";
import { useNavigate } from "react-router-dom";
import HealthCare from "../HealthCare/index";
import "react-datepicker/dist/react-datepicker.css";
import ProjectLanding from "../../Common/Component/ProjectLanding";
import SkillDevelopment from "../SkillDevelopment/index";
import ChartCard from "../../Common/Component/ChartCard";
import Highcharts from "highcharts";
import SkillDevelopmentFull from "./skillDevelopment";
import HealthCareFull from "./healthcare";
import WomenEmpowerment from "../WomenEmpowerment/index";
import WomenEmpowermentFull from "./womenEmpowerment";
import ArtAndCultureFull from "./artAndCulture";
import ArtAndCulture from "../ArtAndCulture/index"
import EducationFull from "./education";
import Education from "../Education/index"
import WatershedFull from "./watershed";
import Watershed from "../Watershed/index"
import SportsFull from "./sports";
import Sports from "../Sports/index"

const Index = () => {
  const history = useNavigate();
  const financialYears = useAppSelector((state) => state.common.financialYears);
  const { projectId, verticalId, subProjectId } = useParams();
  const [ageRangeChart, setAgeRangeChart] = useState({
    chart: {
      type: "column",
    },
    title: {
      text: "Major trophies for some English teams",
      align: "left",
    },
    xAxis: {
      categories: ["Arsenal", "Chelsea", "Liverpool", "Manchester United"],
    },
    yAxis: {
      min: 0,
      title: {
        text: "Count trophies",
      },
      stackLabels: {
        enabled: true,
      },
    },
    legend: {
      align: "left",
      x: 70,
      verticalAlign: "top",
      y: 70,
      floating: true,
      backgroundColor:
        Highcharts.defaultOptions.legend.backgroundColor || "white",
      borderColor: "#CCC",
      borderWidth: 1,
      shadow: false,
    },
    tooltip: {
      headerFormat: "<b>{point.x}</b><br/>",
      pointFormat: "{series.name}: {point.y}<br/>Total: {point.stackTotal}",
    },
    plotOptions: {
      column: {
        stacking: "normal",
        dataLabels: {
          enabled: true,
        },
      },
    },
    series: [
      {
        name: "BPL",
        data: [3, 5, 1, 13],
      },
      {
        name: "FA Cup",
        data: [14, 8, 8, 12],
      },
      {
        name: "CL",
        data: [0, 2, 6, 3],
      },
    ],
  });
  const [statistics, setStatistics] = useState(null);
  const [chart, setChart] = useState(null);
  const [candidate, setCandidate] = useState([]);
  const [projects, setProjects] = useState([]);
  const [financialYearId, setFinancialYearId] = useState("");

  const [openAdvanceSearch, setOpenAdvanceSearch] = useState(false);
  const [candidateFilter, setCandidateFilter] = useState("");

  const [dateRange, setDateRange] = useState([null, null]);
  const [startDate, endDate] = dateRange;

  const [loading, setLoading] = useState(false);
  const [projectLoading, setProjectLoading] = useState(true);
  const [totalRows, setTotalRows] = useState(0);
  const [perPage, setPerPage] = useState(paginationPerPage);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  const candidateColumns = [
    {
      name: "Name",
      selector: (row) => row.candidateName,
      accessor: "candidateName",
      sortable: true,
      center: false,
      grow: 1.2,
    },
    {
      name: "Email",
      selector: (row) => row.emailId,
      accessor: "emailId",
      sortable: true,
      center: false,
      grow: 1.8,
    },
    {
      name: "Project Name",
      selector: (row) => row.projectName,
      accessor: "projectName",
      sortable: true,
      center: false,
      grow: 1.2,
    },
    {
      name: "District",
      selector: (row) => row.distName,
      accessor: "distId",
      sortable: true,
      center: false,
    },
    {
      name: "Village",
      selector: (row) => row.villageName,
      accessor: "villageId",
      sortable: true,
      center: false,
    },
    {
      name: "Grampanchayat",
      selector: (row) => row.grampanchayat,
      accessor: "grampanchayatId",
      sortable: true,
      center: false,
    },
    {
      name: "Block",
      selector: (row) => row.blockName,
      accessor: "blockId",
      sortable: true,
      center: false,
    },
    {
      name: "Phone Number",
      selector: (row) => row.phoneNumber,
      accessor: "phoneNumber",
      sortable: true,
      center: false,
    },
    {
      name: "Gender",
      selector: (row) => row.gender,
      accessor: "gender",
      sortable: true,
      center: false,
    },
    {
      name: "DOB",
      selector: (row) => row.dob,
      accessor: "dob",
      sortable: true,
      center: false,
    },
    {
      name: "Age",
      selector: (row) => row.age,
      accessor: "age",
      sortable: true,
      center: false,
    },
    {
      name: "Income Group",
      selector: (row) => row.BPLORAPL,
      accessor: "BPLORAPL",
      sortable: true,
      center: false,
    },
    {
      name: "Cast Category",
      selector: (row) => row.castCategory,
      accessor: "castCategory",
      sortable: true,
      center: false,
    },
    {
      name: "Father Name",
      selector: (row) => row.fatherName,
      accessor: "fatherName",
      sortable: true,
      center: false,
    },
    {
      name: "Qualification",
      selector: (row) => row.qualification,
      accessor: "qualification",
      sortable: true,
      center: false,
    },
    {
      name: "Disability",
      selector: (row) => row.disability,
      accessor: "disability",
      sortable: true,
      center: false,
    },
    {
      name: "Marital Status",
      selector: (row) => row.maritalStatus,
      accessor: "maritalStatus",
      sortable: true,
      center: false,
    },
    {
      name: "Organisation Name",
      selector: (row) => row.organisationName,
      accessor: "organisationName",
      sortable: true,
      center: false,
    },
    {
      name: "Location",
      selector: (row) => row.location,
      accessor: "location",
      sortable: true,
      center: false,
    },
    {
      name: "Salary",
      selector: (row) => row.salary,
      accessor: "salary",
      sortable: true,
      center: false,
    },
    {
      name: "Remark",
      selector: (row) => row.remark,
      accessor: "remark",
      sortable: true,
      center: false,
    },
    {
      name: "Batch Name",
      selector: (row) => row.batchName,
      accessor: "batchName",
      sortable: true,
      center: false,
    },

    {
      name: "Action",
      cell: (data) => (
        <>
          <button className="btn btn-primary btn-xs">Edit</button>
          <button
            className="btn btn-info btn-xs m-l-5"
            onClick={() => downloadSingleCSV(data)}
          >
            Export
          </button>
        </>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const projectDetails = {
    skill_development: {
      title: "Skill Development",
      linkPrefix: "/project/skill_development",
    },
    healthcare: { title: "Health Care", linkPrefix: "/project/healthcare" },
    sports: {
      title: "Sports",
      linkPrefix: "/project/sports",
    },
    art_and_culture: {
      title: "Art and Culture",
      linkPrefix: "/project/art_and_culture",
    },
    education: {
      title: "Education",
      linkPrefix: "/project/education",
    },
    watershed: {
      title: "Watershed",
      linkPrefix: "/project/watershed",
    },
    livelihoods: { title: "Livelihoods", linkPrefix: "/project/livelihoods" },
    women_empowerment: {
      title: "Women Empowerment",
      linkPrefix: "/project/women_empowerment",
    },
    infrastructure: {
      title: "Infrastructure",
      linkPrefix: "/project/infrastructure",
    },
    children_wellbeing_and_education: {
      title: "Children Well Being and Education",
      linkPrefix: "/project/children_wellbeing_and_education",
    },
    natural_wellfare: {
      title: "Natural Wellfare",
      linkPrefix: "/project/natural_wellfare",
    },
  };

  // useEffect(() => {
  //     async function fetchStatistics() {
  //         const res = await axiosInstance.get(`csr/skill-development/projects/${verticalId}/unique-coverage`);
  //         if (res.status) {
  //             setStatistics(res.data);
  //         }
  //     }
  //     fetchStatistics();
  // }, [verticalId])

  // useEffect(() => {
  //   async function fetchChart() {
  //     const res = await axiosInstance.get(
  //       `csr/skill-development/projects/food-and-beverage/batches/gender-count`
  //     );
  //     if (res.status) {
  //       let chartData = res.data.recArray.map((data)=>{
  //         return {
  //           label: data.batchName,
  //           data: {
  //             'Female' : data.FEMALE,
  //             'Male': data.MALE
  //           }
  //         }
  //       })
  //       setChart(chartData);
  //     }
  //   }
  //   fetchChart();
  // }, []);

  useEffect(() => {
    async function fetchProjects() {
      setProjectLoading(true);
      const res = await axiosInstance.get(
        "csr/project?verticalSlug=" + verticalId
      );
      if (res.status) {
        setProjectLoading(false);
        setProjects(res.data?.projects);
      }
    }
    fetchProjects();
  }, [verticalId]);

  const fetchCandidate = async (page, size = perPage) => {
    if (!projectId) {
      setCandidate([]);
      setTotalRows(0);
      return;
    }
    if (verticalId !== "healthcare") {
      setLoading(true);
      let url = `csr/skill-development/projects?projectSlug=${projectId}`;
      if (financialYearId != "") {
        url += `financialYearId=${financialYearId}&`;
      }
      if (sortField != "") {
        url += `sort=${sortField}&`;
      }
      if (sortOrder != "") {
        url += `order=${sortOrder}&`;
      }
      const res = await axiosInstance.get(url + candidateFilter);
      if (res.status) {
        setCandidate(res.data);
        setTotalRows(res.totalRows);
      }
      setLoading(false);
    }
  };
  // useEffect(() => {
  //   fetchCandidate(1, perPage);
  // }, [candidateFilter, projectId, sortOrder, financialYearId]);

  const handlePageChange = (page) => {
    fetchCandidate(page);
    setCurrentPage(page);
  };

  const handlePerRowsChange = async (newPerPage, page) => {
    fetchCandidate(page, newPerPage);
    setPerPage(newPerPage);
  };

  const sortFunction = (selectedColumn, sortDirection, sortedRows) => {
    let orders = {
      asc: "ascending",
      desc: "descending",
    };
    setSortField(selectedColumn.accessor);
    setSortOrder(orders[sortDirection]);
  };

  function convertArrayOfObjectsToCSV(array) {
    let result;

    const columnDelimiter = ",";
    const lineDelimiter = "\n";
    const keys = Object.keys(array[0]);

    result = "";
    result += keys.join(columnDelimiter);
    result += lineDelimiter;

    array.forEach((item) => {
      let ctr = 0;
      keys.forEach((key) => {
        if (ctr > 0) result += columnDelimiter;

        result += item[key];

        ctr++;
      });
      result += lineDelimiter;
    });

    return result;
  }
  function downloadCSV() {
    const link = document.createElement("a");
    let csv = convertArrayOfObjectsToCSV(candidate);
    if (csv == null) return;

    const filename = "export.csv";

    if (!csv.match(/^data:text\/csv/i)) {
      csv = `data:text/csv;charset=utf-8,${csv}`;
    }

    link.setAttribute("href", encodeURI(csv));
    link.setAttribute("download", filename);
    link.click();
  }
  function downloadSingleCSV(item) {
    const link = document.createElement("a");
    let csv = convertArrayOfObjectsToCSV([item]);
    if (csv == null) return;

    const filename = "export.csv";

    if (!csv.match(/^data:text\/csv/i)) {
      csv = `data:text/csv;charset=utf-8,${csv}`;
    }

    link.setAttribute("href", encodeURI(csv));
    link.setAttribute("download", filename);
    link.click();
  }

  const getChartSearies = (data) => {
    let chartData = [];
    Object.keys(data).forEach((key) => {
      let newData = data[key];
      chartData.push(newData);
    });
    return chartData;
  };

  const getChartOption = (data) => {
    let chartData = [];
    Object.keys(data).forEach((key) => {
      chartData.push(key);
    });
    return {
      labels: chartData,
      chart: {
        type: "donut",
        height: 300,
      },
      dataLabels: {
        enabled: false,
      },
      legend: {
        formatter: function (val, opts) {
          return val + " - " + opts.w.globals.series[opts.seriesIndex];
        },
        position: "bottom",
      },
      fill: {
        type: "gradient",
      },
      plotOptions: {
        pie: {
          startAngle: -90,
          endAngle: 270,
        },
      },
      colors: [],
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 200,
            },
          },
          breakpoint: 360,
          options: {
            chart: {
              height: 280,
            },
          },
        },
      ],
    };
  };

  const changeProjectName = (p) => {
    history(`${process.env.PUBLIC_URL}/project/${verticalId}/${p}`);
  };

  if (projectLoading) {
    return (
      <Container
        className="d-flex justify-content-center align-items-center"
        style={{ height: "100vh" }}
      >
        <Spinner color="primary" />
      </Container>
    );
  }
  console.log("projectDetails[verticalId]", projectDetails[verticalId]);

  return (
    <>
      {verticalId && !projectId && (
        <Container>
          <Breadcrumbs
            mainTitle={projectDetails[verticalId].title}
            parent="Vericals"
            title={projectDetails[verticalId].title}
          />
        </Container>
      )}
      {/* project page */}
      {verticalId === "healthcare" && projectId && (
        <HealthCare projectId={projectId} verticalId={verticalId} />
      )}
      {verticalId === "skill_development" && projectId && (
        <SkillDevelopment projectId={projectId} verticalId={verticalId} />
      )}
      {verticalId === "women_empowerment" && projectId && (
        <WomenEmpowerment projectId={projectId} verticalId={verticalId} />
      )}
      {verticalId === "art_and_culture" && projectId && (
        <ArtAndCulture projectId={projectId} verticalId={verticalId} />
      )}
      {verticalId === "education" && projectId && (
        <Education projectId={projectId} verticalId={verticalId} />
      )}
      {verticalId === "watershed" && projectId && (
        <Watershed projectId={projectId} verticalId={verticalId} />
      )}
      {verticalId === "sports" && projectId && (
        <Sports projectId={projectId} verticalId={verticalId} />
      )}
      {/* vertical page */}
      {!projectId && projectDetails[verticalId] && (
        <ProjectLanding
          projects={projects}
          title={projectDetails[verticalId].title}
          linkPrefix={projectDetails[verticalId].linkPrefix}
        />
      )}
      {verticalId === "skill_development" && !projectId && (
        <SkillDevelopmentFull projectSlug={verticalId} />
      )}
      {verticalId === "healthcare" && !projectId && (
        <HealthCareFull projectSlug={verticalId} />
      )}
      {verticalId === "art_and_culture" && !projectId && (
        <ArtAndCultureFull projectSlug={verticalId} />
      )}
      {verticalId === "education" && !projectId && (
        <EducationFull projectSlug={verticalId} />
      )}
      {verticalId === "watershed" && !projectId && (
        <WatershedFull projectSlug={verticalId} />
      )}
      {verticalId === "sports" && !projectId && (
        <SportsFull projectSlug={verticalId} />
      )}
      {/* {verticalId === "women_empowerment" && !projectId && (
        <WomenEmpowermentFull projectSlug={verticalId} />
      )} */}
      {/* {verticalId === "women_empowerment" &&
        projectId === "shg" &&
        !subProjectId && <SHG projectId={projectId} />} */}
      {/* {verticalId === "women_empowerment" &&
        projectId === "shg" &&
        subProjectId && <ShgDetails projectId={projectId} />} */}
      {/* {verticalId === 'healthcare' && projectId && (
        <HealthCare projectId={projectId} />
      )} */}
      {/* {verticalId === 'skill_development' && projectId && (
        <SkillDevelopment projectId={projectId} />
      )} */}

      {/* <Row className="general-widget">
          <Col>
            <Card className='b-primary mb-4'>
              <CardBody className="py-3 shadow">
                <Row>
                  <Col>
                    <Label className="col-form-label f-w-600 header-text-primary">Financial Year</Label>
                    <Input type="select" name="select" className="form-control form-select input-air-primary" value={financialYearId} onChange={(e) => {setFinancialYearId(e.target.value);}}>
                      <option value='' >Select Financial Year</option>
                      {financialYears.map((el, index) => (
                        <option value={el.financialYearId} key={index}>{el.year}</option>
                      ))}
                    </Input>
                  </Col>
                  <Col>
                    <Label className="col-form-label f-w-600 header-text-primary">Project</Label>
                    <Input type="select" name="select" className="form-control form-select input-air-primary" value={projectId} onChange={(event)=>changeProjectName(event.target.value)}>
                      <option value='' >Select Project</option>
                      {projects.map((row, index) => (<option key={index} value={row.projectId}>{row.projectName}</option>))}
                    </Input>
                  </Col>
                </Row>
              </CardBody>
            </Card>
            <Card className='mb-4'>
              <CardHeader onClick={() => setOpenAdvanceSearch(!openAdvanceSearch)} className="bg-primary py-3">
                <h5 className="fs-6 my-0">Advance Search</h5>
              </CardHeader>
              {openAdvanceSearch === true ? (
                <CardBody className="py-2 shadow">
                  <Formik
                    initialValues={{ email: "", candidateName: "", gender: "", district: "", block: "", grampanchayat: "", village: "", age: "" }}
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

                      setCandidateFilter(newValue)
                    }}
                  >
                    {({ isSubmitting, setFieldValue }) => (
                      <FormikForm>
                        <Row className="general-widget">
                          <Col sm="6" lg="3">
                            <FormGroup>
                              <Label className="col-form-label f-w-600 f-w-600">Email</Label>
                              <Field
                                type="email"
                                name="email"
                                className="form-control input-air-primary"
                              />
                              <ErrorMessage name="email" component="div" />
                            </FormGroup>
                          </Col>
                          <Col sm="6" lg="3">
                            <FormGroup>
                              <Label className="col-form-label f-w-600">Name</Label>
                              <Field
                                type="text"
                                name="candidateName"
                                className="form-control input-air-primary"
                              />
                              <ErrorMessage name="candidateName" component="div" />
                            </FormGroup>
                          </Col>
                          <Col sm="6" lg="3">
                            <FormGroup>
                              <Label className="col-form-label f-w-600">Gender</Label>
                              <Field as="select" className="form-control input-air-primary" name="gender">
                                <option value="">Select</option>
                                <option value="MALE">Male</option>
                                <option value="FeMALE">Female</option>
                              </Field>
                              <ErrorMessage name="gender" component="div" />
                            </FormGroup>
                          </Col>
                          <Col sm="6" lg="3">
                            <FormGroup>
                              <Label className="col-form-label f-w-600">District</Label>
                              <Field
                                type="text"
                                name="district"
                                className="form-control input-air-primary"
                              />
                              <ErrorMessage name="district" component="div" />
                            </FormGroup>
                          </Col>
                          <Col sm="6" lg="3">
                            <FormGroup>
                              <Label className="col-form-label f-w-600">Block</Label>
                              <Field
                                type="text"
                                name="block"
                                className="form-control input-air-primary"
                              />
                              <ErrorMessage name="block" component="div" />
                            </FormGroup>
                          </Col>
                          <Col sm="6" lg="3">
                            <FormGroup>
                              <Label className="col-form-label f-w-600">Grampanchayat</Label>
                              <Field
                                type="text"
                                name="grampanchayat"
                                className="form-control input-air-primary"
                              />
                              <ErrorMessage name="grampanchayat" component="div" />
                            </FormGroup>
                          </Col>
                          <Col sm="6" lg="3">
                            <FormGroup>
                              <Label className="col-form-label f-w-600">Village</Label>
                              <Field
                                type="text"
                                name="village"
                                className="form-control input-air-primary"
                              />
                              <ErrorMessage name="village" component="div" />
                            </FormGroup>
                          </Col>
                          <Col sm="6" lg="3">
                            <FormGroup>
                              <Label className="col-form-label f-w-600">Age Range</Label>
                              <DatePicker
                                className="form-control input-air-primary"
                                selectsRange={true}
                                startDate={startDate}
                                endDate={endDate}
                                maxDate={new Date()}
                                showYearDropdown
                                yearDropdownItemNumber={50}

                                onChange={(update) => {
                                  setDateRange(update);
                                  const [startDateStr, endDateStr] = update;
                                  if (startDateStr != null && endDateStr != null) {
                                    setFieldValue('age', moment(startDateStr).format('YYYY/MM/DD') + '-' + moment(endDateStr).format('YYYY/MM/DD'))
                                  } else {
                                    setFieldValue('age', "")
                                  }

                                }}
                                isClearable={true}
                              />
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
                          <button
                            type="submit"
                            className="d-block  mt-2 btn btn-success"
                            disabled={isSubmitting}
                            onClick={() => downloadCSV()}
                          >
                            Export
                          </button>
                        </div>
                      </FormikForm>
                    )}
                  </Formik>
                </CardBody>
              ) : null}

            </Card>
            <Card className="shadow">
              <CardBody className="py-3">                
                <DataTable 
                  className='data-tables theme-scrollbar'
                  data={candidate} 
                  columns={candidateColumns}
                  striped={true}
                  pagination
                  paginationServer 
                  paginationTotalRows={totalRows} 
                  onChangeRowsPerPage={handlePerRowsChange} 
                  onChangePage={handlePageChange}
                  sortServer={true}
                  onSort={sortFunction}
                  progressPending={loading}
                  fixedHeader
                  fixedHeaderScrollHeight="400px"
                  pointerOnHover
                  responsive
                  highlightOnHover
              />
              </CardBody>
            </Card>
          </Col>
        </Row> */}
      {/* {chart != null && (
          <div className="shadow-lg">
          <h5 className="fs-5 my-0 p-3 text-primary text-center">Thematic Area Covered</h5>
          <Row className="general-widget justify-content-center px-3">
            {chart.map((c, index) => (
              <Col key={index} xs={12} sm={6} md={4} lg={3} className="mb-2">
                <Card className="border-primary shadow-lg">
                  <CardBody className="d-flex flex-column align-items-center">
                    <h5 className="mb-3 text-primary">{c.label}</h5>
                    <div className="chart-holder w-100 d-flex justify-content-center">
                      <Chart
                        options={getChartOption(c.data)}
                        series={getChartSearies(c.data)}
                        type="donut"
                        height={250}
                        width={'100%'}
                      />
                    </div>
                  </CardBody>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
        
        )} */}
      {/* {statistics != null && (
          <>
            <H4>Project Impact Highlights</H4>
            <Row className="general-widget">
              <Col sm="6" lg="3">
                <Card className={`o-hidden card`}>
                  <CardHeader className="pb-0">
                    <div className="d-flex">
                      <div className="flex-grow-1">
                        <P
                          attrPara={{
                            className: `square-after f-w-600 header-text-primary`,
                          }}
                        >
                          Block And Panchayat<i className="fa fa-circle"> </i>
                        </P>
                        <H4>{statistics.uniqueBlockAndPanchayatCount}</H4>
                      </div>
                      <div className="d-flex static-widget">
                        <Briefcase />
                      </div>
                    </div>
                  </CardHeader>
                  <CardBody className="pt-0"></CardBody>
                </Card>
              </Col>
              <Col sm="6" lg="3">
                <Card className={`o-hidden card`}>
                  <CardHeader className="pb-0">
                    <div className="d-flex">
                      <div className="flex-grow-1">
                        <P
                          attrPara={{
                            className: `square-after f-w-600 header-text-primary`,
                          }}
                        >
                          Panchayat<i className="fa fa-circle"> </i>
                        </P>
                        <H4>{statistics.uniquePanchayatCount}</H4>
                      </div>
                      <div className="d-flex static-widget">
                        <Briefcase />
                      </div>
                    </div>
                  </CardHeader>
                  <CardBody className="pt-0"></CardBody>
                </Card>
              </Col>
              <Col sm="6" lg="3">
                <Card className={`o-hidden card`}>
                  <CardHeader className="pb-0">
                    <div className="d-flex">
                      <div className="flex-grow-1">
                        <P
                          attrPara={{
                            className: `square-after f-w-600 header-text-primary`,
                          }}
                        >
                          Village<i className="fa fa-circle"> </i>
                        </P>
                        <H4>{statistics.uniqueVillageCount}</H4>
                      </div>
                      <div className="d-flex static-widget">
                        <Briefcase />
                      </div>
                    </div>
                  </CardHeader>
                  <CardBody className="pt-0"></CardBody>
                </Card>
              </Col>
            </Row>
          </>
        )} */}
      {/* {projects.length > 0 && (
          <div className="py-0 px-2 my-4 shadow-lg">
            <h5 className="fs-5 my-0 p-3 text-primary text-center">Project List</h5>
            <Row className="general-widget">
              <Col>
                <Card className={`o-hidden card`}>
                  <CardBody>
                    <div className="table-responsive theme-scrollbar">
                      <Table className="table table-hover table-bordered">
                        <thead className="table-primary">
                          <tr>
                            <th scope="col">Name</th>
                            <th scope="col">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {projects.map((row, index) => (
                            <tr key={index}>
                              <td className="align-middle">{row.projectName}</td>
                              <td className="align-middle">
                                <div className="d-flex align-items-center justify-content-between">
                                  <span className="badge bg-primary text-white p-1 me-2">
                                    Completion : 100%
                                  </span>
                                  <button className="btn btn-outline-success btn-border-none">
                                    Approved
                                  </button>
                                  <button className="btn btn-outline-primary btn-sm me-2">
                                    Stages
                                  </button>
                                  <button className="btn btn-outline-info btn-sm me-2">
                                    Edit
                                  </button>
                                  <button className="btn btn-outline-danger btn-sm me-2">
                                    Delete
                                  </button>
                                  <button className="btn btn-outline-primary btn-sm">
                                    Documents
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </Table>
                    </div>
                  </CardBody>
                </Card>
              </Col>
            </Row>
          </div>
        )} */}
    </>
  );
};
export default Index;
