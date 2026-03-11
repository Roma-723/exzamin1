import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useTodo } from "../../store/store";
import { useFormik } from "formik";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

const GetByIdSync = () => {
  const { id } = useParams();
  const { data, editUser } = useTodo();

  const user = data.find((e) => e.id == id);
  const navigate=useNavigate()
  const [open, setOpen] = useState(false);

  const { handleChange, handleSubmit, values } = useFormik({
    initialValues: {
      name: user?.name,
      age: user?.age 
    },
    onSubmit: (values) => {
      editUser({
        ...user,
        name: values.name,
        age: values.age,
      });
      setOpen(false);
    },
  });

  return (
    <div className="flex items-center justify-center h-[80vh] bg-gray-100">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-[350px] text-center">
        <h2 className="text-2xl font-bold mb-6">{user.name}</h2>

        <p>ID: {user?.id}</p>
        <p>Age: {user?.age}</p>

        <button
          className="mt-5 bg-blue-500 text-white px-4 py-2 rounded"
          onClick={() => setOpen(true)}
        >
          Edit
        </button>

        <Modal open={open} onClose={() => setOpen(false)}>
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: 300,
              bgcolor: "white",
              p: 4,
              borderRadius: 2,
            }}
          >
            <form onSubmit={handleSubmit}>
              <TextField
                name="name"
                label="Name"
                value={values.name}
                onChange={handleChange}
                fullWidth
                sx={{ mb: 2 }}
              />

              <TextField
                name="age"
                label="Age"
                type="number"
                value={values.age}
                onChange={handleChange}
                fullWidth
                sx={{ mb: 2 }}
              />

              <Button type="submit" variant="contained" fullWidth>
                Save
              </Button>
            </form>
          </Box>
        </Modal>
        <button onClick={()=>navigate(-1)} className="bg-green-600 px-3 py-2 rounded-[5px] text-white">Go Back</button>
      </div>
    </div>
  );
};

export default GetByIdSync;