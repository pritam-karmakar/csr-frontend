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
  Input,
  Form,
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
// import Add from "./add";
import View from "../HealthCare/view";
import HeatMap from "../../Common/Component/HeatMap";
import { Plus } from "react-feather";
import { dateFormat } from "../../utils/utility";
import ImageModal from "../../Common/Component/ImageModal";
import { useAppSelector } from "../../Redux/hooks";
// import Heatmap from "../../Common/Component/GoogleMapComponent";
// import ReactGoogleMap from "../../Common/Component/ReactGoogleMap";

const HealthCareFull = ({ projectSlug }) => {
  const finalcialFilter = useAppSelector(
    (state) => state.headerFilter.financialYearId
  );
  const [activeSlide, setActiveSlide] = useState(0);
  const [loading, setLoading] = useState(false);
  const [loadingAgeRangeWise, setLoadingAgeRangeWise] = useState(false);
  const [loadingGenderWiseCount, setLoadingGenderWiseCount] = useState(false);
  const [loadingMonthWiseBeneficiary, setLoadingMonthWiseBeneficiary] =
    useState(false);

  const [ageRangeChart, setAgeRangeChart] = useState();
  const [pieChartData, setPieChartData] = useState();
  const [monthwise, setMonthWise] = useState();
  const [openAdvanceSearch, setOpenAdvanceSearch] = useState(false);
  // const [candidateFilter, setCandidateFilter] = useState("");
  const [totalRows, setTotalRows] = useState(0);
  const [perPage, setPerPage] = useState(paginationPerPage);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [financialYearId, setFinancialYearId] = useState("");
  const [reload, setReload] = useState("");
  const [villageList, setvillageList] = useState([]);
  const [addModal, setAddModal] = useState(false);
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
  const statAr = {
    0: [
      {
        title: "GP Covered",
        amount: "26+",
        icon: <Home />,
        color: "red-card",
      },
      {
        title: "Blocks Covered",
        amount: "260+",
        icon: <Users />,
        color: "green-card",
      },
      {
        title: "SHGs Promoted",
        amount: "168",
        icon: <User />,
        color: "yellow-card",
      },
      {
        title: "Villages Covered",
        amount: "27",
        icon: <Home />,
        color: "blue-card",
      },
      {
        title: "Household Covered",
        amount: "260",
        icon: <Home />,
        color: "red-card",
      },
      {
        title: "Women Empowered",
        amount: "1247",
        icon: <Users />,
        color: "green-card",
      },
      {
        title: "Artisans Covered",
        amount: "122",
        icon: <UserCheck />,
        color: "yellow-card",
      },
      {
        title: "Sr. Citizens Covered",
        amount: "1010",
        icon: <UserPlus />,
        color: "blue-card",
      },
    ],
    1: [
      {
        title: "GP Covered",
        amount: "26+",
        icon: <Home />,
        color: "red-card",
      },
      {
        title: "Blocks Covered",
        amount: "160+",
        icon: <Users />,
        color: "green-card",
      },
      {
        title: "SHGs Promoted",
        amount: "108",
        icon: <User />,
        color: "yellow-card",
      },
      {
        title: "Villages Covered",
        amount: "20",
        icon: <Home />,
        color: "blue-card",
      },
      {
        title: "Household Covered",
        amount: "360",
        icon: <Home />,
        color: "red-card",
      },
      {
        title: "Women Empowered",
        amount: "3247",
        icon: <Users />,
        color: "green-card",
      },
      {
        title: "Artisans Covered",
        amount: "102",
        icon: <UserCheck />,
        color: "yellow-card",
      },
      {
        title: "Sr. Citizens Covered",
        amount: "910",
        icon: <UserPlus />,
        color: "blue-card",
      },
    ],
    2: [
      {
        title: "GP Covered",
        amount: "32+",
        icon: <Home />,
        color: "red-card",
      },
      {
        title: "Blocks Covered",
        amount: "170+",
        icon: <Users />,
        color: "green-card",
      },
      {
        title: "SHGs Promoted",
        amount: "238",
        icon: <User />,
        color: "yellow-card",
      },
      {
        title: "Villages Covered",
        amount: "17",
        icon: <Home />,
        color: "blue-card",
      },
      {
        title: "Household Covered",
        amount: "400",
        icon: <Home />,
        color: "red-card",
      },
      {
        title: "Women Empowered",
        amount: "447",
        icon: <Users />,
        color: "green-card",
      },
      {
        title: "Artisans Covered",
        amount: "212",
        icon: <UserCheck />,
        color: "yellow-card",
      },
      {
        title: "Sr. Citizens Covered",
        amount: "610",
        icon: <UserPlus />,
        color: "blue-card",
      },
    ],
    3: [
      {
        title: "GP Covered",
        amount: "96+",
        icon: <Home />,
        color: "red-card",
      },
      {
        title: "Blocks Covered",
        amount: "210+",
        icon: <Users />,
        color: "green-card",
      },
      {
        title: "SHGs Promoted",
        amount: "268",
        icon: <User />,
        color: "yellow-card",
      },
      {
        title: "Villages Covered",
        amount: "37",
        icon: <Home />,
        color: "blue-card",
      },
      {
        title: "Household Covered",
        amount: "460",
        icon: <Home />,
        color: "red-card",
      },
      {
        title: "Women Empowered",
        amount: "7247",
        icon: <Users />,
        color: "green-card",
      },
      {
        title: "Artisans Covered",
        amount: "22",
        icon: <UserCheck />,
        color: "yellow-card",
      },
      {
        title: "Sr. Citizens Covered",
        amount: "810",
        icon: <UserPlus />,
        color: "blue-card",
      },
    ],
  };

  const candidateColumns = [
    {
      name: "Patient Name",
      selector: (row) => {
        try {
          const otherData = JSON.parse(row.other_data_a);
          return otherData["patientName"];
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
    // {
    //   name: "Year",
    //   selector: (row) => {
    //     try {
    //       const otherData = JSON.parse(row.other_data_a);
    //       return otherData["adm_Date"];
    //     } catch (error) {
    //       console.error("Error parsing other_data_a:", error);
    //       return "N/A";
    //     }
    //   },
    //   accessor: "other_data_a",
    //   sortable: true,
    //   center: true,
    //   width: "25%",
    //   grow: 1,
    // },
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
          {/* <button className="btn btn-primary btn-xs">Edit</button> */}
          <button
            className="btn btn-info btn-sm text-white m-l-5"
            onClick={() => {
              setSelectedRow(row);
              setViewModal(true);
            }}
          >
            View Details
          </button>
        </>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      center: true,
      // button: true,
    },
  ];
  const getAllVillageList = async () => {
    let url = `lrms/village`;

    const res = await axiosInstance.get(url);
    if (res.status) {
      // setvillageList(res.data);

      setvillageList(
        res.data.map((item) => ({
          id: item.villageId,
          name: item.villageName,
        }))
      );
    }
  };
  const fetchHealthCareAgeRangeWiseCount = async () => {
    setLoadingAgeRangeWise(true);
    let maleCounts = [];
    let femaleCounts = [];
    let othersCounts = [];
    let uniqueAgeRanges = [];
    let url = `csr/healthcare_dashboard_age_range_wise_count?VerticalSlug=${projectSlug}`;

    try {
      const res = await axiosInstance.get(url);

      if (res?.status && res.data?.length > 0) {
        const uniqueAgeRange = [
          ...new Set(res.data.map((item) => item.age_range)),
        ];
        uniqueAgeRanges.push(uniqueAgeRange);

        const maleCount = res.data
          ?.filter((item) => item.gender === "M")
          .map((item) => item.count);
        maleCounts.push(maleCount);
        const femaleCount = res.data
          ?.filter((item) => item.gender === "F")
          .map((item) => item.count);
        femaleCounts.push(femaleCount);
        const othersCount = res.data
          ?.filter((item) => item.gender === "O")
          .map((item) => item.count);
        othersCounts.push(othersCount);
        if (
          uniqueAgeRange.length === maleCount.length &&
          uniqueAgeRange.length === femaleCount.length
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
              categories: uniqueAgeRange,
              title: {
                text: "Age Ranges",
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
                name: "Male",
                data: maleCount,
                color: "#1f77b4", // Set a custom color for male
              },
              {
                name: "Female",
                data: femaleCount,
                color: "#ff7f0e", // Set a custom color for female
              },
              {
                name: "Others",
                data: othersCount,
                color: "#ff7f0ef", // Set a custom color for female
              },
            ],
          };
          setAgeRangeChart(chartOptions);
        }
      }
    } catch (error) {
      console.error("Error fetching age-gender data:", error);
    } finally {
      setLoadingAgeRangeWise(false);
    }
  };

  const fetchHealthCareGenderWiseCount = async () => {
    setLoadingGenderWiseCount(true);
    let url = `csr/healthcare_dashboard_gender_wise_count?VerticalSlug=${projectSlug}`;
    if (finalcialFilter != "") {
      url += `&FyYear=${finalcialFilter}`;
    }
    const res = await axiosInstance.get(url);
    if (res.status) {
      setPieChartData({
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
              enabled: true,
              format:
                "<b>{point.name}</b>: {point.y}</br> Percent: {point.percentage:.1f}%",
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
                name: "Male",
                y: res.data[1].count,
              },
              {
                name: "Female",
                y: res.data[0].count,
              },
              {
                name: "Others",
                y: res.data[2].count,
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

    setLoadingGenderWiseCount(false);
  };

  const fetchHealthCareMonthWiseBeneficiary = async () => {
    setLoadingMonthWiseBeneficiary(true);
    let url = `csr/healthcare_dashboard_month_wise_beneficiary?VerticalSlug=${projectSlug}`;
    if (finalcialFilter != "") {
      url += `&FyYear=${finalcialFilter}`;
    }
    const res = await axiosInstance.get(url);
    if (res.status) {
      let monthCount = [];
      let monthWiseCount = [];
      monthCount = res.data.map((item) => item.month);
      monthWiseCount = res.data.map((item) => item.count);
      setMonthWise({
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
          categories: monthCount,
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
            data: monthWiseCount,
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
  const fetchBlock = async (page, size = perPage) => {
    setLoading(true);
    let url = `lrms/areas`;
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
  // const fetchgallaryFiles = async (page, size = perPage) => {
  //   setLoading(true);
  //   let url = `csr/gallaryFiles`;
  //   if (sortField !== "") {
  //     url += `sort=${sortField}&`;
  //   }
  //   if (sortOrder !== "") {
  //     url += `order=${sortOrder}`;
  //   }
  //   const res = await axiosInstance.get(url);
  //   if (res.status) {
  //     setGalleryFiles(res.data);
  //     console.log("gallary files", galleryFiles);
  //   }
  //   setLoading(false);
  // };
  const fetchBeneficiaryList = async (
    page,
    size = perPage,
    searchKeyword = keyword
  ) => {
    setLoading(true);
    let url = `csr/healthcare_dashboard_all_list_by_vertical_slug?page=${page}&limit=${size}&VerticalSlug=${projectSlug}`;
    if (sortField !== "") {
      url += `sort=${sortField}`;
    }
    if (sortOrder !== "") {
      url += `&order=${sortOrder}`;
    }
    if (searchKeyword !== "") {
      url += `&keyword=${searchKeyword}`;
    } else {
      setdisableSearch(true);
    }
    if (finalcialFilter != "") {
      url += `&FyYear=${finalcialFilter}`;
    }
    const res = await axiosInstance.get(url);
    if (res.status) {
      setBeneficiaryList(res.data);
      // console.log("gallary files", beneficiaryList);
    }
    setTotalRows(res.count);
    setLoading(false);
  };

  // fetch random 10 images
  // const fetchRandomImages = async () => {
  //   setLoading(true);
  //   try {
  //     // Create an array of promises to fetch 10 images
  //     const fetchPromises = Array.from({ length: 10 }, () =>
  //       fetch("https://picsum.photos/300/200").then((res) => ({
  //         path: res.url,
  //       }))
  //     );

  //     // Wait for all fetch requests to complete
  //     const images = await Promise.all(fetchPromises);
  //     setGalleryFiles(images); // Set all images at once
  //   } catch (error) {
  //     console.log(error);
  //   }
  //   setLoading(false);
  // };
  // useEffect(() => {
  //   console.log(galleryFiles);
  // }, [galleryFiles]);

  // random skill development images
  const imageUrls = Array.from(
    { length: 10 },
    (_, index) =>
      `https://highlandenergynig.com/random-image/index.php?type=healthcare&v=${index}`
  );
  const inputChangeHandler = (e) => {
    setKeyword(e.target.value);
    if (e.target.value !== "") {
      setdisableSearch(false);
    } else {
      setdisableSearch(true);
    }
  };
  useEffect(() => {
    fetchBeneficiaryList(1, perPage);
  }, [sortOrder]);
  useEffect(() => {
    fetchBlock(1, 10);
    // getAllVillageList();
  }, []);
  useEffect(() => {
    fetchHealthCareAgeRangeWiseCount();
    fetchHealthCareGenderWiseCount();
    fetchHealthCareMonthWiseBeneficiary();

    fetchBeneficiaryList(1, perPage);
    // setStatistics(statAr[Math.floor(Math.random() * (3 + 1))])
    // fetchgallaryFiles();
    // fetchRandomImages();
  }, [finalcialFilter]);

  const handlePageChange = (page) => {
    // console.log("page", page);

    fetchBeneficiaryList(page);
    setCurrentPage(page);
  };

  // const { isLoaded } = useJsApiLoader({
  //   id: "google-map-script",
  //   libraries: ["visualization", "drawing"],
  //   googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAP_API_KEY,
  // });

  const handlePerRowsChange = async (newPerPage, page) => {
    fetchBeneficiaryList(page, newPerPage);
    setPerPage(newPerPage);
  };

  const sortFunction = (selectedColumn, sortDirection, sortedRows) => {
    console.log(selectedColumn, sortDirection, sortedRows);
    let orders = {
      asc: "ascending",
      desc: "descending",
    };
    setSortField(selectedColumn.name);
    setSortOrder(orders[sortDirection]);
  };

  // Marker clustering data (replace with your actual data)
  const [markers, setMarkers] = useState([]);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    adaptiveHeight: true,
    beforeChange: () => setDragging(true),
    afterChange: () => setDragging(false),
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
  console.log("healthcare filter", finalcialFilter);

  return (
    <Container>
      <Row></Row>
      <Row>
        <Col md={6}>
          <ChartCard
            title="Age Range Wise Count"
            chartOptions={ageRangeChart}
            isLoading={loadingAgeRangeWise}
            chartType="bar"
          />
        </Col>
        <Col md={6}>
          <ChartCard
            title="Gender Wise Count"
            isLoading={loadingGenderWiseCount}
            chartOptions={pieChartData}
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
            chartOptions={monthwise}
          />

          {/* <Card className="custom-card shadow-lg">
            <CardBody className="custom-card-body">
              <CardTitle className="custom-card-title">
                Month Wise Beneficiary
              </CardTitle>

              <HighchartsReact highcharts={Highcharts} options={monthwise} />
            </CardBody>
          </Card> */}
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
              <Slider {...settings} className="px-4">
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
      {/* {addModal && (
        <Add
          setAddModal={setAddModal}
          addModal={addModal}
          setReload={setReload}
          villageList={villageList}
        />
      )} */}
      {viewModal && (
        <View
          setViewModal={setViewModal}
          viewModal={viewModal}
          data={selectedRow}
          villageList={villageList}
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
    </Container>
  );
};

export default HealthCareFull;
