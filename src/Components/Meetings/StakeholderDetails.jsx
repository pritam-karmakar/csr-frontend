import React from "react";
import "bootstrap/dist/css/bootstrap.css";

const StakeholderDetails = ({ meetingDetails, loading }) => {
  console.log(meetingDetails);
  return (
    <fieldset className="border rounded-3 p-3">
      <legend
        className="float-none w-auto px-3"
        style={{ color: "#5C61F2", fontWeight: "600" }}
      >
        Stakeholder Details
      </legend>

      <div className="container">
        <div className="row">
          <div className="col-md-4" style={{ marginBottom: "1rem" }}>
            <div
              style={{
                fontWeight: "bold",
                fontSize: "0.9rem",
                color: "#150dfd",
                margin: "0.2rem",
              }}
            >
              Stakeholder Type
            </div>
            <div style={{ fontWeight: "bold", color: "blueviolet" }}>
              {loading
                ? "Loading..."
                : meetingDetails[0].stakeHoldergroupTypeName}
            </div>
          </div>
          <div className="col-md-4" style={{ marginBottom: "1rem" }}>
            <div
              style={{
                fontWeight: "bold",
                fontSize: "0.9rem",
                color: "#150dfd",
                margin: "0.2rem",
              }}
            >
              Frequency
            </div>
            <div style={{ fontWeight: "bold", color: "blueviolet" }}>
              {loading ? "Loading..." : meetingDetails[0].frequencyNumber}
            </div>
          </div>
          <div className="col-md-4" style={{ marginBottom: "1rem" }}>
            <div
              style={{
                fontWeight: "bold",
                fontSize: "0.9rem",
                color: "#150dfd",
                margin: "0.2rem",
              }}
            >
              No. of Meetings (Yearly)
            </div>
            <div style={{ fontWeight: "bold", color: "blueviolet" }}>
              {loading ? "Loading..." : meetingDetails[0].noOfMeeting}
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-md-4" style={{ marginBottom: "1rem" }}>
            <div
              style={{
                fontWeight: "bold",
                fontSize: "0.9rem",
                color: "#150dfd",
                margin: "0.2rem",
              }}
            >
              Meetings Completed This Year
            </div>
            <div style={{ fontWeight: "bold", color: "blueviolet" }}>
              {loading
                ? "Loading..."
                : meetingDetails[0].MeetingsCompletedThisYear}
            </div>
          </div>
          <div className="col-md-4" style={{ marginBottom: "1rem" }}>
            <div
              style={{
                fontWeight: "bold",
                fontSize: "0.9rem",
                color: "#150dfd",
                margin: "0.2rem",
              }}
            >
              Overall Meetings Completed
            </div>
            <div style={{ fontWeight: "bold", color: "blueviolet" }}>
              {loading
                ? "Loading..."
                : meetingDetails[0].overallTotalMeetingsDone}
            </div>
          </div>
          <div className="col-md-4" style={{ marginBottom: "1rem" }}>
            <div
              style={{
                fontWeight: "bold",
                fontSize: "0.9rem",
                color: "#150dfd",
                margin: "0.2rem",
              }}
            >
              Meetings Left
            </div>
            <div style={{ fontWeight: "bold", color: "blueviolet" }}>
              {loading ? "Loading..." : meetingDetails[0].meetingsLeft}
            </div>
          </div>
        </div>
      </div>
    </fieldset>
  );
};

export default StakeholderDetails;
