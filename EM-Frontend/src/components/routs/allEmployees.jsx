// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import toast, {Toaster} from "react-hot-toast";

// function AllEmployees() {
//     const [employees, setEmployees] = useState([]);

//     useEffect(() => {
//         fetchEmployees();
//     }, []);

//     const fetchEmployees = async () => {
//         try {
//             const response = await axios.get("/api/employees");
//             let empData = [];

//             if (Array.isArray(response.data)) {
//                 empData = response.data;
//             } else if (Array.isArray(response.data.data)) {
//                 empData = response.data.data;
//             } else if (Array.isArray(response.data.employees)) {
//                 empData = response.data.employees;
//             }

//             setEmployees(empData);
//         } catch (error) {
//             console.error("Error fetching employees:", error);
//         }
//     };
//     const deleteEmployee = async (id) => {
//         try {
//             await axios.delete(`/api/delete/${id}`);
//             toast.success("Employee deleted successfully!");
//             fetchEmployees();
//         } catch (error) {
//             toast.error("Error deleting employee!");
//         }
//     };
//     const updateEmployee = async (emp) => {
//         const name = prompt("Enter new name:", emp.name);
//         const email = prompt("Enter new email:", emp.email);
//         const password = prompt("Enter new password:", emp.password);

//         if (!name || !email || !password) {
//             toast.error("All fields are required!");
//             return;
//         }

//         try {
//             await axios.put(`/api/update/${emp.id}`, {
//                 name,
//                 email,
//                 password
//             });

//             toast.success("Employee updated successfully!");
//             fetchEmployees(); 
//         } catch (error) {
//             toast.error("Error updating employee!");
//         }
//     };


//     return (
//         <>
//         <Toaster position="top-right" />
//         <table border="1" cellPadding="3" className="border-none border-collapse w-full">
//             <thead className="text-left">
//                 <tr>
//                     <th colSpan="4">Employees List: {employees?.length || 0}</th>
//                 </tr>
//                 <tr>
//                     <th>Employee ID</th>
//                     <th>Name</th>
//                     <th>Email</th>
//                     <th>password</th>
//                 </tr>
//             </thead>
//             <tbody>
//                 {Array.isArray(employees) &&
//                     employees.map((emp) => (
//                         <tr key={emp.id}>
//                             <td>{emp.id}</td>
//                             <td>{emp.name}</td>
//                             <td>{emp.email}</td>
//                             <td>{emp.password}</td>

//                         <td><button className="bg-blue-600 text-white px-4 py-2 rounded mt-4 
//                         hover:bg-blue-700" onClick={() => deleteEmployee(emp.id)}>Delete</button></td>
//                             <td><button className="bg-blue-600 text-white px-4 py-2 rounded mt-4 
//                         hover:bg-blue-700" onClick={() => updateEmployee(emp.id)}>Edit</button></td>
//                         </tr>
//                     ))}

//             </tbody>
//         </table>
//         </>
//     );
// }

// export default AllEmployees;

import React, { useState, useEffect } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

function AllEmployees() {
    const [employees, setEmployees] = useState([]);
    const [editId, setEditId] = useState(null); // which row is in edit mode
    const [editData, setEditData] = useState({
        name: "",
        email: "",
        password: ""
    });

    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = async () => {
        try {
            const response = await axios.get("/api/employees");
            let empData = [];

            if (Array.isArray(response.data)) empData = response.data;
            else if (Array.isArray(response.data.data)) empData = response.data.data;
            else if (Array.isArray(response.data.employees)) empData = response.data.employees;

            setEmployees(empData);
        } catch (error) {
            console.error("Error fetching employees:", error);
        }
    };

    const deleteEmployee = async (id) => {
        try {
            await axios.delete(`/api/delete/${id}`);
            toast.success("Employee deleted successfully!");
            fetchEmployees();
        } catch (error) {
            toast.error("Error deleting employee!");
        }
    };

    const startEdit = (emp) => {
        setEditId(emp.id);
        setEditData({
            name: emp.name,
            email: emp.email,
            password: emp.password,
        });
    };

    const saveEdit = async (id) => {
        try {
            await axios.put(`/api/update/${id}`, {
                name: editData.name,
                email: editData.email,
                password: editData.password,
            });

            toast.success("Employee updated successfully!");
            setEditId(null); // exit edit mode
            fetchEmployees();
        } catch (error) {
            toast.error("Error updating employee!");
        }
    };

    return (
        <>
            <Toaster position="top-right" />
            <table border="1" cellPadding="3" className="border-none border-collapse w-full">
                <thead className="text-left">
                    <tr>
                        <th colSpan="6">Employees List: {employees.length}</th>
                    </tr>
                    <tr>
                        <th>Employee ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Password</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {employees.map((emp) => (
                        <tr key={emp.id}>
                            <td>{emp.id}</td>

                            {/* If this row is in edit mode */}
                            {editId === emp.id ? (
                                <>
                                    <td>
                                        <input
                                            type="text"
                                            value={editData.name}
                                            onChange={(e) =>
                                                setEditData({ ...editData, name: e.target.value })
                                            }
                                            className="border px-2 py-1 rounded"
                                        />
                                    </td>

                                    <td>
                                        <input
                                            type="email"
                                            value={editData.email}
                                            onChange={(e) =>
                                                setEditData({ ...editData, email: e.target.value })
                                            }
                                            className="border px-2 py-1 rounded"
                                        />
                                    </td>

                                    <td>
                                        <input
                                            type="text"
                                            value={editData.password}
                                            onChange={(e) =>
                                                setEditData({ ...editData, password: e.target.value })
                                            }
                                            className="border px-2 py-1 rounded"
                                        />
                                    </td>

                                    <td>
                                        <button
                                            className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700 mr-2"
                                            onClick={() => saveEdit(emp.id)}
                                        >
                                            Save
                                        </button>
                                        <button
                                            className="bg-gray-600 text-white px-4 py-1 rounded hover:bg-gray-700"
                                            onClick={() => setEditId(null)}
                                        >
                                            Cancel
                                        </button>
                                    </td>
                                </>
                            ) : (
                                <>
                                    {/* Normal (View) Mode */}
                                    <td>{emp.name}</td>
                                    <td>{emp.email}</td>
                                    <td>{emp.password}</td>

                                    <td>
                                        <button
                                            className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700 mr-2"
                                            onClick={() => startEdit(emp)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700"
                                            onClick={() => deleteEmployee(emp.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
}

export default AllEmployees;
