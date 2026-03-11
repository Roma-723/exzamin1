import React, { useState } from "react";
import { useTodo } from "../../store/store";
import { styled } from "@mui/material/styles";
import { Table, TableBody, TableCell, tableCellClasses, TableContainer, TableHead, TableRow, Paper, Switch, Button, Container, Box, Typography, TextField} from "@mui/material";
import { Link } from "react-router-dom";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import { useFormik } from "formik";
import * as Yup from "yup";

const Home = () => {

  const { data, deleteUser, checkUser, addUser } = useTodo();

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [select, setSelect] = useState("All");

  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));

  const NameSchema = Yup.object({
    name: Yup.string().min(3).max(50).required(),
    age: Yup.number().min(1).max(100).required()
  });

  const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
      backgroundColor: "#1976d2",
      color: theme.palette.common.white,
      fontSize: 16,
      fontWeight: "bold"
    },
    [`&.${tableCellClasses.body}`]: {
      fontSize: 15
    }
  }));

  const StyledTableRow = styled(TableRow)(() => ({
    "&:nth-of-type(odd)": {
      backgroundColor: "#f5f5f5"
    },
    "&:hover": {
      backgroundColor: "#e3f2fd",
      transition: "0.3s"
    }
  }));

  const formik = useFormik({
    initialValues: {
      name: "",
      age: ""
    },
    validationSchema: NameSchema,
    onSubmit: (values) => {
      addUser({
        id: Date.now(),
        name: values.name,
        age: values.age,
        status: false
      });
      formik.resetForm();
      setOpen(false);
    }
  });

  const filtered = data
    .filter((e) =>
      e.name.toLowerCase().includes(search.toLowerCase().trim())
    )
    .filter((e) => {
      if (select === "All") return true;
      if (select === "active") return e.status === true;
      if (select === "inactive") return e.status === false;
    });

  return (
    <Container sx={{ mt: 5 }}>

      <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
        <TextField
          label="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={select}
          onChange={(e) => setSelect(e.target.value)}
        >
          <option value="All">All</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>

        <Button variant="contained" onClick={() => setOpen(true)}>
          Add User
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>

          <TableHead>
            <TableRow>
              <StyledTableCell>#</StyledTableCell>
              <StyledTableCell align="center">Name</StyledTableCell>
              <StyledTableCell align="center">Age</StyledTableCell>
              <StyledTableCell align="center">Status</StyledTableCell>
              <StyledTableCell align="center">Actions</StyledTableCell>
            </TableRow>
          </TableHead>

          <TableBody>

            {filtered.map((row, i) => (
              <StyledTableRow key={row.id}>

                <StyledTableCell>
                  {i + 1}
                </StyledTableCell>

                <StyledTableCell align="center">
                  {row.name}
                </StyledTableCell>

                <StyledTableCell align="center">
                  {row.age}
                </StyledTableCell>

                <StyledTableCell align="center">
                  <Typography
                    sx={{
                      color: row.status ? "green" : "red",
                      fontWeight: "bold"
                    }}
                  >
                    {row.status ? "Active" : "Inactive"}
                  </Typography>
                </StyledTableCell>

                <StyledTableCell align="center">
                  <Box display="flex" justifyContent="center" gap={2}>

                    <Button
                      variant="contained"
                      color="error"
                      onClick={() => deleteUser(row.id)}
                    >
                      Delete
                    </Button>

                    <Link to={`/info/${row.id}`}>
                      <Button variant="contained" color="info">
                        Info
                      </Button>
                    </Link>

                    <Switch
                      checked={row.status}
                      onChange={() => checkUser(row.id)}
                    />

                  </Box>
                </StyledTableCell>

              </StyledTableRow>
            ))}

          </TableBody>
        </Table>
      </TableContainer>

      <Dialog fullScreen={fullScreen} open={open}>

        <form onSubmit={formik.handleSubmit}>

          <Box sx={{ p: 3, display: "flex", flexDirection: "column", gap: 2 }}>

            <TextField
              name="name"
              label="Name"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />

            {formik.touched.name && formik.errors.name && (
              <Typography color="error">
                {formik.errors.name}
              </Typography>
            )}

            <TextField
              type="number"
              name="age"
              label="Age"
              value={formik.values.age}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />

            {formik.touched.age && formik.errors.age && (
              <Typography color="error">
                {formik.errors.age}
              </Typography>
            )}

            <Box sx={{ display: "flex", gap: 2, mt: 2 }}>

              <Button
                variant="contained"
                color="error"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                variant="contained"
                color="primary"
              >
                Save
              </Button>

            </Box>

          </Box>

        </form>

        <DialogActions />

      </Dialog>

    </Container>
  );
};

export default Home;