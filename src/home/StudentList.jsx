import { React, useState, useEffect } from "react";
import axios from "axios";
import { DataGrid } from "@mui/x-data-grid";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Checkbox from "@mui/material/Checkbox";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import CustomRowsOverlay from "./CustomRowsOverlay";
import TableContainer from "@mui/material/TableContainer";
import Table from "@mui/material/Table";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import TableBody from "@mui/material/TableBody";
import SearchBar from "./SearchBar";






function StudentList() {




  const [selectedIds, setSelectedIds] = useState([]);
  const [student, setStudent] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(5);

  const handleCheckBoxChange = (event, id) => {
    if (event.target.checked) {
      setSelectedIds((prev) => [...prev, id]);
    } else {
      setSelectedIds((prev) => prev.filter((item) => item !== id));
    }
  };

  

  // const columns = [
  //   {
  //     field: "select",
  //     headerName: "ID",
  //     width: 80,
  //     sortable: false,
  //     renderCell: (params) => (
  //       <Checkbox
  //         checked={selectedIds.includes(params.row.id)}
  //         value={params.row.id}
  //         onChange={(e) => handleCheckBoxChange(e, params.row.id)}
  //       />
  //     ),
  //   },
  //   { field: "name", headerName: "FirstName", flex: 1 },
  //   { field: "lastName", headerName: "LastName", flex: 1 },
  //   { field: "city", headerName: "City", flex: 1 },
  //   { field: "age", headerName: "Age", flex: 1 },
  //   { field: "email", headerName: "Mail", flex: 1 },
  //   {
  //     field: "operations",
  //     headerName: "Operations",
  //     sortable: false,
  //     flex: 1,
  //     renderCell: (params) => (
  //       <>
  //         <IconButton color="primary">
  //           <EditIcon />
  //         </IconButton>
  //         <IconButton color="error">
  //           <DeleteIcon />
  //         </IconButton>
  //       </>
  //     ),
  //   },
  // ];

  const columns=[
     {id:'1',header: 'Id'},
      {id:'2',header:'Name'},
      {id:'3',header:'LastName'},
      {id:'4',header:'City'},
      {id:'5',header:'Age'},
      {id:'6',header:'Email'},
      {id:'9',header:'Operations'}
  ]

  const rows=[
    {id:'123',name:'chethan',lastName:'sh',City:'pavagada',age:'20',email:'chethan6223@gmail.com'}
  ]
  useEffect(() => {
    setLoading(true);
    axios
      .get(
        `http://localhost:8080/api/v1/getAllUsers?page=${page}&size=${pageSize}`
      )
      .then((response) => {
       
        if (response.data.code === '200') {
          setStudent(response.data.object);
        }
       
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [page, pageSize]);

 return (
  <>
  <SearchBar/>
  <Box
    component="main"
    sx={{
      flexGrow: 1,
      ml: { sm: "152px" },     // space for sidebar
      pr: 2,
      pl: 2,
      width:'215vh',
      height:'100vh'
    }}
  >
    <TableContainer
      sx={{
        maxHeight: {
          xs: 300,
          sm: 350,
          md: 400,
          lg: 440,
          xl: 900,
        },
        overflowX: "auto",
        flexGrow:1,
        display:'flex',

        // main content width
        width: {
          xs: "100%",
          sm: "100%",
          md: "95%",
          lg: "90%",
          xl: "85%",
        },
        mx: "auto",
      }}
    >
      <Table stickyHeader aria-label="sticky table">
        <TableHead>
          <TableRow>
            {columns.map((col) => (
              <TableCell
                key={col.id}
                sx={{
                  backgroundColor: "#f5f5f5",
                  fontWeight: "bold",
                  fontSize: { xs: "10px", sm: "12px", md: "14px" },
                }}
              >
                {col.header}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {student.map((std) => (
            <TableRow
              key={std.id}
              sx={{
                "&:hover": { backgroundColor: "#fafafa" },
              }}
            >
              <TableCell><Checkbox value={std.id}/></TableCell>
              <TableCell>{std.name}</TableCell>
              <TableCell>{std.lastName}</TableCell>
              <TableCell>{std.city}</TableCell>
              <TableCell>{std.age}</TableCell>
              <TableCell>{std.email}</TableCell>
              <TableCell><DeleteIcon value={std.id}/><EditIcon value={std.id}/></TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  </Box>
  </>
);

}

export default StudentList;
