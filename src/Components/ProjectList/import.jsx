import { useEffect, useState } from "react";
import {
  FormGroup,
  Label,
  Modal,
  ModalBody,
  ModalHeader,
  Button,
  Progress,
} from "reactstrap";
import { Formik, Form as FormikForm } from "formik";
import axiosInstance from "../../Services/AxiosInstance";
import { Alerts, P } from "../../AbstractElements";
import { toast } from "react-toastify";
import Dropzone from "react-dropzone";
import * as XLSX from "xlsx";
import { Eye } from "react-feather";
import { AgGridReact } from "ag-grid-react"; // Import AG Grid React component
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import requiredFields from "./requiredFields";

const Import = ({ openModal, setOpenModal, setReload, project }) => {
  const [formErrorMessage, setFormErrorMessage] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewData, setPreviewData] = useState([]);
  const [headers, setHeaders] = useState([]);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [isSheetFormatted, setIsSheetFormatted] = useState(true);
  const [isEmptyHeaders, setIsEmptyHeaders] = useState(false);
  const [sheetErrorMessages, setSheetErrorMessages] = useState([]);

  const importToggle = () => {
    setOpenModal(!openModal);
  };

  const handleFileDrop = (acceptedFiles) => {
    const file = acceptedFiles[0];

    if (!file) {
      setFormErrorMessage("Please upload a valid file.");
      return;
    }

    const validTypes = [
      "text/csv",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ];
    if (!validTypes.includes(file.type)) {
      setFormErrorMessage(
        "Invalid file type. Only CSV or XLSX files are allowed."
      );
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setFormErrorMessage(
        "File size exceeds 2 MB. Please select a smaller file."
      );
      return;
    }

    setFormErrorMessage(null);
    setSelectedFile(file);

    // Parse file and prepare for preview
    const reader = new FileReader();

    reader.onload = (e) => {
      const binaryData = e.target.result;
      const workbook = XLSX.read(binaryData, {
        type: "binary",
        cellDates: true,
      });

      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(sheet, { header: 1 });

      if (jsonData.length > 1) {
        const headers = jsonData[0];
        setHeaders(headers);
        // empty header check
        if (headers.includes(undefined)) {
          setIsEmptyHeaders(true);
          setSheetErrorMessages((prev) => [
            ...prev,
            "Headers can not be left empty if cells are filled.",
          ]);
        }
        //todo: check which vertical fields here. instead of healthcare check all
        const uniqueMandatoryFields = new Set(
          requiredFields[project.slug].map((field) => field.trim())
        );
        headers.forEach((header) => {
          const normalizedHeader = header.trim(); // Trim and lowercase
          if (uniqueMandatoryFields.has(normalizedHeader)) {
            uniqueMandatoryFields.delete(normalizedHeader);
          }
        });
        
        // console.log("Final Headers:", headers);
        // console.log("Remaining Fields:", [...uniqueMandatoryFields]);        

        if (uniqueMandatoryFields.size !== 0) {
          setSheetErrorMessages((prev) => [
            ...prev,
            `Headers must have ${Array.from(uniqueMandatoryFields)
              // .map((field) => field.toUpperCase())
              .join(", ")} fields for this project.`,
          ]);
          setTimeout(() => setIsSheetFormatted(false), 0);
        }

        let hasBlankCell = false; // Flag for blank cells
        let hasInvalidDate = false; // Flag for date cells

        const result = jsonData
          .slice(1)
          // check if the row is not empty
          .filter((row) => row.length !== 0)
          .map((row) => {
            const obj = {};

            headers.forEach((header, i) => {
              const cleanedHeader = header.replace(/\s|\./g, "_").toLowerCase();
              let cellValue = row[i];

              //Check and ignore empty arrays
              if (Array.isArray(cellValue) && cellValue.length === 0) {
                cellValue = null; // Treat empty arrays as null
              }

              // todo: date format headers can be added here
              // check for date format in cells when header is adm/reg.date or date
              if (
                header.toLowerCase() === "adm/reg.date" ||
                header.toLowerCase() === "adm./reg.date" ||
                header.toLowerCase() === "adm./reg. date" ||
                header.toLowerCase() === "adm/reg. date" ||
                header.toLowerCase() === "date"
              ) {
                if (cellValue instanceof Date) {
                  cellValue = cellValue.toLocaleDateString("en-CA");; // Convert to YYYY-MM-DD
                } else {
                  // 🚨 Add error if it's not a valid date
                  hasInvalidDate = true;
                }
              }

              if (cellValue instanceof Date) {
                cellValue = cellValue.toLocaleDateString("en-CA");; // Extracts YYYY-MM-DD
              }

              if (
                cellValue == null ||
                (typeof cellValue === "string" && cellValue.trim() === "")
              ) {
                hasBlankCell = true; // Mark as blank cell found
              }

              obj[cleanedHeader] =
                cellValue !== undefined ? `${cellValue}` : null;
            });

            return obj;
          });

        if (hasBlankCell) {
          setSheetErrorMessages((prev) => [
            ...prev,
            "Cells cannot be empty or merged.",
          ]);
        }
        if (hasInvalidDate) {
          setSheetErrorMessages((prev) => [
            ...prev,
            "Date fields must be in date format. It must be in (YYYY-MM-DD) format.",
          ]);
        }

        setPreviewData(result);
        setIsSheetFormatted(!hasBlankCell && !hasInvalidDate); // Set false if any blank cell is found
      } else {
        setHeaders([]);
        setPreviewData([]);
        setIsSheetFormatted(false); // No data means sheet is not formatted correctly
      }
    };
    reader.readAsBinaryString(file);
  };

  // useEffect(() => {
  //   console.log(project.slug);
  // }, [project]);

  function formatDate(admRegDate) {
    const excelBaseDate = new Date(1900, 0, 0);
    return new Date(
      excelBaseDate.getTime() + (admRegDate - 2) * 24 * 60 * 60 * 1000
    )
      .toISOString()
      .split("T")[0];
  }
  // console.log(formatDate(38719));

  const handleSubmit = async () => {
    setIsPreviewOpen(false);
    if (!selectedFile) {
      setFormErrorMessage("Please select a file before submitting.");
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);
    const formData = new FormData();
    formData.append("files", selectedFile);

    try {
      const response = await axiosInstance.put(
        `csr/upload_documents?projectId=${project.projectId}`,
        formData,
        {
          onUploadProgress: (progressEvent) => {
            const progress = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
            setUploadProgress(progress);
          },
        }
      );

      if (response.status) {
        toast.success("Project Imported Successfully");
        setOpenModal(false);
        setReload(Math.random());
      }
    } catch (error) {
      setFormErrorMessage(error.response.data.message);
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  return (
    <>
      {/* Import Modal */}
      <Modal isOpen={openModal} toggle={importToggle} size="md" centered>
        <ModalHeader toggle={importToggle}>Import Project</ModalHeader>
        <ModalBody className="p-4">
          <Formik
            initialValues={{}}
            onSubmit={() => {
              // Open the preview modal only on the form submission for preview
              setIsPreviewOpen(true);
            }}
          >
            {({ isSubmitting }) => (
              <FormikForm>
                <FormGroup>
                  <Label htmlFor="file" className="mb-2">
                    Select CSV/XLSX File for {project.projectName}
                  </Label>
                  <Dropzone onDrop={handleFileDrop} multiple={false}>
                    {({ getRootProps, getInputProps }) => (
                      <div
                        {...getRootProps()}
                        className="dropzone border rounded p-4 text-center"
                      >
                        <input {...getInputProps()} />
                        {selectedFile ? (
                          <p className="m-0">
                            Selected file:{" "}
                            <span className="text-danger">
                              {selectedFile.name}
                            </span>
                          </p>
                        ) : (
                          <p className="m-0">
                            Drag and drop a CSV or XLSX file here, or click to
                            select one (Max size: 2 MB)
                          </p>
                        )}
                      </div>
                    )}
                  </Dropzone>
                  <p
                    style={{
                      textAlign: "center",
                      fontSize: "x-small",
                      color: "#ccc",
                      marginBottom: "0 !important",
                    }}
                  >
                    To Download Sample File Click{" "}
                    <a
                      style={{
                        color: "red",
                        cursor: "pointer",
                      }}
                    >
                      HERE
                    </a>
                  </p>
                  {selectedFile &&
                    (isSheetFormatted ? (
                      <p className="text-primary text-center fst-italic">
                        Your File is formatted properly. Click Import to upload
                        Data.
                      </p>
                    ) : (
                      <div>
                        <p className="text-danger text-center mb-0 fst-italic">
                          Your File is not formatted properly. Click Preview to
                          check. Possible reasons:
                        </p>
                        {sheetErrorMessages &&
                          sheetErrorMessages.map((message, index) => (
                            <p
                              key={index}
                              className="text-danger text-start mb-0 fst-italic"
                            >
                              ({index + 1}) {message}
                            </p>
                          ))}
                      </div>
                    ))}
                </FormGroup>

                {isUploading && (
                  <Progress value={uploadProgress} className="my-3">
                    {uploadProgress}%
                  </Progress>
                )}

                {formErrorMessage && (
                  <Alerts attrAlert={{ color: "danger dark" }}>
                    {formErrorMessage}
                  </Alerts>
                )}

                <div className="d-flex justify-content-end mt-4">
                  <Button
                    color="danger"
                    type="submit" // This submits the form to show the preview
                    disabled={!selectedFile || isEmptyHeaders}
                  >
                    <Eye size={16} /> Preview
                  </Button>
                  <Button
                    type="button"
                    color="primary"
                    disabled={
                      !selectedFile || !isSheetFormatted || isEmptyHeaders
                    }
                    className="ms-1"
                    onClick={handleSubmit} // This triggers the actual submission logic
                  >
                    Import
                  </Button>
                </div>
              </FormikForm>
            )}
          </Formik>
        </ModalBody>
      </Modal>

      {/* Preview Modal with AG Grid */}
      <Modal
        isOpen={isPreviewOpen}
        toggle={() => {
          setIsPreviewOpen(false);
        }}
        size="xl"
        centered
      >
        <ModalHeader toggle={() => setIsPreviewOpen(false)}>
          Preview Data
        </ModalHeader>
        <ModalBody>
          <div
            style={{ height: "400px", width: "100%" }}
            className="ag-theme-alpine"
          >
            {headers.length > 0 && (
              <AgGridReact
                columnDefs={headers.map((header) => ({
                  headerName: header,
                  field: header.replace(/\s|\./g, "_").toLowerCase(),
                  sortable: true,
                  filter: true,
                  resizable: true,
                  cellStyle: (params) => {
                    return ((typeof params.value === "string" && params.value.trim() === "") || params.value == null)
                      ? { backgroundColor: "red" }
                      : {};
                  },
                }))}
                // defaultColDef={{
                //   flex: 1, // Distribute columns evenly
                //   minWidth: 100, // Set a minimum width for all columns
                //   filter: true, // Enable filtering by default
                //   sortable: true, // Enable sorting by default
                // }}
                style={{ height: "100%" }}
                rowData={previewData}
                paginationPageSize={20}
                pagination={true}
                animateRows={true}
              />
            )}
          </div>
          <div className="d-flex justify-content-end mt-4">
            <Button
              color="danger"
              type="button"
              onClick={() => {
                setIsPreviewOpen(false);
              }}
            >
              Close
            </Button>
          </div>
        </ModalBody>
      </Modal>
    </>
  );
};

export default Import;
