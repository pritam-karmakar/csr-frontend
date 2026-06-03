import React, { useState, useEffect } from "react";
import { Input } from "reactstrap";
import { useLocation } from "react-router-dom";
import axiosInstance from "../../../Services/AxiosInstance";
import { useAppDispatch } from "../../../Redux/hooks";
import {
  financialYearAction,
  stateAction,
  districtAction,
  blockAction,
  gpAction,
  villageAction,
} from "../../../Redux/slices/headerFilterSlice";
import {
  financialYearsAction,
  fetchVerticalProjectThunk,
} from "../../../Redux/slices/commonSlice";
import SelectWithSearchAndPagination from "../../../Common/Component/SelectWithSearchAndPagination";

const LeftHeader = () => {
  const location = useLocation();

  const dispatch = useAppDispatch();

  const [financialYear, setFinancialYear] = useState([]);
  const [FinancialYearForVerticals, setFinancialYearForVerticals] = useState(
    []
  );
  const [states, setStates] = useState([]);
  const [districts, setDistrict] = useState([]);
  const [blocks, setBlock] = useState([]);
  const [gps, setGp] = useState([]);
  const [villages, setVillage] = useState([]);

  const [financialYearId, setFinancialYearId] = useState([]);
  const [stateId, setStateId] = useState("");
  const [districtId, setDistrictId] = useState("");
  const [blockId, setBlockId] = useState("");
  const [gpId, setGpId] = useState("");
  const [villageId, setVillageId] = useState("");
  const [segment, setSegment] = useState([]);
  useEffect(() => {
    dispatch(fetchVerticalProjectThunk());
  }, []);
  useEffect(() => {
    setSegment(location.pathname.split("/"));
    setFinancialYearId("");
    dispatch(financialYearAction(""));
  }, [location]);
  // verticalName = () =>{
  //   segments= location.pathname.split('/').filter(Boolean);

  // }
  console.log("location", location);

  useEffect(() => {
    async function fetchFY() {
      const res = await axiosInstance.get("csr/financial-year-list");
      if (res.status) {
        // setFinancialYear(res.data);
        setFinancialYear(
          res.data.map((item) => ({
            id: item.financialYearId,
            name: item.year,
          }))
        );
        setFinancialYearForVerticals(
          res.data.map((item) => ({
            id: item.year,
            name: item.year,
          }))
        );
        dispatch(financialYearsAction(res.data));
      }
    }
    fetchFY();
  }, []);

  useEffect(() => {
    async function fetchStates() {
      const res = await axiosInstance.get("lrms/state");
      if (res.status) {
        // setStates(res.data)
        setStates(
          res.data.map((item) => ({
            id: item.stateId,
            name: item.stateName,
          }))
        );
      }
    }
    fetchStates();
  }, []);

  const loadDistrict = async (state) => {
    if (state !== "") {
      setStateId(state);
      dispatch(stateAction(state));
      const res = await axiosInstance.get(`lrms/district/${state}`);
      // setDistrict(res.data)
      setDistrict(
        res.data.map((item) => ({
          id: item.distId,
          name: item.distName,
        }))
      );
    } else {
      setStateId("");
      dispatch(stateAction(""));

      setDistrict([]);
    }
    setBlock([]);
    setGp([]);
    setVillage([]);

    setBlockId("");
    setGpId("");
    setVillageId("");
    setDistrictId("");

    dispatch(districtAction(""));
    dispatch(blockAction(""));
    dispatch(gpAction(""));
    dispatch(villageAction(""));
  };
  const loadBlock = async (district) => {
    if (district !== "") {
      setDistrictId(district);
      dispatch(districtAction(district));
      const res = await axiosInstance.get(`lrms/block/${district}`);
      // setBlock(res.data)
      setBlock(
        res.data.map((item) => ({
          id: item.blockId,
          name: item.blockName,
        }))
      );
    } else {
      setDistrictId("");
      dispatch(districtAction(""));
      setBlock([]);
    }
    setGp([]);
    setVillage([]);

    setGpId("");
    setVillageId("");

    dispatch(gpAction(""));
    dispatch(villageAction(""));
  };
  const loadGp = async (block) => {
    if (block !== "") {
      setBlockId(block);
      dispatch(blockAction(block));
      const res = await axiosInstance.get(`lrms/grampanchayat/${block}`);
      // setGp(res.data)
      setGp(
        res.data.map((item) => ({
          id: item.grampanchayatId,
          name: item.grampanchayatName,
        }))
      );
    } else {
      setBlockId("");
      dispatch(blockAction(""));
      setGp([]);
    }
    setVillage([]);
    setVillageId("");

    dispatch(villageAction(""));
  };

  const loadVillage = async (gp) => {
    if (gp !== "") {
      setGpId(gp);
      dispatch(gpAction(gp));
      const res = await axiosInstance.get(`lrms/village/${gp}`);
      // setVillage(res.data)
      setVillage(
        res.data.map((item) => ({
          id: item.villageId,
          name: item.villageName,
        }))
      );
    } else {
      setGpId("");
      dispatch(gpAction(""));
      setVillage([]);
    }
  };

  return (
    <div className="left-header col horizontal-wrapper ps-0">
      <div className=" simple-list left-menu-header">
        {location &&
          (location.pathname === "/dashboard" || segment[1] === "project") && (
            <div className="header-left d-flex">
              <SelectWithSearchAndPagination
                location={location.pathname}
                options={FinancialYearForVerticals}
                selectedValue={financialYearId}
                onSelect={(value) => {
                  setFinancialYearId(value);
                  dispatch(financialYearAction(value));
                }}
                placeholder="Select FY"
              />
              {segment[1] !== "project" && (
                <SelectWithSearchAndPagination
                  location={location.pathname}
                  options={states}
                  selectedValue={stateId}
                  onSelect={(value) => {
                    loadDistrict(value);
                  }}
                  placeholder="State"
                />
              )}
              {segment[1] !== "project" && (
                <SelectWithSearchAndPagination
                  location={location.pathname}
                  options={districts}
                  selectedValue={districtId}
                  onSelect={(value) => {
                    loadBlock(value);
                  }}
                  placeholder="District"
                />
              )}{" "}
              {segment[1] !== "project" && (
                <SelectWithSearchAndPagination
                  location={location.pathname}
                  options={blocks}
                  selectedValue={blockId}
                  onSelect={(value) => {
                    loadGp(value);
                  }}
                  placeholder="Block"
                />
              )}{" "}
              {segment[1] !== "project" && (
                <SelectWithSearchAndPagination
                  location={location.pathname}
                  options={gps}
                  selectedValue={gpId}
                  onSelect={(value) => {
                    loadVillage(value);
                  }}
                  placeholder="GP"
                />
              )}{" "}
              {segment[1] !== "project" && (
                <SelectWithSearchAndPagination
                  location={location.pathname}
                  options={villages}
                  selectedValue={villageId}
                  onSelect={(value) => {
                    setVillageId(value);
                    dispatch(villageAction(value));
                  }}
                  placeholder="Village"
                />
              )}
            </div>
          )}
      </div>
    </div>
  );
};

export default LeftHeader;
