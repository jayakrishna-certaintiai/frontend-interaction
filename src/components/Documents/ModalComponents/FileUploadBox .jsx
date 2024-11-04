import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { GoUpload } from "react-icons/go";
import { MdClose } from "react-icons/md";

const FileUploadBox = ({
  fileNames,
  handleFileChange,
  handleFileDrop,
  handleClearFile,
  uploadError,
  removeFile,
}) => {
  return (
    <Box
      sx={{
        border: "1px dashed #E4E4E4",
        borderWidth: "2px",
        ml: 2,
        mr: 2,
        borderRadius: "20px",
        height: "300px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        overflow: "hidden",
      }}
      onDragOver={(e) => e.preventDefault()}
      onDragEnter={(e) => e.preventDefault()}
      onDrop={handleFileDrop}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          flexDirection: "column",
          cursor: "pointer",
          textAlign: "center",
        }}
        onClick={() => {
          const fileInput = document.getElementById("file-input");
          fileInput.value = "";
          fileInput.click();
        }}
      >
        <input
          id="file-input"
          type="file"
          hidden
          multiple
          onChange={handleFileChange}
          accept=".xlsx,.pdf,.Pdf,.PDF,.pDf,.pdF,.docx"
        />
        <GoUpload style={{ fontSize: "17px", color: "#00A398" }} />
        <Typography sx={{ color: "#00A398" }}>Select Files</Typography>
        <Typography sx={{ color: "#9F9F9F" }}>
          (Drag and drop your file)
        </Typography>
        <Typography sx={{ color: "#FD5707", fontSize: "13px" }}>
          Supported formats(".pdf only")
        </Typography>
      </Box>
      <Box
        sx={{
          // border: "1px solid #E4E4E4",
          borderRadius: "5px",
          maxHeight: "155px",
          overflowY: "auto",
          width: "75%",
          height: "30",
          mt: 2,
          p: 1,
        }}
      >
        {fileNames?.length > 0 &&
          fileNames.map((name, index) => (
            <Box
              key={index}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                mb: 1,
                padding: 1,
                backgroundColor: "#f9f9f9",
                borderRadius: "5px",
                height: "30px",
                width: "100%",
                border: "1px solid #E4E4E4",
              }}
            >
              <Typography variant="body2" sx={{ flexGrow: 1 }}>
                {name}
              </Typography>
              <MdClose
                style={{ cursor: "pointer", color: "#FD5707" }}
                onClick={() => removeFile(index)}
              />
            </Box>
          ))
        }
      </Box>
      {
        fileNames?.length > 0 && (
          <Button color="error" onClick={handleClearFile}>
            Clear All
          </Button>
        )
      }

      {uploadError && <Typography color="error">{uploadError}</Typography>}
    </Box >
  );
};

export default FileUploadBox;
