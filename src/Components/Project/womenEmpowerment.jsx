import React, { useState, useEffect } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  CardTitle,
  CardHeader,
  FormGroup,
  Label,
  Form,
  Input,
} from "reactstrap";
import { Breadcrumbs, H4, Image } from "../../AbstractElements";
import {
  GoogleMap,
  Marker,
  MarkerClusterer,
  useJsApiLoader,
} from "@react-google-maps/api";
import {
  Home,
  Search,
  User,
  UserCheck,
  UserPlus,
  Users,
  X,
} from "react-feather";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { ErrorMessage, Field, Formik, Form as FormikForm } from "formik";
import DataTable from "react-data-table-component";
import { paginationPerPage } from "../../Config/Config";
import axiosInstance from "../../Services/AxiosInstance";
import ChartCard from "../../Common/Component/ChartCard";
import GoogleMapComponent from "../../Common/Component/GoogleMapComponent";
import SliderComponent from "../../Common/Component/SliderComponent";
// import Add from "./add";
// import View from "./view";
import ReactGoogleMap from "../../Common/Component/ReactGoogleMap";
import HeatMap from "../../Common/Component/HeatMap";
import { Plus } from "react-feather";
import { dateFormat } from "../../utils/utility";
import ImageModal from "../../Common/Component/ImageModal";
import { useAppDispatch, useAppSelector } from "../../Redux/hooks";
import { fetchSkillDevChartsData } from "../../Redux/slices/skillDevSlice";
// import Heatmap from "../../Common/Component/GoogleMapComponent";
// import ReactGoogleMap from "../../Common/Component/ReactGoogleMap";
// import View from "../WomenEmpowerment/shgDetaills";

const WomenEmpowermentFull = ({ projectSlug }) => {
  const financialFilter = useAppSelector(
    (state) => state.headerFilter.financialYearId
  );
  // const chartData = useAppSelector((state) => state.chart.skillDevChartData);
  const [activeSlide, setActiveSlide] = useState(0);
  const [loading, setLoading] = useState(false);
  const [pageFilter, setPageFilter] = useState("");
  //loading states
  //chart data states
  const [loadingCategoryWiseCount, setLoadingCategoryWiseCount] =
    useState(false);
  const [loadingFormationWiseCount, setLoadingFormationWiseCount] =
    useState(false);
  const [loadingMonthWiseBeneficiary, setLoadingMonthWiseBeneficiary] =
    useState(false);
  const [monthwWiseBeneficiary, setMonthWiseBeneficiary] = useState();
  const [categoryWiseCount, setCategoryWiseCount] = useState();
  const [formationWiseCount, setFormationWiseCount] = useState();
  const [totalRows, setTotalRows] = useState(0);
  const [perPage, setPerPage] = useState(paginationPerPage);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [financialYearId, setFinancialYearId] = useState("");
  const [reload, setReload] = useState("");
  const [villageList, setvillageList] = useState([]);
  const [viewModal, setViewModal] = useState(false);
  const [galleryFiles, setGalleryFiles] = useState([]);
  const [beneficiaryList, setBeneficiaryList] = useState([]);
  const [selectedRow, setSelectedRow] = useState();
  const [dragging, setDragging] = useState(false);
  const [imageModal, setImageModal] = useState(false);
  const [selectedImg, setSelectedImg] = useState(null);
  const [statistics, setStatistics] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [disableSearch, setdisableSearch] = useState(true);

  const candidateColumns = [
    {
      name: "Candidate Name",
      selector: (row) => {
        try {
          const otherData = JSON.parse(row.other_data_a);
          return otherData["candidateName"];
        } catch (error) {
          console.error("Error parsing other_data_a:", error);
          return "N/A";
        }
      },
      accessor: "other_data_a",
      sortable: true,
      center: false,
      width: "25%",
      grow: 1.5,
    },
    {
      name: "Admission Date",
      selector: (row) => (row.adm_date ? dateFormat(row.adm_date) : "N/A"),
      accessor: "adm_date",
      sortable: true,
      center: true,
      width: "25%",
      grow: 1.5,
    },
    {
      name: "Age",
      selector: (row) => row.age,
      accessor: "age",
      sortable: true,
      center: true,
      width: "25%",
      grow: 1,
    },
    {
      name: "Category",
      selector: (row) => row.category,
      accessor: "other_data_a",
      sortable: true,
      center: true,
      width: "25%",
      grow: 1,
    },
    {
      name: "Gender",
      selector: (row) =>
        row.gender === "M" ? "Male" : row.gender === "F" ? "Female" : "Other",
      accessor: "gender",
      sortable: true,
      center: true,
      width: "25%",
      grow: 1,
    },
    {
      name: "Action",
      selector: (row) => (
        <>
          <button
            className="btn btn-info btn-sm m-l-5 text-white"
            onClick={() => {
              setSelectedRow(row);
              setViewModal(true);
              console.log("selected", row);
            }}
          >
            View Details
          </button>
        </>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      grow: 1,
      center: true,
      // button: true,
    },
  ];

  const fetchWomenEmpowermentMonthWiseBeneficiary = async (financialFilter) => {
    setLoadingMonthWiseBeneficiary(true);
    let url = `csr/skill_dev_dashboard_month_wise_beneficiary?VerticalSlug=${projectSlug}`;
    if (financialFilter !== "") {
      url += `&FyYear=${financialFilter}`;
    }
    const res = await axiosInstance.get(url);
    if (res.status) {
      let sdTypes = [];
      let sdCounts = [];
      sdTypes = res.data.map((item) => item.sd_type);
      sdCounts = res.data.map((item) => item.count);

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
          categories: sdTypes, // Set skill development types as categories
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
            data: sdCounts, // Set counts as data for the series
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

  const fetchWomenEmpowermentCategoryWiseCount = async (financialFilter) => {
    setLoadingCategoryWiseCount(true);
    let url = `csr/skill_dev_dashboard_category_wise_count?VerticalSlug=${projectSlug}`;
    if (financialFilter !== "") {
      url += `&FyYear=${financialFilter}`;
    }
    const res = await axiosInstance.get(url);
    if (res.status) {
      console.log("Category wise", res.data);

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
                name: res.data[0].category,
                y: res.data[0].count,
              },
              {
                name: res.data[1].category,
                y: res.data[1].count,
              },
              {
                name: res.data[2].category,
                y: res.data[2].count,
              },
              {
                name: res.data[3].category,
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

  const fetchWomenEmpowermentFormationWiseCount = async (financialFilter) => {
    setLoadingFormationWiseCount(true);
    let counts = [];
    let formedByList = [];
    let url = `csr/skill_dev_dashboard_qualification_wise_count?VerticalSlug=${projectSlug}`;
    if (financialFilter !== "") {
      url += `&FyYear=${financialFilter}`;
    }

    try {
      const res = await axiosInstance.get(url);

      if (res?.status && res.data?.length > 0) {
        const formedBy = [
          ...new Set(res.data.map((item) => item.age_range)),
        ];
        formedByList.push(formedBy);

        const count = res.data
          ?.filter((item) => item.gender === "M")
          .map((item) => item.count);
          counts.push(count);

        if (
            counts.length === formedByList.length
        ) {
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
                text: "Count",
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
      }
    } catch (error) {
      console.error("Error fetching formedBy data:", error);
    } finally {
      setLoadingFormationWiseCount(false);
    }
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

  //   // const fetchgallaryFiles = async (page, size = perPage) => {
  //   //   setLoading(true);
  //   //   let url = `csr/gallaryFiles`;
  //   //   if (sortField !== "") {
  //   //     url += `sort=${sortField}&`;
  //   //   }
  //   //   if (sortOrder !== "") {
  //   //     url += `order=${sortOrder}`;
  //   //   }
  //   //   const res = await axiosInstance.get(url);
  //   //   if (res.status) {
  //   //     setGalleryFiles(res.data);
  //   //     // console.log("gallary files", galleryFiles);
  //   //   }
  //   //   setLoading(false);
  //   // };

  const fetchBeneficiaryList = async (
    page,
    size = perPage,
    searchKeyword = keyword
  ) => {
    setLoading(true);
    let url = `csr/skill_dev_dashboard_all_list_by_vertical_slug?page=${page}&limit=${size}&VerticalSlug=${projectSlug}`;
    // let url = `lrms/area_lat_lng?ModelsName=skill_development&VerticalSlug=skill_development`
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
      setBeneficiaryList(res.data);
      // console.log("gallary files", beneficiaryList);
    }
    setTotalRows(res.count);
    setLoading(false);
  };

  useEffect(() => {
    console.log(galleryFiles);
  }, [galleryFiles]);

  // random skill development images
  const imageUrls = Array.from(
    { length: 10 },
    (_, index) =>
      `https://highlandenergynig.com/random-image/index.php?type=skills&v=${index}`
  );

  useEffect(() => {
    fetchBeneficiaryList(1, perPage);
  }, [sortOrder, financialFilter]);

  useEffect(() => {
    fetchBlock(1, 10);
    // getAllVillageList();
  }, []);

  useEffect(() => {
    fetchWomenEmpowermentMonthWiseBeneficiary(financialFilter);
    // fetchgallaryFiles();
    fetchWomenEmpowermentCategoryWiseCount(financialFilter);
    fetchWomenEmpowermentFormationWiseCount(financialFilter)
  }, [financialFilter]);

  const inputChangeHandler = (e) => {
    setKeyword(e.target.value);
    if (e.target.value !== "") {
      setdisableSearch(false);
    } else {
      setdisableSearch(true);
    }
  };
  const handlePageChange = (page) => {
    console.log("page", page);

    fetchBeneficiaryList(page);

    setCurrentPage(page);
  };

  //   const { isLoaded } = useJsApiLoader({
  //     id: "google-map-script",
  //     libraries: ["visualization"],
  //     googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAP_API_KEY,
  //   });

  const handlePerRowsChange = async (newPerPage, page) => {
    fetchBeneficiaryList(page, newPerPage, financialFilter);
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

  //   // Marker clustering data (replace with your actual data)
  const [markers, setMarkers] = useState([]);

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

  const handleImageClick = (img) => {
    if (!dragging) {
      setSelectedImg(img);
      setImageModal(true);
      console.log(img);
    }
  };
  //   console.log("skill projectSlug",projectSlug);
  return (
    <Container>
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
            chartOptions={monthwWiseBeneficiary}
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
                      id="searchCandidate"
                      name="searchCandidate"
                      placeholder="Search by Candidate Name"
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
                    onClick={() => fetchBeneficiaryList(1, perPage)}
                  >
                    <Search color="#ffffff" />
                  </button>
                  <button
                    className="btn btn-light btn-sm"
                    onClick={() => {
                      setKeyword("");
                      fetchBeneficiaryList(1, perPage, "");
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
                columns={candidateColumns}
                data={beneficiaryList}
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
      {/* {viewModal && (
        <View
          setViewModal={setViewModal}
          viewModal={viewModal}
          data={selectedRow}
          villageList={villageList}
        />
      )} */}
      {!dragging && imageModal && (
        <ImageModal
          setImageModal={setImageModal}
          imageModal={imageModal}
          selectedImg={selectedImg}
          setSelectedImg={setSelectedImg}
        />
      )}
    </Container>
  );
};

export default WomenEmpowermentFull;
