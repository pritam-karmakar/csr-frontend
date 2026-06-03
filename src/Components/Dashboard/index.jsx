import React, { Fragment, useState, useEffect } from "react";
import {
  Card,
  Col,
  Container,
  Row,
  CardBody,
  Table,
} from "reactstrap";
import { H4 } from "../../AbstractElements";
import {
  Home,
  User,
  UserCheck,
  UserPlus,
  Users,
} from "react-feather";
import Chart from "react-apexcharts";
import axiosInstance from "../../Services/AxiosInstance";
import { Link } from "react-router-dom";
import { GoogleMap, useJsApiLoader, Marker, InfoWindow } from "@react-google-maps/api";
import { useAppSelector } from '../../Redux/hooks';

const Index = () => {

  const headerFilter = useAppSelector((state) => state.headerFilter);
  const verticalProject = useAppSelector((state) => state.common.verticalProjects);
  //console.log('dashboard page', headerFilter)

  const [selectedChartId, setSelectedChartId] = useState(null);
  const [selectedChart, setSelectedChart] = useState(null);
  // const [verticals, setVerticals] = useState([]);
  const [projects, setProjects] = useState([]);
  const [statistics, setStatistics] = useState([]);
  const [loadingImpacts,setLoadingimpacts] = useState(false);
  const [impactHighlights,setImpactHighlights] = useState();
  const [activeMarker, setActiveMarker] = useState(null);

  const handleActiveMarker = (marker) => {
    if (marker === activeMarker) {
      return;
    }
    setActiveMarker(marker);
  };

  const statAr = {
    0: [
      {
        "title": "GP Covered",
        "amount": "26+",
        "icon": <Home />,
        "color": "red-card"
      },
      {
        "title": "Blocks Covered",
        "amount": "260+",
        "icon": <Users />,
        "color": "green-card"
      },
      {
        "title": "SHGs Promoted",
        "amount": "168",
        "icon": <User />,
        "color": "yellow-card"
      },
      {
        "title": "Villages Covered",
        "amount": "27",
        "icon": <Home />,
        "color": "blue-card"
      },
      {
        "title": "Household Covered",
        "amount": "260",
        "icon": <Home />,
        "color": "red-card"
      },
      {
        "title": "Women Empowered",
        "amount": "1247",
        "icon": <Users />,
        "color": "green-card"
      },
      {
        "title": "Artisans Covered",
        "amount": "122",
        "icon": <UserCheck />,
        "color": "yellow-card"
      },
      {
        "title": "Sr. Citizens Covered",
        "amount": "1010",
        "icon": <UserPlus />,
        "color": "blue-card"
      },
    ],
    1: [
      {
        "title": "GP Covered",
        "amount": "26+",
        "icon": <Home />,
        "color": "red-card"
      },
      {
        "title": "Blocks Covered",
        "amount": "160+",
        "icon": <Users />,
        "color": "green-card"
      },
      {
        "title": "SHGs Promoted",
        "amount": "108",
        "icon": <User />,
        "color": "yellow-card"
      },
      {
        "title": "Villages Covered",
        "amount": "20",
        "icon": <Home />,
        "color": "blue-card"
      },
      {
        "title": "Household Covered",
        "amount": "360",
        "icon": <Home />,
        "color": "red-card"
      },
      {
        "title": "Women Empowered",
        "amount": "3247",
        "icon": <Users />,
        "color": "green-card"
      },
      {
        "title": "Artisans Covered",
        "amount": "102",
        "icon": <UserCheck />,
        "color": "yellow-card"
      },
      {
        "title": "Sr. Citizens Covered",
        "amount": "910",
        "icon": <UserPlus />,
        "color": "blue-card"
      },
    ],
    2: [
      {
        "title": "GP Covered",
        "amount": "32+",
        "icon": <Home />,
        "color": "red-card"
      },
      {
        "title": "Blocks Covered",
        "amount": "170+",
        "icon": <Users />,
        "color": "green-card"
      },
      {
        "title": "SHGs Promoted",
        "amount": "238",
        "icon": <User />,
        "color": "yellow-card"
      },
      {
        "title": "Villages Covered",
        "amount": "17",
        "icon": <Home />,
        "color": "blue-card"
      },
      {
        "title": "Household Covered",
        "amount": "400",
        "icon": <Home />,
        "color": "red-card"
      },
      {
        "title": "Women Empowered",
        "amount": "447",
        "icon": <Users />,
        "color": "green-card"
      },
      {
        "title": "Artisans Covered",
        "amount": "212",
        "icon": <UserCheck />,
        "color": "yellow-card"
      },
      {
        "title": "Sr. Citizens Covered",
        "amount": "610",
        "icon": <UserPlus />,
        "color": "blue-card"
      },
    ],
    3: [
      {
        "title": "GP Covered",
        "amount": "96+",
        "icon": <Home />,
        "color": "red-card"
      },
      {
        "title": "Blocks Covered",
        "amount": "210+",
        "icon": <Users />,
        "color": "green-card"
      },
      {
        "title": "SHGs Promoted",
        "amount": "268",
        "icon": <User />,
        "color": "yellow-card"
      },
      {
        "title": "Villages Covered",
        "amount": "37",
        "icon": <Home />,
        "color": "blue-card"
      },
      {
        "title": "Household Covered",
        "amount": "460",
        "icon": <Home />,
        "color": "red-card"
      },
      {
        "title": "Women Empowered",
        "amount": "7247",
        "icon": <Users />,
        "color": "green-card"
      },
      {
        "title": "Artisans Covered",
        "amount": "22",
        "icon": <UserCheck />,
        "color": "yellow-card"
      },
      {
        "title": "Sr. Citizens Covered",
        "amount": "810",
        "icon": <UserPlus />,
        "color": "blue-card"
      },
    ]
  }

  const markers = [
    {
      id: 1,
      name: "Lanjigrah 1",
      position: {
        lat: 19.710187657492558,
        lng: 83.39809327521327
      }
    },
    {
      id: 2,
      name: "Lanjigrah 2",
      position: {
        lat: 19.210187657492558,
        lng: 83.39809327521327
      }
    },
    {
      id: 3,
      name: "Lanjigrah 3",
      position: {
        lat: 18.810187657492558,
        lng: 84.39809327521327
      }
    }
  ];

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // useEffect(() => {
  //   async function fetchVerticals() {
  //     const res = await axiosInstance.get('csr/vertical');
  //     if (res.status) {
  //       setVerticals(res.data)
  //     }
  //   }
  //   fetchVerticals();
  // }, [])
  useEffect(() => {
    async function fetchProjects() {
      const res = await axiosInstance.get('csr/project');
      if (res.status) {
        setProjects(res.data)
      }
    }
    fetchProjects();
  }, [])
  useEffect(() => {
    async function fetchChart() {
      const res = await axiosInstance.get(
        "csr/skill-development/projects/food-and-beverage/batches/gender-count"
      );
      if (res.status) {
        let male = [];
        let female = [];
        let category = [];

        res.data.recArray.forEach((data, key) => {
          category.push(data.batchName.toLocaleUpperCase());
          male.push(data.MALE)
          female.push(data.FEMALE)
        })
        setSelectedChart({
          series: [
            {
              name: 'Male',
              data: male,
            },
            {
              name: 'Female',
              data: female,
            }
          ],
          options: {
            chart: {
              type: "bar",
              height: 350,
              toolbar: {
                show: false,
              },
            },
            plotOptions: {
              bar: {
                horizontal: false,
                columnWidth: "55%",
                endingShape: "rounded",
              },
            },
            dataLabels: {
              enabled: false,
            },
            // colors: [primary, secondary, "#51bb25"],
            stroke: {
              show: true,
              width: 2,
              colors: ["transparent"],
            },
            xaxis: {
              categories: category,
            },
            // yaxis: {
            //   title: {
            //     text: "$ (thousands)",
            //   },
            // },
            grid: {
              xaxis: {
                lines: {
                  show: false,
                },
              },
            },
            fill: {
              opacity: 1,
            },
            tooltip: {
              y: {
                formatter: function (val) {
                  return val;
                },
              },
            },
          },
        });
      }
    }
    if (selectedChartId == 1) {
      fetchChart();
    } else {
      setSelectedChart(null)
    }
  }, [selectedChartId]);
  const fetchImpactHighlights = async () => {
    setLoadingimpacts(true);
    let url = `/cuser/impact-highlights-chart`;
    // if (finalcialFilter !== "") {
    //   url += `&FyYear=${finalcialFilter}`;
    // }
    
    try {
      const res = await axiosInstance.get(url);

      if (res?.status) {
        setImpactHighlights(res.data);
      }
    } catch (error) {
      console.error("Error fetching impact-highlights data:", error);
    } finally {
      setLoadingimpacts(false);
    }
  }

 const  getColor = (key) => {
    switch (key) {
        case "totalSeniorCitizens":
            return "blue";
        case "womenEmpowered":
            return "green";
        case "totalVillagesCoverd":
            return "yellow";
        case "childerenCovered":
            return "blue";
        case "SHGpromoted":
            return "yellow";
        case "blocksCovered":
            return "red";
        case "GPcovered":
            return "green";
        default:
            return "red";
    }
}
const  getIcon = (key) => {
  switch (key) {
      case "totalSeniorCitizens":
          return <Home />;
      case "womenEmpowered":
          return <User />;
      case "totalVillagesCoverd":
          return <Users />;
      case "childerenCovered":
          return <Home />;
      case "SHGpromoted":
          return <Home />;
      case "blocksCovered":
          return <UserPlus />;
      case "GPcovered":
          return <UserCheck />;
      default:
          return <Home />;
  }
}
  useEffect(() => {
    fetchImpactHighlights();
  }, [])

  function getProjectChartSeries(data) {
    let s = [];
    for (let i = 0; i < data.projects.length; i++) {
      s.push(1)
    }
    return s;
  }
  function getProjectChartOption(data) {
    let projectNames = data.projects.map((d) => d.projectName);
    let projectIds = data.projects.map((d) => d.projectId);
    let op = {
      chart: {
        type: "donut",
        height: 300,
        events: {
          dataPointSelection: (e, chartContext, config) => {
            let projectId = config.w.config.xaxis.categories[config.dataPointIndex];
            setSelectedChartId(projectId)
          },
        },
      },
      xaxis: {
        categories: projectIds
      },
      dataLabels: {
        enabled: false,
      },
      legend: {
        show: true,
        position: 'bottom'
      },
      plotOptions: {
        pie: {
          donut: {
            size: "70%",
          },
        },
      },
      yaxis: {
        labels: {
          formatter: function (val) {
            return val;
          },
        },
      },
      labels: projectNames,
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
    }
    return op;
  }
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    libraries: ["visualization", "drawing"],
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAP_API_KEY
  })

  const [map, setMap] = useState(null)
  function formatKey(key) {
    // Insert a space before all uppercase letters, convert the string to lowercase, then capitalize each word
    return key
        .replace(/([A-Z])/g, ' $1') // Adds space before uppercase letters
        .replace(/^./, str => str.toUpperCase()); // Capitalizes the first letter
}
  const onLoad = React.useCallback(function callback(map) {
    setMap(map)
  }, [])

  const onUnmount = React.useCallback(function callback(map) {
    setMap(null)
  }, [])
  function getVerticalWithProject(data) {
    return data.filter(res => res.projects.length > 0)
  }
  return (
    <Fragment>
      <Container fluid={true}>
        <H4>Impact Highlights</H4>

        <Row className="dashboard-stat">
        { impactHighlights && Object.entries(impactHighlights).map(([key, value]) => (
            <Col sm="6" lg="3" >
              <div className={`stat-card ${getColor(key)}-card`}>
                <div className="stat-card-details">
                  <div className="stat-card-details-number">{value}</div>
                  <div className="stat-card-details-text">{formatKey(key)}</div>
                </div>
                <div className="stat-card-icon">
                {getIcon(key)}
                </div>
              </div>
            </Col>
        ))}
        
 
            { !impactHighlights && Array.from({ length: 4 }).map((_, index) => (
            <Col sm="6" lg="3" >

                <div key={index} className="shimmer-line"></div>
    
          
          </Col>
            ))}
  
        </Row>
        <Row>
          <Col>
            <Card className={`o-hidden card`}>


                {
                  isLoaded ? (
                    <GoogleMap
                      mapContainerStyle={{
                        width: '100%',
                        height: '400px'
                      }}
                      center={{
                        lat: 19.710187657492558,
                        lng: 83.39809327521327
                      }}
                      zoom={8}
                      onLoad={onLoad}
                      onUnmount={onUnmount}
                      options={{
                        minZoom: 4,
                        maxZoom: 18,
                        mapTypeId: 'hybrid'
                      }}
                    >
                      {markers.map(({ id, name, position }) => (
                        <Marker
                          key={id}
                          position={position}
                          onClick={() => handleActiveMarker(id)}
                        >
                          {activeMarker === id ? (
                            <InfoWindow onCloseClick={() => setActiveMarker(null)} className="abc">
                              <span>{name}</span>
                            </InfoWindow>
                          ) : null}
                        </Marker>
                        
                      ))}
                    </GoogleMap>
                  ) : ''
                }
    
            </Card>
          </Col>
        </Row>
        <H4>Thematic Area Covered</H4>
        <Row className="general-widget">
          {getVerticalWithProject(verticalProject).map((c, index) => (
            <Col sm="6" lg="3" key={index}>
              <Card className={`o-hidden card`} >
                <CardBody>
                  <div className="chart-holder" >
                    <div className="chart-holder-info">{c.verticalName}</div>
                    <Chart
                      options={getProjectChartOption(c)}
                      series={getProjectChartSeries(c)}
                      type="donut"
                      height={250}
                      width={'100%'}
                      style={{ display: "inline-block" }}
                    />

                  </div>
                </CardBody>
              </Card>
            </Col>

          ))}
        </Row>
        {selectedChart != null && (
          <Row className="general-widget">
            <Col>
              <Card className={`o-hidden card`}>
                <CardBody>
                  <H4>
                    Skill development {'>'} Food & Beverages
                    <Link
                      to={`${process.env.PUBLIC_URL}/project/1/1`}
                      style={{ float: "right" }}
                      className="btn btn-primary btn-sm"
                    >
                      View Details
                    </Link>
                  </H4>
                  <Chart
                    options={selectedChart.options}
                    series={selectedChart.series}
                    type="bar"
                    height={350}
                  />
                </CardBody>
              </Card>
            </Col>
          </Row>
        )}
        {projects.length > 0 && (
          <>
            <H4>Project List</H4>
            <Row className="general-widget">
              <Col>
                <Card className={`o-hidden card`}>
                  <CardBody>
                    <div className="table-responsive theme-scrollbar">
                      <Table hover={true} className="table table-bordered lrms-table">
                        <thead>
                          <tr>
                            <th scope="col">Name</th>
                            <th scope="col"></th>
                          </tr>
                        </thead>
                        <tbody>
                          {projects.map((row, index) => (
                            <tr key={index}>
                              <td className="dashboard-project">{row.projectName}</td>

                              <td>
                                <div className="dashboard-actions">
                                  <span className="badge badge-light-primary">
                                    Completion : 100%
                                  </span>
                                  <button className="btn btn-outline-success btn-border-none">
                                    Approved
                                  </button>
                                  <button className="btn btn-outline-primary btn-border-none">
                                    Stages
                                  </button>
                                  <button className="btn btn-outline-primary btn-border-none">
                                    Edit
                                  </button>
                                  <button className="btn btn-outline-danger btn-border-none">
                                    Delete
                                  </button>
                                  <button className="btn btn-outline-primary btn-border-none">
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
          </>
        )}

      </Container>
    </Fragment>
  );
};

export default Index;
