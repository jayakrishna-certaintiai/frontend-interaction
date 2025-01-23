import React, { useEffect, useState } from 'react'

const styleConstants = {
    filterDownloadStyle: {
        color: "white",
        borderRadius: "50%",
        backgroundColor: "#00A398",
        fontSize: "28px",
        padding: "5px",
        marginRight: "16px",
        cursor: "pointer",
    },
    tableContainerStyle: {
        borderLeft: "1px solid #E4E4E4",
    },
    overlay: {
    },
    containerDimmed: {
    },
};

const headerCellStyle = {
    fontSize: "13px",
    borderRight: "1px solid #ddd",
    borderLeft: "1px solid #ddd",
    whiteSpace: "nowrap",
    py: 0.8,
    textAlign: "left",
    position: "sticky",
    top: 0,
    zIndex: 10,
    backgroundColor: "#ececec",
    cursor: "pointer",
};
const theme = createTheme({
    components: {
        MuiCheckbox: {
            styleOverrides: {
                root: {
                    color: '#00A398 !important',
                    height: '-5em',
                },
                checked: {
                    color: '#00A398 !important',

                },
                menu: {
                    sx: {
                        width: '150px',
                        fontSize: '12px',
                        padding: '4px 8px',
                    },
                },
            },
        },
    },
});

const tableData = {
    columns: [
        "Sheet ID", "Sheet Name", "Account Name", "Project ID (Project Code)", "Project Name",
        "Uploaded By", "Uploaded On", "Status", "Total Records", "Processed Records"],
};


const UploadSheetsTableStack = () => {
    const [search, setSearch] = useState("");
    const [filteredRows, setFilteredRows] = useState([]);
    const [sheets, setSheets] = useState([]);

    const fieldNameMapping = {
        sheetid: "sheet_id",
        sheetName: "sheet_name",
        accountName: "account_name",
        projectId: "project_code",
        projectName: "project_name",
        UploadedBy: "uploaded_by",
        uploadedOn: "uploaded_on",
        status: "status",
        totalRecords: "total_records",
        processedRecords: "processed_records"
    }

    useEffect(() => {
        if (!Array.isArray(sheets)) {
          setFilteredRows([]);
          return;
        }
      
        const lowerCaseSearch = search?.toLowerCase();
      
        const filteredData = sheets
          .map((row) => {
            const mappedRow = {
              id: row.projectId || `generated-id-${Math.random()}`,
              ...Object.fromEntries(
                Object.entries(fieldNameMapping).map(([field, mappedField]) => [
                  field,
                  mappedField === "uploaded_by"
                    ? row[mappedField]?.replaceAll("Z", "").replaceAll("T", " ") || ""
                    : row[mappedField] || "",
                ])
              ),
            };
            return mappedRow;
          })
          .filter((row) =>
            search
              ? Object.values(row)
                  .filter(Boolean) // Exclude null/undefined values
                  .some((value) => value.toString().toLowerCase().includes(lowerCaseSearch))
              : true
          );
      
        setFilteredRows(filteredData);
      }, [search, sheets]);
      

    // const mappedRows = Array.isArray(sheets) ? sheets.map((row) => {
    //     const mappedRow = {};

    // })



    return (
        <div>UploadSheetsTableStack</div>
    )
}

export default UploadSheetsTableStack