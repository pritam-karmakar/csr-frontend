import { useState } from "react";
import DataTable, { createTheme } from "react-data-table-component";
import { Plus } from "react-feather";
import {
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  Col,
  Container,
  Row,
} from "reactstrap";
import ViewShgMembers from "./ViewShgMember";
import AddShgMember from "./AddShgMember";
import EditShgMember from "./EditShgMember";

// // Create a custom **lighter gray** theme, inheriting from "dark"
// createTheme(
//   "lighterGrayTheme",
//   {
//     text: {
//       primary: "#333333", // Dark gray text for contrast
//       secondary: "#555555", // Medium gray for secondary text
//     },
//     background: {
//       default: "#e8e8e8", // **Light gray background**
//     },
//     context: {
//       background: "#d0d0d0", // Slightly darker background for selected rows
//       text: "#222222", // Almost black text for contrast
//     },
//     divider: {
//       default: "#bbbbbb", // Lighter dividers
//     },
//     action: {
//       button: "#999999", // Gray buttons
//       hover: "#aaaaaa", // Slightly darker hover effect
//       disabled: "#cccccc", // Light gray for disabled buttons
//     },
//   },
//   "default"
// ); // Inherit from the default light theme

const ShgMembers = ({ data, shgId, setReload }) => {
  const [selected, setSelected] = useState(null);
  const [addModal, setAddModal] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false);
  const [openViewModal, setOpenViewModal] = useState(false);

  const memberColumns = [
    { name: "Member Name", selector: (row) => row.member_name, grow: 1.2 },
    { name: "Husband Name", selector: (row) => row.husband_name, grow: 1.2 },
    {
      name: "President/Secretary",
      selector: (row) => row.president_secretary,
      grow: 1.2,
    },
    { name: "Caste", selector: (row) => row.caste, grow: 0.5 },
    { name: "Aadhaar No.", selector: (row) => row.aadhaar_no, grow: 1 },
    {
      name: "Action",
      selector: (row) => (
        <div className="gap-2 d-flex">
          <button
            className="btn btn-primary btn-sm"
            onClick={() => {
              setSelected(row);
              setOpenEditModal(true);
            }}
          >
            Edit
          </button>
          <button
            className="btn btn-info btn-sm text-white"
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
      center: true,
      grow: 1.5,
    },
  ];

  return (
    <div className="width-100">
      <Card
        className="border rounded-3 shadow-sm p-3 bg-white"
        style={{ width: "100%" }}
      >
        <CardHeader className="bg-light rounded-3 py-2">
          <Row className="align-items-center position-relative">
            <Col className="text-center fw-bold position-absolute start-50 translate-middle-x">
              SHG Members
            </Col>
            <Col className="d-flex justify-content-end">
              <button
                className="btn btn-primary btn-sm d-flex align-items-center shadow-sm"
                onClick={() => {
                  setAddModal(true);
                }}
              >
                <Plus size={18} className="me-1" /> Add SHG Members
              </button>
            </Col>
          </Row>
        </CardHeader>
        <CardBody className="p-3">
          <Row>
            <DataTable
              className="data-tables theme-scrollbar"
              data={data}
              columns={memberColumns}
              theme="default"
            />
          </Row>
        </CardBody>
      </Card>
      {addModal && (
        <AddShgMember
          setAddModal={setAddModal}
          addModal={addModal}
          setReload={setReload}
          shgId={shgId}
        />
      )}
      {openEditModal && (
        <EditShgMember
          setOpenEditModal={setOpenEditModal}
          openEditModal={openEditModal}
          setReload={setReload}
          shgId={shgId}
          data={selected}
        />
      )}
      {openViewModal && (
        <ViewShgMembers
          setViewModal={setOpenViewModal}
          viewModal={openViewModal}
          data={selected}
        />
      )}
    </div>
  );
};

export default ShgMembers;
