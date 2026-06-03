import React, { useEffect, useState } from "react";
import Highcharts from "highcharts";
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
  Spinner,
  CardTitle,
} from "reactstrap";
import { Breadcrumbs, Image } from "../../AbstractElements";
import AddImage from "../../Common/Component/addImage";
// import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik";
// import { FormGroup, Label } from "reactstrap";
import { paginationPerPage } from "../../Config/Config";
import Add from "./add";
import Edit from "./edit";
// import View from './view'
import { useAppSelector } from "../../Redux/hooks";
import { dateFormat, dateFormatUTC, truncateString } from "../../utils/utility";
import DataTable from "react-data-table-component";
import { Home, Plus, Search, UserCheck, Users, X } from "react-feather";
import { Link } from "react-router-dom";
import ChartCard from "../../Common/Component/ChartCard";
import HeatMap from "../../Common/Component/HeatMap";
import Slider from "react-slick";
import ImageModal from "../../Common/Component/ImageModal";
import ShgMembers from "./ShgMembers";
import View from "./view";

const Index = ({ projectId }) => {
  const verticals = useAppSelector((state) => state.common.verticals);
  const financialFilter = useAppSelector(
    (state) => state.headerFilter.financialYearId
  );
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
  const [villageList, setvillageList] = useState([]);
  const [markers, setMarkers] = useState([]);
  const [dragging, setDragging] = useState(false);
  const [imageModal, setImageModal] = useState(false);
  const [selectedImg, setSelectedImg] = useState(null);
  const [addImageModal, setaddImageModal] = useState(false);
  const [keyword, setKeyword] = useState("");

  const [disableSearch, setdisableSearch] = useState(true);
  // highlights states
  const [highlights, setHighlights] = useState({});
  const [loadingHighlights, setLoadingHighlights] = useState(false);
  // chart states
  const [loadingCategoryWiseCount, setLoadingCategoryWiseCount] =
    useState(false);
  const [loadingFormationWiseCount, setLoadingFormationWiseCount] =
    useState(false);
  const [loadingMonthWiseBeneficiary, setLoadingMonthWiseBeneficiary] =
    useState(false);
  const [categoryWiseCount, setCategoryWiseCount] = useState();
  const [formationWiseCount, setFormationWiseCount] = useState();
  const [monthWiseBeneficiary, setMonthWiseBeneficiary] = useState();
  const [expandedRowId, setExpandedRowId] = useState(1);

  const handleExpand = (row) => {
    setExpandedRowId((prevId) => (prevId === row.id ? null : row.id));
  };

  const statAr = [
    {
      title: "GP Covered",
      amount: highlights.GPcovered,
      icon: <Home />,
      color: "red-card",
    },
    {
      title: "Villages Covered",
      amount: highlights.VillageCovered,
      icon: <Home />,
      color: "blue-card",
    },
    {
      title: "No. of SHG created",
      amount: highlights.shgCovered,
      icon: <Users />,
      color: "green-card",
    },
    {
      title: "No. of SHG members",
      amount: highlights.shgMembers,
      icon: <UserCheck />,
      color: "yellow-card",
    },
  ];

  const datatableColumns = [
    {
      name: "SHG Name",
      selector: (row) => row.shg_name,
      accessor: "shg_name",
      sortable: true,
      center: false,
      grow: 1,
    },
    {
      name: "Formation Date",
      selector: (row) => dateFormatUTC(row.shg_formation_date),
      accessor: "shg_formation_date",
      sortable: true,
      center: false,
      grow: 1,
    },
    {
      name: "Formed by",
      selector: (row) => row.shg_formed_by,
      accessor: "shg_formed_by",
      sortable: true,
      center: false,
      grow: 1,
    },
    {
      name: "Category",
      selector: (row) => row.category,
      accessor: "category",
      sortable: true,
      center: false,
      grow: 1,
    },
    {
      name: "Hamlet",
      selector: (row) => row.hamlet ?? "N/A",
      accessor: "hamlet",
      sortable: true,
      center: false,
      grow: 1,
    },
    {
      name: "Village Name",
      selector: (row) => row.Area?.area_name ?? "N/A",
      accessor: "villageName",
      sortable: true,
      center: false,
      grow: 1,
    },
    {
      name: "Action",
      selector: (row) => (
        <div className="gap-2 d-flex">
          <button
            className="btn btn-primary btn-sm"
            onClick={() => {
              setSelected(row);
              // console.log(row);
              setOpenEditModal(true);
            }}
          >
            Edit
          </button>
          {"     "}
          <button
            className="btn btn-info btn-sm text-white m-l-5"
            onClick={() => {
              setSelected(row);
              setOpenViewModal(true);
            }}
          >
            View Details
          </button>
        </div>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      // button: true,
      center: true,
      grow: 2,
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    beforeChange: () => setDragging(true),
    afterChange: () => setDragging(false),
    adaptiveHeight: true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2, slidesToScroll: 1 } },
      { breakpoint: 600, settings: { slidesToShow: 1, slidesToScroll: 1 } },
    ],
  };

  const getAllVillageList = async () => {
    let url = `lrms/areas`;

    const res = await axiosInstance.get(url);
    if (res.status) {
      // setvillageList(res.data);

      setvillageList(
        res.data.map((item) => ({
          id: item.id,
          name: item.area_name,
        }))
      );
    }
  };

  const fetchShg = async (page, size = perPage, searchKeyword = keyword) => {
    setLoading(true);
    let url = `csr/shg-list?page=${page}&limit=${size}&`;
    if (financialFilter !== "") {
      url += `&FyYear=${financialFilter}`;
    }
    if (sortField !== "") {
      url += `&sort=${sortField}`;
    }
    if (sortOrder !== "") {
      url += `&order=${sortOrder}`;
    }
    if (searchKeyword !== "") {
      url += `&keyword=${searchKeyword}`;
    } else {
      setdisableSearch(true);
    }
    const res = await axiosInstance.get(url);
    if (res.status) {
      // console.log("data",res.data);
      setCandidate(res.data);
    }
    setTotalRows(res.totalRows);
    setLoading(false);
  };

  const fetchSHGCategoryWiseCount = async (financialFilter) => {
    setLoadingCategoryWiseCount(true);
    let url = `csr/woman_empowermanet_shg_caste_wise_count?`;
    if (financialFilter !== "") {
      url += `FyYear=${financialFilter}&`;
    }
    const res = await axiosInstance.get(url);
    if (res.status) {
      // console.log("Category wise", res.data);
      setCategoryWiseCount({
        chart: {
          type: "pie",
          backgroundColor: "transparent",
          plotShadow: false,
        },
        title: {
          text: "",
        },
        credits: {
          enabled: false,
        },
        tooltip: {
          pointFormat: "<b>{point.name}</b>: {point.y}",
        },
        accessibility: {
          point: {
            valueSuffix: "%",
          },
        },
        plotOptions: {
          pie: {
            allowPointSelect: true,
            cursor: "pointer",
            dataLabels: {
              useHTML: true,
              enabled: true,
              format:
                "<b>{point.name}</b>:{point.y}</br> percent: {point.percentage:.1f}%",
              style: {
                color: "#333",
                fontSize: "12px",
                fontWeight: "bold",
                textOutline: "none",
              },
            },
            showInLegend: true,
            borderColor: "#fff",
            borderWidth: 2,
            shadow: true,
          },
        },
        series: [
          {
            name: "Count",
            colorByPoint: true,
            data: [
              {
                name:
                  res.data[0].caste === "GN" ? "GENERAL" : res.data[0].caste,
                y: res.data[0].count,
              },
              {
                name:
                  res.data[1].caste === "GN" ? "GENERAL" : res.data[1].caste,
                y: res.data[1].count,
              },
              {
                name:
                  res.data[2].caste === "GN" ? "GENERAL" : res.data[2].caste,
                y: res.data[2].count,
              },
              {
                name:
                  res.data[3].caste === "GN" ? "GENERAL" : res.data[3].caste,
                y: res.data[3].count,
              },
            ],
          },
        ],
        legend: {
          itemStyle: {
            fontWeight: "bold",
            fontSize: "13px",
          },
        },
      });
    }
    setLoadingCategoryWiseCount(false);
  };

  const fetchSHGFormationWiseCount = async (financialFilter) => {
    setLoadingFormationWiseCount(true);
    let url = `csr/woman_empowermanet_shg_formed_by_bar_chart?`;
    if (financialFilter !== "") {
      url += `FyYear=${financialFilter}&`;
    }

    try {
      const res = await axiosInstance.get(url);

      if (res?.status) {
        const formedByList = res.data.map((item) => item.formed_by);
        const counts = res.data.map((item) => item.count);
        // console.log(counts, formedByList);

        let chartOptions = {
          chart: {
            type: "column",
          },
          credits: {
            enabled: false,
          },
          title: {
            text: "",
          },
          xAxis: {
            categories: formedByList,
            title: {
              text: "Formed By",
            },
          },
          yAxis: {
            min: 0,
            title: {
              text: "SHG Count",
            },
            stackLabels: {
              enabled: true,
              style: {
                fontWeight: "bold",
                color:
                  (Highcharts.defaultOptions.title.style &&
                    Highcharts.defaultOptions.title.style.color) ||
                  "gray",
              },
            },
          },
          legend: {
            align: "center",
            verticalAlign: "bottom",
            backgroundColor:
              Highcharts.defaultOptions.legend.backgroundColor || "#FFFFFF",
            shadow: false,
          },
          tooltip: {
            headerFormat: "<b>{point.x}</b><br/>",
            pointFormat:
              "{series.name}: {point.y}<br/>Total: {point.stackTotal}",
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
              name: "Groups",
              data: counts,
              color: "#1f77b4",
            },
          ],
        };
        setFormationWiseCount(chartOptions);
      }
    } catch (error) {
      console.error("Error fetching formedBy data:", error);
    } finally {
      setLoadingFormationWiseCount(false);
    }
  };

  const fetchHiglights = async (financialFilter) => {
    setLoadingHighlights(true);
    let url = `/csr/shg_impact_highlights?`;
    if (financialFilter !== "") {
      url += `FyYear=${financialFilter}&`;
    }
    const res = await axiosInstance.get(url);
    if (res.status) {
      setHighlights(res.data);
    }
    setLoadingHighlights(false);
  };

  const fetchBlock = async (page, size = perPage) => {
    setLoading(true);
    let url = `lrms/areas`;
    if (sortField !== "") {
      url += `sort=${sortField}&`;
    }
    if (sortOrder !== "") {
      url += `order=${sortOrder}`;
    }
    const res = await axiosInstance.get(url);
    if (res.status && res.data.length > 0) {
      let mapData = [];
      res.data.forEach((item) => {
        mapData.push({
          id: item.id,
          area_name: item.area_name,
          lat: item.latitude,
          lng: item.longitude,
        });
      });
      setMarkers(mapData);
    }
    setLoading(false);
  };

  const fetchSHGMonthlyCount = async (financialFilter) => {
    setLoadingMonthWiseBeneficiary(true);
    let url = `csr/woman_empowermanet_shg_month_wise_beneficiary?`;
    if (financialFilter !== "") {
      url += `FyYear=${financialFilter}&`;
    }
    const res = await axiosInstance.get(url);
    if (res.status) {
      let formationDates = [];
      let counts = [];
      formationDates = res.data.map((item) => {
        return item.formation_date;
      });
      counts = res.data.map((item) => item.count);

      setMonthWiseBeneficiary({
        chart: {
          type: "spline",
          backgroundColor: "rgba(255,255,255,0)",
          animation: true,
        },
        title: {
          text: "",
        },
        credits: {
          enabled: false,
        },
        xAxis: {
          categories: formationDates,
          gridLineColor: "rgba(200, 200, 200, 0.2)",
          lineColor: "#999",
          tickColor: "#999",
        },
        yAxis: {
          title: {
            text: "Number of Beneficiary",
            style: { color: "#333", fontSize: "14px" },
          },
          gridLineColor: "rgba(200, 200, 200, 0.2)",
        },
        series: [
          {
            name: "Benefited Users",
            data: counts,
            color: {
              linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
              stops: [
                [0, "#F59E0B"],
                [1, "#FFB300"],
              ],
            },
            lineWidth: 3,
            marker: {
              enabled: true,
              radius: 6,
              fillColor: "#F59E0B",
              lineWidth: 2,
              lineColor: "#FFF",
            },
            shadow: true,
            dataLabels: {
              enabled: true,
              style: {
                color: "#333",
                fontSize: "12px",
              },
            },
          },
        ],
        tooltip: {
          backgroundColor: "rgba(0, 0, 0, 0.75)",
          borderColor: "#F59E0B",
          style: {
            color: "#FFF",
          },
        },
      });
    }
    setLoadingMonthWiseBeneficiary(false);
  };

  // useEffect(() => {
  //   fetchShg(1, perPage);
  //   getAllVillageList();
  // }, [sortOrder]);

  const handlePageChange = (page) => {
    fetchShg(page);
    setCurrentPage(page);
  };

  const handlePerRowsChange = async (newPerPage, page) => {
    fetchShg(page, newPerPage);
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
    fetchShg(currentPage, perPage);
    getAllVillageList();
  }, [sortOrder, reload]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchShg(1);
    }, 300);
    return () => {
      clearTimeout(timeoutId);
    };
  }, [pageFilter]);

  useEffect(() => {
    // fetchgallaryFiles();
    fetchBlock();
    fetchHiglights(financialFilter);
    fetchSHGCategoryWiseCount(financialFilter);
    fetchSHGFormationWiseCount(financialFilter);
    fetchSHGMonthlyCount(financialFilter);
  }, [financialFilter,reload]);

  const inputChangeHandler = (e) => {
    setKeyword(e.target.value);
    if (e.target.value !== "") {
      setdisableSearch(false);
    } else {
      setdisableSearch(true);
    }
  };

  const handleImageClick = (img) => {
    if (!dragging) {
      setSelectedImg(img);
      setImageModal(true);
      // console.log(img);
    }
  };

  // random skill development images
  const imageUrls = Array.from(
    { length: 10 },
    (_, index) =>
      `https://highlandenergynig.com/random-image/index.php?type=skills&v=${index}`
  );

  useEffect(() => {
    if (candidate.length > 0) {
      setExpandedRowId(candidate[0].id); // Expands the first row by default
    }
  }, [candidate]);

  // console.log("shg", candidate);

  return (
    <Container>
      <Breadcrumbs
        mainTitle={projectId}
        parent="Vericals"
        title="Women Empowerment"
      />
      <Row>
        <Col className="mb-4">
          <button
            className="btn btn-primary btn-sm"
            style={{ float: "right" }}
            onClick={() => setAddModal(true)}
          >
            <Plus size={22} /> Add SHG
          </button>
        </Col>
      </Row>
      <Row className="dashboard-stat">
        {statAr.map((val, index) => (
          <Col sm="6" lg="3" key={index}>
            <div className={`stat-card ${val.color}`}>
              <div className="stat-card-details">
                <div className="stat-card-details-number">
                  {loadingHighlights ? (
                    <Spinner color="dark" size="sm" />
                  ) : (
                    val.amount
                  )}
                </div>
                <div className="stat-card-details-text">{val.title}</div>
              </div>
              <div className="stat-card-icon">{val.icon}</div>
            </div>
          </Col>
        ))}
      </Row>
      <Row>
        <Col md={6}>
          <ChartCard
            title="Category Wise Count"
            isLoading={loadingCategoryWiseCount}
            chartOptions={categoryWiseCount}
          />
        </Col>
        <Col md={6}>
          <ChartCard
            title="Formation Wise Count"
            isLoading={loadingFormationWiseCount}
            chartOptions={formationWiseCount}
          />
        </Col>
      </Row>
      <Row>
        <Col md={12}>
          <Card className="custom-card shadow-lg">
            <CardBody className="custom-card-body">
              <CardTitle className="custom-card-title">
                Village Wise Heat Map Data
              </CardTitle>
              {markers.length > 0 && (
                <HeatMap
                  heatmapData={markers}
                  center={{ lat: 19.6222, lng: 83.503349 }}
                  icon={{
                    path: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z M12 11.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z",
                    fillColor: "red",
                    fillOpacity: 0.8,
                    scale: 1,
                    strokeColor: "white",
                    strokeWeight: 1,
                  }}
                />
              )}
            </CardBody>
          </Card>
        </Col>
      </Row>
      <Row>
        <Col md={12}>
          <ChartCard
            title="Month Wise Beneficiary"
            isLoading={loadingMonthWiseBeneficiary}
            chartOptions={monthWiseBeneficiary}
          />
        </Col>
      </Row>
      <Row>
        <Col sm="12">
          <Card className="custom-card shadow-lg">
            <CardHeader className="custom-card-body">
              <CardTitle className="custom-card-title">
                Project Gallery
              </CardTitle>
            </CardHeader>
            <CardBody className="pt-3">
              {/* <SliderComponent images={galleryFiles} /> */}

              {/* random images */}
              <Row>
                <Col className="mb-4">
                  <button
                    className="btn btn-primary btn-sm"
                    style={{ float: "right" }}
                    onClick={() => setaddImageModal(true)}
                  >
                    <Plus size={22} /> Add Image
                  </button>
                </Col>
              </Row>
              <Slider {...settings} className="ps-3">
                {imageUrls.map((img, index) => (
                  <div key={index} onClick={() => handleImageClick(img)}>
                    <figure className="img-hover hover-3 m-2">
                      <Image
                        attrImage={{
                          className: "img-fluid",
                          src: img,
                          alt: "",
                          style: {
                            width: "100%",
                            height: "200px",
                            objectFit: "cover",
                          },
                        }}
                      />
                    </figure>
                  </div>
                ))}
              </Slider>
            </CardBody>
          </Card>
        </Col>
      </Row>
      <Row>
        <Col sm="12">
          <Card className="custom-card shadow-lg">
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
                      id="searchSHG"
                      name="searchSHG"
                      placeholder="Search by SHG Name"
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
                    onClick={() => fetchShg(1, perPage)}
                  >
                    <Search color="#ffffff" />
                  </button>
                  <button
                    className="btn btn-light btn-sm"
                    onClick={() => {
                      setKeyword("");
                      fetchShg(1, perPage, "");
                    }}
                  >
                    <X color="black" />
                  </button>
                </Col>
              </Row>
            </CardHeader>
            <CardBody className="custom-card-body">
              <DataTable
                className="data-tables theme-scrollbar"
                data={candidate}
                columns={datatableColumns}
                striped={true}
                expandableRows
                expandableRowExpanded={(row) => row.id === expandedRowId} // Ensures only one row expands at a time
                onRowExpandToggled={(toggleState, row) => handleExpand(row)}
                expandableRowsComponent={({ data }) => (
                  <ShgMembers data={data.shg_members} shgId={data.id} setReload={setReload}/>
                )}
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
          villageList={villageList}
        />
      )}
      {openEditModal && (
        <Edit
          setOpenModal={setOpenEditModal}
          openModal={openEditModal}
          setReload={setReload}
          data={selected}
          villageList={villageList}
        />
      )}
      {addImageModal && (
        <AddImage
          setaddImageModal={setaddImageModal}
          addImageModal={addImageModal}
          verticalId={"SHG"}
          projectId={projectId}
        />
      )}
      {!dragging && imageModal && (
        <ImageModal
          setImageModal={setImageModal}
          imageModal={imageModal}
          selectedImg={selectedImg}
          setSelectedImg={setSelectedImg}
        />
      )}
      {openViewModal && (
        <View
          setViewModal={setOpenViewModal}
          viewModal={openViewModal}
          data={selected}
        />
      )}
    </Container>
  );
};
export default Index;
