import React, { Fragment, useEffect, useState, useContext } from "react";
import { Card, CardHeader, Col, Container, Row, CardBody } from "reactstrap";
import { H4, Breadcrumbs } from "../../AbstractElements";
import { FormGroup, Label } from "reactstrap";
import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik";
import DatePicker from "react-datepicker";
import moment from "moment";
import Add from "./add";
import axiosInstance from "../../Services/AxiosInstance";
import { paginationPerPage } from "../../Config/Config";
import Pagination from "rc-pagination";

import "react-datepicker/dist/react-datepicker.css";
import "./style.scss";
import CustomizerContext from "../../Helper/Customizer";
import { Plus } from "react-feather";

const Gallery = () => {
  // const { setTogglSidebar } = useContext(CustomizerContext)
  const [dateRange, setDateRange] = useState([null, null]);
  const [startDate, endDate] = dateRange;

  const [addModal, setAddModal] = useState(false);
  const [reload, setReload] = useState("");

  const [images, setImages] = useState([]);
  const [videos, setVideos] = useState([]);

  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [perPage, setPerPage] = useState(paginationPerPage);
  const [currentPage, setCurrentPage] = useState(1);

  const [galleryFilter, setGalleryFilter] = useState("");
  const [verticals, setVerticals] = useState([]);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    async function fetchVerticals() {
      const res = await axiosInstance.get("csr/vertical");
      if (res.status) {
        setVerticals(res.data);
      }
    }
    fetchVerticals();
  }, []);

  // useEffect(() => {
  //     setTogglSidebar(true)
  // }, [])

  async function handleVerticalChange(verticalId) {
    if (verticalId === "") return;
    const res = await axiosInstance.get(
      `csr/project/?verticalId=${verticalId}`
    );
    if (res.status && res.data.projects.length > 0) {
      setProjects(res.data.projects);
    }
  }

  const fetchGallery = async (page, size = perPage) => {
    setLoading(true);
    const res = await axiosInstance.get(
      `csr/gallaryFiles?page=${page}&limit=${size}&` + galleryFilter
    );
    if (res.status) {
      const data = res.data;
      const galleryImages = data.filter((el) => el.fileType === "image");
      const galleryVidels = data.filter((el) => el.fileType === "video");
      setImages(galleryImages);
      setVideos(galleryVidels);
      setTotalRows(res.totalRows);
    }
    setLoading(false);
  };
  useEffect(() => {
    fetchGallery(1);
  }, [galleryFilter]);

  const handlePageChange = (page) => {
    fetchGallery(page);
    setCurrentPage(page);
  };

  const handlePerRowsChange = async (newPerPage, page) => {
    fetchGallery(page, newPerPage);
    setPerPage(newPerPage);
  };
  useEffect(() => {
    fetchGallery(1);
  }, [reload]);
  const PrevNextArrow = (current, type, originalElement) => {
    if (type === "prev") {
      return (
        <button>
          <i className="fa fa-angle-double-left"></i>
        </button>
      );
    }
    if (type === "next") {
      return (
        <button>
          <i className="fa fa-angle-double-right"></i>
        </button>
      );
    }
    return originalElement;
  };
  return (
    <Fragment>
      <Breadcrumbs mainTitle="Gallery" parent="Apps" title="Gallery" />
      <Container fluid={true} className="lrms-gallery">
        <Row>
          <Col sm="3">
            <Card>
              <CardHeader className="pb-0">
                <H4>Filters</H4>
              </CardHeader>
              <CardBody>
                <Formik
                  initialValues={{
                    verticalId: "",
                    projectId: "",
                    event: "",
                    dateFilter: "",
                  }}
                  onSubmit={async (values, { setSubmitting }) => {
                    let newValue = "";
                    Object.keys(values).forEach((key, index) => {
                      if (values[key] !== "") {
                        if (index > 0 && newValue !== "") {
                          newValue += "&";
                        }
                        // newValue[key] = values[key];
                        newValue += `${key}=${values[key]}`;
                      }
                    });
                    setGalleryFilter(newValue);
                  }}
                >
                  {({ isSubmitting, setFieldValue }) => (
                    <FormikForm>
                      <Row className="general-widget">
                        <Col lg={12}>
                          <FormGroup>
                            <Label className="col-form-label">Vertical</Label>
                            <Field
                              name="verticalId"
                              as="select"
                              className="form-control"
                              onChange={(e) => {
                                setFieldValue("verticalId", e.target.value);
                                handleVerticalChange(e.target.value);
                              }}
                            >
                              <option value="">Select Vertical</option>
                              {verticals.map((row, index) => (
                                <option key={index} value={row.verticalId}>
                                  {row.verticalName}
                                </option>
                              ))}
                            </Field>
                            <ErrorMessage name="verticalId" component="div" />
                          </FormGroup>
                        </Col>
                        <Col lg={12}>
                          <FormGroup>
                            <Label className="col-form-label">Project</Label>
                            <Field
                              name="projectId"
                              as="select"
                              className="form-control"
                              onChange={(e) => {
                                setFieldValue("projectId", e.target.value);
                              }}
                            >
                              <option value="">Select Project</option>
                              {projects.map((row, index) => (
                                <option key={index} value={row.projectId}>
                                  {row.projectName}
                                </option>
                              ))}
                            </Field>
                            <ErrorMessage name="projectId" component="div" />
                          </FormGroup>
                        </Col>
                        {/* <Col lg={12}>
                          <FormGroup>
                            <Label className="col-form-label">Event</Label>
                            <Field
                              as="select"
                              className="form-control"
                              name="event"
                            >
                              <option value="">Select</option>
                            </Field>
                            <ErrorMessage name="event" component="div" />
                          </FormGroup>
                        </Col>
                        <Col lg={12}>
                          <FormGroup>
                            <Label className="col-form-label">Date Range</Label>
                            <DatePicker
                              className="form-control"
                              selectsRange={true}
                              startDate={startDate}
                              endDate={endDate}
                              maxDate={new Date()}
                              showYearDropdown
                              yearDropdownItemNumber={50}
                              onChange={(update) => {
                                setDateRange(update);
                                const [startDateStr, endDateStr] = update;
                                if (
                                  startDateStr != null &&
                                  endDateStr != null
                                ) {
                                  setFieldValue(
                                    "dateFilter",
                                    moment(startDateStr).format("YYYY/MM/DD") +
                                      "-" +
                                      moment(endDateStr).format("YYYY/MM/DD")
                                  );
                                } else {
                                  setFieldValue("dateFilter", "");
                                }
                              }}
                              isClearable={true}
                            />
                          </FormGroup>
                        </Col> */}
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
            </Card>
          </Col>
          <Col sm="9">
            <Card>
              <CardHeader className="pb-0">
                <div className="gallery-header">
                  <div className="gallery-header-left">
                    <H4>Images</H4>
                  </div>
                  <div className="gallery-header-right">
                    <button
                      className="btn btn-primary btn-md"
                      onClick={() => setAddModal(true)}
                    >
                      <Plus size={20} /> Add
                    </button>
                  </div>
                </div>
              </CardHeader>
              <CardBody>
                <div className="gallery-main">
                  {images && images.length > 0 && (
                    <div>
                      <div className="gallery-main-image-section">
                        {images.map((image, index) => (
                          <div className="gallery-main-image" key={index}>
                            <img
                              alt={"image" + index}
                              src={image.path}
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = `https://highlandenergynig.com/random-image/index.php?type=skills&v=${index}`;
                              }}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {videos && videos.length > 0 && (
                    <div>
                      <H4>Video</H4>
                      <div className="gallery-main-video-section">
                        {videos.map((video, index) => (
                          <div className="gallery-main-video" key={index}>
                            <video width="200" height="150" controls>
                              <source src={video.path} type="video/mp4" />
                              Your browser does not support the video tag.
                            </video>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                {totalRows > 0 && (
                  <Pagination
                    className="pagination-data"
                    showTotal={(total, range) =>
                      `Showing ${range[0]}-${range[1]} of ${total}`
                    }
                    onChange={handlePageChange}
                    total={totalRows}
                    current={currentPage}
                    pageSize={perPage}
                    showSizeChanger={true}
                    itemRender={PrevNextArrow}
                    onShowSizeChange={handlePerRowsChange}
                  />
                )}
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
    </Fragment>
  );
};

export default Gallery;
