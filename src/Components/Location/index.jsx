import React, {
  Fragment,
  useState,
  useCallback,
  useEffect,
  useRef,
} from "react";
import {
  Card,
  CardBody,
  CardHeader,
  Col,
  Container,
  Offcanvas,
  OffcanvasBody,
  OffcanvasHeader,
  Row,
  Spinner,
} from "reactstrap";
import {
  GoogleMap,
  DrawingManager,
  useJsApiLoader,
  Marker,
  InfoWindow,
} from "@react-google-maps/api";

import { Link } from "react-router-dom";
import cubaimg from "../../assets/images/logo/logo.jpg";
import { Image } from "../../AbstractElements";
import { H1 } from "../../AbstractElements";
import LabelsMenu from "./LabelsMenu";
import MapSidebar from "./MapSidebar";
import axiosInstance from "../../Services/AxiosInstance";
import oxbowLogo from "../../../src/assets/images/logo/Oxbow-logo-TM--black.png";
import {
  Award,
  Briefcase,
  Calendar,
  CreditCard,
  Home,
  Key,
  Mail,
  Map,
  MapPin,
  Phone,
  User,
} from "react-feather";
import { dateFormat, haversineDistance } from "../../utils/utility";
import View from "./viewSkillDev";
import ViewHealthCare from "./viewHealthCare";
const models = [
  { modelName: "skill_development", verticalName: "skill_development" },
  { modelName: "Healthcare", verticalName: "healthcare" },
  { modelName: "Sports", verticalName: "sports" },
  { modelName: "shgs", verticalName: "women_empowerment" },
  { modelName: "ArtAndCulture", verticalName: "art_and_culture" },
  { modelName: "Education", verticalName: "education" },
  { modelName: "Watershed", verticalName: "watershed" },
];
const Location = () => {
  const [verticals, setVerticals] = useState([]);
  const [isLoading, setIsLoading] = useState(true); // Start loading as true
  const [markers, setMarkers] = useState([]);
  const [map, setMap] = useState(null);
  const [drawingManager, setDrawingManager] = useState(null);
  const [viewModal, setViewModal] = useState(false);
  const [drawnOverlay, setDrawnOverlay] = useState(null);
  const [layerType, setLayerType] = useState("hybrid");
  const [activeMarker, setActiveMarker] = useState(null);
  const [drawnOverlays, setDrawnOverlays] = useState([]);
  const [selectedOverlayData, setSelectedOverlayData] = useState(null);
  const [selectedUserData, setSelectedUserData] = useState(null);

  const [selectedRow, setSelectedRow] = useState();
  const [offcanvasOpen, setOffcanvasOpen] = useState(false);
  const [loadingMarkers, setLoadingMarkers] = useState(false);
  const [activeProjectId, setActiveProjectId] = useState(null);
  const [activeProjectSlug, setActiveProjectSlug] = useState(null);
  const [activeVertical, setActiveVertical] = useState([]);
  const [drawnMarkers, setDrawnMarkers] = useState([]);
  const [showingCurrentLocation, setShowingCurrentLocation] = useState(false);
  const [activeVerticalMarker, setActiveVerticalMarker] = useState(0);
  const [beneficiaries, setBeneficiaries] = useState(0);
  const [beneficiariesLoading, setBeneficiariesLoading] = useState(false);
  const currentLocationMarkerRef = useRef(null);
  const [labelMarkers, setLabelMarkers] = useState([]);
  // todo add marker icons here
  const markerIcons = [
      { path: "/icons/flag-point.svg", verticalName: "skill_development" },
      { path: "/icons/flag-point.svg", verticalName: "healthcare" },
      { path: "/icons/flag-point.svg", verticalName: "sports" },
      { path: "/icons/flag-point.svg", verticalName: "women_empowerment" },
      { path: "/icons/flag-point.svg", verticalName: "art_and_culture" },
      { path: "/icons/flag-point.svg", verticalName: "education" },
      { path: "/icons/flag-point.svg", verticalName: "watershed" },
  ];
  // todo add name here
  const userNames = [
    "candidateName",
    "patientName",
    "student_name",
    "member_name",
    "artisanName",
    "student_name",
    "beneficiary_name",
];
  const [center, setCenter] = useState({
    lat: 19.710187657492558,
    lng: 83.39809327521327,
  });

  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    libraries: ["visualization", "drawing"],
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAP_API_KEY,
  });

  const onLoad = useCallback((map) => {
    setMap(map);
    const clearControlDiv = document.createElement("div");
    clearControlDiv.classList.add("custom-clear-control");
    clearControlDiv.innerHTML = `<button class="btn btn-danger btn-sm py-0">Clear</button>`;
    clearControlDiv.addEventListener("click", clearShapes);
    map.controls[window.google.maps.ControlPosition.TOP_CENTER].push(
      clearControlDiv
    );
  }, []);

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by this browser.");
      return;
    }

    if (showingCurrentLocation) {
      // Switch to marker-based center
      const { lat, lng } = markers[0];
      const newCenter = { lat: parseFloat(lat), lng: parseFloat(lng) };

      setCenter(newCenter);
      map.panTo(newCenter);
      setMarkers((prevMarkers) =>
        prevMarkers.map((marker) => ({ ...marker, isHidden: false }))
      );

      if (currentLocationMarkerRef.current) {
        currentLocationMarkerRef.current.setMap(null);
        currentLocationMarkerRef.current = null;
      }

      setShowingCurrentLocation(false);
      return;
    }

    // Fetch and move to current location
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const currentLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };

        setCenter(currentLocation);
        map.panTo(currentLocation);
        map.setZoom(8);

        if (!currentLocationMarkerRef.current) {
          currentLocationMarkerRef.current = new window.google.maps.Marker({
            position: currentLocation,
            map: map,
          });
        } else {
          currentLocationMarkerRef.current.setPosition(currentLocation);
        }

        setMarkers((prevMarkers) =>
          prevMarkers.map((marker) => ({ ...marker, isHidden: false }))
        );

        setShowingCurrentLocation(true);
      },
      (error) => {
        console.error("Error getting current location:", error);
        alert("Unable to fetch current location.");
      }
    );
  };

  const onUnmount = useCallback(() => setMap(null), []);

  const toggleOffcanvas = () => setOffcanvasOpen(!offcanvasOpen);

  const fetchVerticalAndProjectData = async (project, vertical) => {
    setLoadingMarkers(true);
    setMarkers([]);
    const modelName =
      models.find((model) => vertical.verticalSlug === model.verticalName)
        ?.modelName || "";
    try {
      const mapDataRes = await axiosInstance.get(
        `lrms/area_lat_lng?ModelsName=${modelName}&ProjectSlug=${project.projectSlug}`
      );
      if (mapDataRes.status && mapDataRes.data.length > 0) {
        setMarkers(
          mapDataRes.data.map((item, key) => ({
            id: item.area.areaId,
            area_name: item.area.areaName,
            lat: parseFloat(item.area.lateitude),
            lng: parseFloat(item.area.longitude),
          }))
        );
        const centerCorrdinates = mapDataRes.data[0].area;
        setCenter({
          lat: parseFloat(centerCorrdinates.lateitude),
          lng: parseFloat(centerCorrdinates.longitude),
        });
        map.panTo(center);
        map.setZoom(10);
      }
    } catch (error) {
      console.error("Error fetching marker data:", error);
    } finally {
      setLoadingMarkers(false);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const verticalsRes = await axiosInstance.get(
          "csr/getVerticalsAndProjects"
        );
        setVerticals(verticalsRes.data);
      } catch (error) {
        console.error("Error fetching data:", error); // Handle error
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleActiveMarker = (marker) => {
    setActiveMarker(marker === activeMarker ? null : marker); // Simplify toggle

    userDetailsFromMap(marker, activeProjectId);
  };

  const polyOptions = { fillOpacity: 0.45, editable: false };

  const handleCanvas = (id, activeProjectId) => {
    // console.log("user data", id, activeProjectId);
    toggleOffcanvas();
  };
  const userDetailsFromMap = async (id, activeProjectId) => {
    const modelName =
      models.find((model) => activeVertical.verticalSlug === model.verticalName)
        ?.modelName || "";
    try {
      // setMarkers([]);
      setBeneficiariesLoading(true);
      const response = await axiosInstance.get(
        `/lrms/user_details_from_map?ModelsName=${modelName}&projectId=${activeProjectId}&areaId=${id}`
      );
      if (response.status && response.data.length > 0) {
        // console.log("user_details_from_map", response.data);

        setSelectedUserData(response.data);
        setBeneficiaries(response.data.length);
      }
      // return response.data;
    } catch (error) {
      console.error("Error fetching data:", error);
      throw error;
    } finally {
      // setLoadingMarkers(false);
      setBeneficiariesLoading(false);
    }
  };

  const handleOverlayComplete = (e) => {
    if (drawnOverlay) drawnOverlay.setMap(null);
  
    const newOverlay = e.overlay;
    newOverlay.type = e.type;
  
    const createLabelMarker = (position, text, className) => {
      return new window.google.maps.Marker({
        position,
        map: newOverlay.map,
        label: {
          text,
          className,
        },
        icon: {
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: 0,
        },
      });
    };
  
    // Handle rectangle
    if (newOverlay.type === window.google.maps.drawing.OverlayType.RECTANGLE) {
      const bounds = newOverlay.getBounds();
      const sw = bounds.getSouthWest();
      const ne = bounds.getNorthEast();
      const nw = new window.google.maps.LatLng(ne.lat(), sw.lng());
      const se = new window.google.maps.LatLng(sw.lat(), ne.lng());
  
      const length = haversineDistance(
        { lat: sw.lat(), lng: sw.lng() },
        { lat: ne.lat(), lng: sw.lng() }
      );
      const breadth = haversineDistance(
        { lat: sw.lat(), lng: sw.lng() },
        { lat: sw.lat(), lng: ne.lng() }
      );
  
      const lengthLabelPosition = new window.google.maps.LatLng(
        (sw.lat() + nw.lat()) / 2,
        sw.lng() - 0.001
      );
      const breadthLabelPosition = new window.google.maps.LatLng(
        sw.lat() - 0.001,
        (sw.lng() + se.lng()) / 2
      );
  
      const lengthMarker = createLabelMarker(
        lengthLabelPosition,
        `${length.toFixed(2)} km`,
        "bg-primary p-2 rounded-3 shadow text-white fs-6 fw-bold rotated"
      );
  
      const breadthMarker = createLabelMarker(
        breadthLabelPosition,
        `${breadth.toFixed(2)} km`,
        "bg-danger p-2 rounded-3 shadow text-white fs-6 fw-bold"
      );
  
      // Save markers
      setLabelMarkers((prev) => [...prev, lengthMarker, breadthMarker]);
    }
  
    // Handle circle
    if (newOverlay.type === window.google.maps.drawing.OverlayType.CIRCLE) {
      const radius = newOverlay.getRadius();
      const center = newOverlay.getCenter();
  
      const radiusInKm = radius / 1000;
      const diameter = (radius * 2) / 1000;
  
      const radiusLabelPosition = new window.google.maps.LatLng(
        center.lat(),
        center.lng() - radius / 111320
      );
  
      const diameterLabelPosition = new window.google.maps.LatLng(
        center.lat() - radius / 111320,
        center.lng()
      );
  
      const radiusMarker = createLabelMarker(
        radiusLabelPosition,
        `Radius: ${radiusInKm.toFixed(2)} km`,
        "bg-primary p-2 rounded-3 shadow text-white fs-6 fw-bold"
      );
  
      const diameterMarker = createLabelMarker(
        diameterLabelPosition,
        `Diameter: ${diameter.toFixed(2)} km`,
        "bg-danger p-2 rounded-3 shadow text-white fs-6 fw-bold"
      );
  
      // Save markers
      setLabelMarkers((prev) => [...prev, radiusMarker, diameterMarker]);
    }
  
    setDrawnOverlays([...drawnOverlays, newOverlay]);
  
    fetchOverlayData(newOverlay)
      .then(setSelectedOverlayData)
      .catch(console.error);
  }; 

  const clearShapes = () => {
    setDrawnMarkers([]);
    setMarkers([]);
    setDrawnOverlays((prevOverlays) => {
      prevOverlays.forEach((overlay) => overlay.setMap(null));
      return [];
    });
    setLabelMarkers((prevMarkers) => {
      prevMarkers.forEach((marker) => marker.setMap(null));
      return [];
    });
  };

  const fetchOverlayData = async (overlay) => {
    let payload;
    if (overlay.type === "rectangle" && overlay.getBounds) {
      const bounds = overlay.getBounds();
      const ne = bounds.getNorthEast();
      const sw = bounds.getSouthWest();
      payload = {
        type: "rectangle",
        paths: [
          { lat: ne.lat(), lng: ne.lng() },
          { lat: sw.lat(), lng: ne.lng() },
          { lat: sw.lat(), lng: sw.lng() },
          { lat: ne.lat(), lng: sw.lng() },
        ],
        projectID: activeProjectId,
      };
    }
    // else if (overlay.type === "polygon" && overlay.getPath) {
    //   const paths = overlay.getPath().getArray().map((latLng) => ({
    //     lat: latLng.lat(),
    //     lng: latLng.lng(),
    //   }));
    //   payload = {
    //     type: "polygon",
    //     paths,
    //   };
    // }
    else if (overlay.type === "circle" && overlay.getCenter) {
      payload = {
        type: "circle",
        center: {
          lat: overlay.getCenter().lat(),
          lng: overlay.getCenter().lng(),
        },
        radius: overlay.getRadius(),
        projectID: activeProjectId,
      };
    } else {
      console.error("Unsupported overlay type");
      return;
    }

    // API Request
    try {
      // setMarkers([]);
      setLoadingMarkers(true);
      const response = await axiosInstance.post("/lrms/map_buffer", payload);
      if (response.status && response.data.length > 0) {
        const drmarkers = response.data.map((item, key) => ({
          id: item.areaId,
          area_name: item.areaName,
          lat: parseFloat(item.lateitude),
          lng: parseFloat(item.longitude),
        }));
        setDrawnMarkers((prevItems) => [...prevItems, ...drmarkers]);
        // setMarkers(
        //   response.data.map((item, key) => ({
        //     id: item.areaId,
        //     area_name: item.areaName,
        //     lat: parseFloat(item.lateitude),
        //     lng: parseFloat(item.longitude),
        //   }))
        // );
        // console.log("drawnMarkers",drawnMarkers);
      }
      // return response.data;
    } catch (error) {
      console.error("Error fetching data:", error);
      throw error;
    } finally {
      setLoadingMarkers(false);
    }
  };

  return (
    <Fragment>
      <Container
        fluid
        className="position-fixed w-100 h-100 top-0 start-0 bg-light p-0 m-0 text-black"
      >
        <Row className="w-100 h-100 p-0 m-0">
          <Col className="position-relative p-0 m-0 overflow-hidden">
            <div
              className="position-absolute top-0 start-0"
              style={{ zIndex: 1 }}
            >
              <MapSidebar
                verticalsData={verticals}
                isLoading={isLoading}
                activeProjectId={activeProjectId}
                setActiveProjectId={setActiveProjectId}
                activeVertical={activeVertical}
                setActiveVertical={setActiveVertical}
                setActiveProjectSlug={setActiveProjectSlug}
                clearShapes={clearShapes}
                setActiveVerticalMarker={setActiveVerticalMarker}
                refetchData={(project, vertical) => {
                  fetchVerticalAndProjectData(project, vertical);
                }}
              />
            </div>

            {isLoaded ? (
              <GoogleMap
                mapContainerStyle={{
                  width: "100%",
                  height: "100%",
                }}
                center={center}
                zoom={10}
                onLoad={onLoad}
                onUnmount={onUnmount}
                options={{
                  minZoom: 4,
                  maxZoom: 18,
                  mapTypeId: layerType,
                  zoomControl: true,
                  zoomControlOptions: {
                    position:
                      window.google.maps.ControlPosition
                        .INLINE_END_BLOCK_CENTER,
                  },
                  mapTypeControl: false,
                  streetViewControl: false,
                  fullscreenControl: false,
                  keyboardShortcuts: false,
                }}
              >
                <DrawingManager
                  onLoad={(dm) => setDrawingManager(dm)} // Capture the DrawingManager instance
                  options={{
                    drawingControl: true,
                    rectangleOptions: polyOptions,
                    drawingControlOptions: {
                      position: window.google.maps.ControlPosition.TOP_CENTER, // Position of drawing controls
                      drawingModes: [
                        window.google.maps.drawing.OverlayType.RECTANGLE,
                        // window.google.maps.drawing.OverlayType.POLYGON,
                        // window.google.maps.drawing.OverlayType.POLYLINE,
                        window.google.maps.drawing.OverlayType.CIRCLE,
                      ],
                    },
                    // Other DrawingManager options...
                  }}
                  onOverlayComplete={handleOverlayComplete}
                />
                {loadingMarkers && (
                  <div className="position-absolute top-50 start-50 translate-middle">
                    <Spinner color="danger" type="grow" />
                  </div>
                )}
                {!loadingMarkers &&
                  drawnMarkers.length == 0 &&
                  markers.map(({ id, area_name, lat, lng, user_data }) => (
                    <Marker
                      key={`marker-${id}`}
                      position={{ lat, lng }}
                      icon={{
                        url: markerIcons.find((model) => activeVertical.verticalSlug === model.verticalName)
                        ?.path,
                        scaledSize: new window.google.maps.Size(40, 40),
                      }}
                      onClick={() => handleActiveMarker(id)}
                    >
                      {activeMarker === id && (
                        <InfoWindow
                          onCloseClick={() => setActiveMarker(null)}
                          position={{ lat, lng }}
                        >
                          <div
                            style={{
                              transform: "translateZ(0)",
                              WebkitFontSmoothing: "antialiased",
                              MozOsxFontSmoothing: "grayscale",
                            }}
                          >
                            <div
                              className="card m-0"
                              style={{
                                maxWidth: "300px",
                                borderRadius: "12px",
                              }}
                            >
                              {/* <div className="card-header bg-dark fs-5 p-3 text-white text-center fw-bold">
                              {user_data.candidateName || user_data.patientName}
                            </div> */}
                              <div className="card-body py-2">
                                <p className="mb-2">
                                  <strong>Area:</strong> {area_name}
                                </p>
                                <p className="mb-2">
                                  <strong>Total Beneficiaries:</strong>{" "}
                                  {beneficiariesLoading ? (
                                    <Spinner size={"sm"} />
                                  ) : (
                                    beneficiaries
                                  )}
                                </p>
                                <button
                                  style={{ transform: "translate(0)" }}
                                  className="btn btn-sm btn-primary w-100 fw-semibold"
                                  onClick={() => handleCanvas(id)}
                                >
                                  View Details
                                </button>
                              </div>
                            </div>
                          </div>
                        </InfoWindow>
                      )}
                    </Marker>
                  ))}
                {!loadingMarkers &&
                  drawnMarkers.length !== 0 &&
                  drawnMarkers.map(({ id, area_name, lat, lng, user_data }) => (
                    <Marker
                      key={`marker-${id}`}
                      position={{ lat, lng }}
                      icon={{
                        url: markerIcons.find((model) => activeVertical.verticalSlug === model.verticalName)
                        ?.path,
                        scaledSize: new window.google.maps.Size(40, 40),
                      }}
                      onClick={() => handleActiveMarker(id)}
                    >
                      {activeMarker === id && (
                        <InfoWindow
                          onCloseClick={() => setActiveMarker(null)}
                          position={{ lat, lng }}
                        >
                          <div
                            style={{
                              transform: "translateZ(0)",
                              WebkitFontSmoothing: "antialiased",
                              MozOsxFontSmoothing: "grayscale",
                            }}
                          >
                            <div
                              className="card m-0"
                              style={{
                                maxWidth: "300px",
                                borderRadius: "12px",
                              }}
                            >
                              {/* <div className="card-header bg-dark fs-5 p-3 text-white text-center fw-bold">
                              {user_data.candidateName || user_data.patientName}
                            </div> */}
                              <div className="card-body py-2">
                                <p className="mb-2">
                                  <strong>Area:</strong> {area_name}
                                </p>
                                <p className="mb-2">
                                  <strong>Total Beneficiaries:</strong>{" "}
                                  {beneficiariesLoading ? (
                                    <Spinner size={"sm"} />
                                  ) : (
                                    beneficiaries
                                  )}
                                </p>
                                <button
                                  style={{ transform: "translate(0)" }}
                                  className="btn btn-sm btn-primary w-100 fw-semibold"
                                  onClick={() =>
                                    handleCanvas(id, activeProjectId)
                                  }
                                >
                                  View Details
                                </button>
                              </div>
                            </div>
                          </div>
                        </InfoWindow>
                      )}
                    </Marker>
                  ))}
              </GoogleMap>
            ) : (
              <H1>Maps can not be loaded. Sorry!!!</H1>
            )}
            <div
              className="position-absolute top-0 end-0"
              style={{ maxWidth: "180px" }}
            >
              <Link to={`${process.env.PUBLIC_URL}/dashboard`}>
                <Image
                  attrImage={{
                    className: "img-fluid for-light",
                    src: cubaimg,
                    alt: "",
                  }}
                />
              </Link>
            </div>

            <div className="position-absolute bottom-0 start-50 rounded-3">
              <button
                onClick={getCurrentLocation}
                className="mb-3 btn btn-warning btn-sm d-flex align-items-center justify-content-center"
              >
                {showingCurrentLocation ? (
                  <Map size={16} />
                ) : (
                  <MapPin size={16} />
                )}
                <span className="btn-text">
                  {" "}
                  &nbsp;
                  {showingCurrentLocation
                    ? " Show Markers"
                    : "Show My Location"}
                </span>
              </button>
            </div>
            <div className="position-absolute bottom-0 end-0 rounded-3">
              <a
                href="https://oxbowintellect.com/"
                target="_blank"
                style={{ textDecoration: "none" }}
              >
                <div className="d-flex align-items-center bg-white">
                  <span
                    className="ms-2"
                    style={{
                      fontSize: "12px",
                      color: "#000",
                      fontWeight: "bold",
                    }}
                  >
                    Powered by
                  </span>
                  <img
                    src={oxbowLogo}
                    alt="Oxbow Intellect Logo"
                    style={{ maxWidth: "120px" }}
                  />
                </div>
              </a>
            </div>

            <div className="position-absolute bottom-0 start-0 m-4">
              <LabelsMenu setLayer={setLayerType} activeLayer={layerType} />
            </div>
          </Col>
        </Row>
      </Container>

      <Offcanvas
        isOpen={offcanvasOpen}
        toggle={toggleOffcanvas}
        direction="end"
        className="offcanvas-end shadow-lg"
      >
        <OffcanvasHeader
          toggle={toggleOffcanvas}
          className="bg-primary text-white fw-bold py-2 px-3"
        >
          Beneficiary Details
        </OffcanvasHeader>
        <OffcanvasBody className="p-3 bg-light">
          {selectedUserData ? (
            <div className="card border-0 shadow rounded-2">
              <div className="card-body p-3">
                {/* Header Section */}
                <div className="mb-4">
                  {/* <h5 className="text-primary mb-1 d-flex align-items-center">
                    <User size={18} className="me-2" />
                    {selectedUserData.candidateName ||
                      selectedUserData.patientName}
                  </h5> */}
                  <h6 className="text-dark fw-bold mb-3">Village Name</h6>
                  <p className="text-muted mb-2 d-flex align-items-center">
                    <MapPin size={16} className="me-2" />
                    {selectedUserData.length > 0
                      ? selectedUserData[0].area_name
                      : "Village not provided"}
                  </p>
                </div>

                <hr />

                {/* Personal Details */}
                <h6 className="text-dark fw-bold mb-3">Beneficiary List</h6>
                {selectedUserData.map((item, id) => {
                  const userNameKey = userNames.find((name) =>
                    item.user_data.hasOwnProperty(name)
                  );

                  return (
                    <div className="d-flex justify-content-between py-2" key={id}>
                      <DataField
                        label="Name"
                        icon={<User size={16} />}
                        value={userNameKey ? item.user_data[userNameKey] : "Unknown User"}
                      />

                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => {
                          setViewModal(true);
                          setSelectedRow(item);
                          console.log(activeVertical);
                        }}
                      >
                        View Details
                      </button>
                    </div>
                  );
                })}
                {/* <DataField
                  label="Gender"
                  icon={<User size={16} />}
                  value={selectedUserData.gender}
                />
                <DataField
                  label="DOB"
                  icon={<Calendar size={16} />}
                  value={dateFormat(selectedUserData.dob)}
                />
                <DataField
                  label="Marital Status"
                  icon={<Award size={16} />}
                  value={selectedUserData.maritalStatus}
                />
                <DataField
                  label="Category"
                  icon={<Briefcase size={16} />}
                  value={selectedUserData.Category}
                />
                <DataField
                  label="Disability"
                  icon={<User size={16} />}
                  value={selectedUserData.disability}
                /> */}

                {/* <hr /> */}

                {/* Education & Employment */}
                {/* <h6 className="text-dark fw-bold mb-3">
                  Education & Employment
                </h6>
                <DataField
                  label="Qualification"
                  icon={<Award size={16} />}
                  value={selectedUserData.qualification}
                />
                <DataField
                  label="Placement Status"
                  icon={<Briefcase size={16} />}
                  value={selectedUserData.isPlaced}
                />
                <DataField
                  label="Organization"
                  icon={<Home size={16} />}
                  value={selectedUserData.organisationName}
                />
                <DataField
                  label="Location"
                  icon={<MapPin size={16} />}
                  value={selectedUserData.location}
                />
                <DataField
                  label="Salary"
                  icon={<CreditCard size={16} />}
                  value={`₹${selectedUserData.salary || "N/A"}`}
                />
                <DataField
                  label="Remark"
                  icon={<Mail size={16} />}
                  value={selectedUserData.remark}
                /> */}

                {/* <hr /> */}

                {/* Contact Information */}
                {/* <h6 className="text-dark fw-bold mb-3">Contact Information</h6> */}
                {/* <DataField
                  label="Phone"
                  icon={<Phone size={16} />}
                  value={selectedUserData.phoneNumber}
                />
                <DataField
                  label="Email"
                  icon={<Mail size={16} />}
                  value={selectedUserData.emailId}
                />
                <DataField
                  label="Additional Contact"
                  icon={<Phone size={16} />}
                  value={selectedUserData["Contact no. 2 of Trainee"]}
                /> */}

                {/* <hr /> */}

                {/* Administrative Details */}
                {/* <h6 className="text-dark fw-bold mb-3">
                  Administrative Details
                </h6> */}
                {/* <DataField
                  label="Admission Date"
                  icon={<Calendar size={16} />}
                  value={dateFormat(selectedUserData.adm_date)}
                />
                <DataField
                  label="Grampanchayat"
                  icon={<MapPin size={16} />}
                  value={selectedUserData.grampanchayat}
                />
                <DataField
                  label="Block"
                  icon={<MapPin size={16} />}
                  value={selectedUserData.block}
                />
                <DataField
                  label="District"
                  icon={<MapPin size={16} />}
                  value={selectedUserData.district}
                /> */}

                {/* <hr /> */}

                {/* Bank Details */}
                {/* <h6 className="text-dark fw-bold mb-3">Bank Details</h6> */}
                {/* <DataField
                  label="Bank Name"
                  icon={<CreditCard size={16} />}
                  value={selectedUserData["Bank Name"]}
                />
                <DataField
                  label="Account Number"
                  icon={<CreditCard size={16} />}
                  value={selectedUserData["Bank Account Number"]}
                />
                <DataField
                  label="Branch Address"
                  icon={<MapPin size={16} />}
                  value={selectedUserData["Branch Address"]}
                />
                <DataField
                  label="IFSC Code"
                  icon={<Key size={16} />}
                  value={selectedUserData["IFSC CODE"]}
                /> */}
              </div>
            </div>
          ) : (
            <div className="d-flex justify-content-center align-items-center h-100 text-muted">
              <p>
                No user data selected. Please select a user to view details.
              </p>
            </div>
          )}
        </OffcanvasBody>
      </Offcanvas>
      {viewModal && activeVertical.verticalId == 1 && (
        <View
          setViewModal={setViewModal}
          viewModal={viewModal}
          data={selectedRow}
        />
      )}
      {viewModal && activeVertical.verticalId == 2 && (
        <ViewHealthCare
          setViewModal={setViewModal}
          viewModal={viewModal}
          data={selectedRow}
        />
      )}
    </Fragment>
  );
};

const DataField = ({ label, icon, value }) => {
  if (!value || value === "N/A") return null;
  return (
    <p className="text-muted mb-2 d-flex align-items-center">
      <span className="me-2">{icon}</span>
      <strong>{label} : &nbsp;</strong> {value}
    </p>
  );
};

export default Location;
