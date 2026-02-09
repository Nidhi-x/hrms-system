import React, { useEffect, useState } from "react";
import "./App.css";


function App() {
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const [viewName,setViewName]=useState("");
  const [history,setHistory]=useState([]);
  const [toast, setToast] = useState({ show: false, message: "", type: "" });




  const [empForm, setEmpForm] = useState({
    emp_id: "",
    name: "",
    email: "",
    department: ""
  });

  const [attForm, setAttForm] = useState({
    emp_id: "",
    date: "",
    status: ""
  });

  const API = "http://127.0.0.1:8000/api";

  const showToast = (message, type) => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: "", type: "" });
    }, 3000);
  };

  const loadEmployees = () => {
    fetch(`${API}/employees/`)
      .then(res => res.json())
      .then(data => setEmployees(data));
  };

  const loadAttendance = () => {
    fetch(`${API}/get_attendance/`)
      .then(res => res.json())
      .then(data => setAttendance(data));
  };

  useEffect(() => {
    loadEmployees();
    loadAttendance();
  }, []);

const addEmployee = () => {
  // Frontend email validation
  const emailPattern = /^[\w\.-]+@[\w\.-]+\.\w+$/;
  
  if (!empForm.emp_id || !empForm.name || !empForm.email || !empForm.department) {
    showToast("All fields are required", "error");
    return;
  }
  
  if (!emailPattern.test(empForm.email)) {
    showToast("Invalid email format", "error");
    return;
  }

  fetch("http://127.0.0.1:8000/api/add_employee/",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify(empForm)
  })
  .then(res => {
    if (!res.ok) {
      return res.json().then(err => {
        throw new Error(err.error || "Error adding employee");
      });
    }
    return res.json();
  })
  .then(()=>{
    showToast("Employee added successfully!", "success");
    setEmpForm({emp_id:"",name:"",email:"",department:""});
    loadEmployees();
  })
  .catch((error)=>{
    showToast(error.message || "Error adding employee", "error");
  });
};




  const deleteEmployee = (id) => {
  fetch(`${API}/delete_employee/${id}/`, {
    method: "DELETE"
  })
  .then(res => res.json())
  .then(()=>{
    showToast("Employee deleted successfully!", "success");
    loadEmployees();
  })
  .catch(()=>{
    showToast("Error deleting employee", "error");
  });
};


const markAttendance = () => {

fetch("http://127.0.0.1:8000/api/attendance/",{
  method:"POST",
  headers:{"Content-Type":"application/json"},
  body:JSON.stringify({
    emp_id: attForm.emp_id,
    date: attForm.date,
    status: attForm.status === "Other"
      ? attForm.other_reason
      : attForm.status
  })
})
.then(res=>res.json())
.then(()=>{
  showToast("Attendance marked successfully!", "success");
  setAttForm({emp_id:"",date:"",status:""});
})
.catch(()=>{
  showToast("Error marking attendance", "error");
});

};


const th = {
  border:"1px solid #ccc",
  padding:"12px",
  textAlign:"left"
};

const td = {
  border:"1px solid #ccc",
  padding:"10px"
};



return (
  <div>

    {/* Toast Notification */}
    {toast.show && (
      <div style={{
        position: "fixed",
        top: "60px",
        left: "50%",
        transform: "translateX(-50%)",
        padding: "12px 30px",
        background: toast.type === "success" ? "#d4edda" : "#f8d7da",
        color: toast.type === "success" ? "#155724" : "#721c24",
        border: `1px solid ${toast.type === "success" ? "#c3e6cb" : "#f5c6cb"}`,
        borderRadius: "4px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        zIndex: 9999,
        fontSize: "15px",
        fontWeight: "400",
        animation: "slideDown 0.3s ease-out",
        minWidth: "300px",
        textAlign: "center"
      }}>
        {toast.message}
      </div>
    )}

    {/* HEADER */}
    <div style={{
  background:"#1D546D",
  padding:"30px",
  textAlign:"center",
  color:"#F3F4F4",
  borderBottom:"4px solid #5F9598"
}}>
  <h1 style={{margin:0,fontSize:"36px",letterSpacing:"1px"}}>
    HRMS Lite
  </h1>

  <p style={{
    marginTop:"10px",
    fontSize:"16px",
    color:"#F3F4F4"
  }}>
    Human Resource Management System - Employee & Attendance Tracking
  </p>
</div>


  <div className="container">
      {/* <h2>HRMS System</h2> */}

      <h3 id="register">Register Employee</h3>

      <input placeholder="ID"
      value={empForm.emp_id}
      onChange={e=>setEmpForm({...empForm,emp_id:e.target.value})}/>

      <input placeholder="Name"
      value={empForm.name}
      onChange={e=>setEmpForm({...empForm,name:e.target.value})}/>

      <input placeholder="Email"
      value={empForm.email}
      onChange={e=>setEmpForm({...empForm,email:e.target.value})}/>

      <input placeholder="Department"
      value={empForm.department}
      onChange={e=>setEmpForm({...empForm,department:e.target.value})}/>

      <br/>
      <button onClick={addEmployee}>Add Employee</button>


      <hr/>

      <h3 id="attendance">Attendance</h3>

      <input
      placeholder="Type employee name..."
      value={attForm.search || ""}
      onChange={(e)=>{
        const value = e.target.value;
        setAttForm({...attForm, search:value});
      }}
      />
      {attForm.search && (
        <div style={{
          background:"#fff",
          border:"1px solid #ccc",
          maxHeight:"120px",
          overflowY:"auto",
          width:"260px",
          position:"absolute",
          zIndex:10
        }}>
          {employees
            .filter(emp =>
              emp.name.toLowerCase().includes(attForm.search.toLowerCase())
          )
          .map(emp=>(
            <div key={emp.id}
            style={{padding:"6px", cursor:"pointer"}}
            onClick={()=>{
              setAttForm({
                ...attForm,
                emp_id:emp.id,
                search:`${emp.name} - ${emp.emp_id}`
            });
          }}>
            {emp.name} - {emp.emp_id}
          </div>
        ))}
    </div>  
  )}




      <input type="date"
      value={attForm.date}
      onChange={e=>setAttForm({...attForm,date:e.target.value})}/>

      <select
      style={{width:"260px", padding:"10px", margin:"6px"}}
      value={attForm.status || "Other"}
      onChange={e=>setAttForm({...attForm,status:e.target.value})}
      >
        <option value="Present">Present</option>
        <option value="Absent">Absent</option>
        <option value="Other">Other</option>
      </select>

      {(attForm.status === "Other" || !attForm.status) && (
        <input
        placeholder="Enter reason..."
        style={{width:"260px"}}
        value={attForm.other_reason || ""}
        onChange={e=>setAttForm({...attForm,other_reason:e.target.value})}
        />
      )}

      <button onClick={markAttendance}>Mark Attendance</button>

      <hr/>

      <h3 id="emplist">Employee List</h3>


      <table style={{width:"100%", borderCollapse:"collapse", marginTop:"15px"}}>
      <thead>
      <tr style={{background:"#f2f2f2"}}>
        <th style={th}>EmployeeID</th>
        <th style={th}>Name</th>
        <th style={th}>Dept</th>
        <th style={th}>Email</th>
        <th style={th}>Action</th>
      </tr>
      </thead>

      <tbody>
      {employees.map(emp=>(
      <tr key={emp.id}>
        <td style={td}>{emp.emp_id}</td>
        <td style={td}>{emp.name}</td>
        <td style={td}>{emp.department}</td>
        <td style={td}>{emp.email}</td>

        {/* checkbox column */}
        <td style={td}>
          <button
          onClick={()=>deleteEmployee(emp.id)}
          style={{
            background:"#e74c3c",
            color:"white",
            border:"none",
            padding:"6px 14px",
            borderRadius:"6px",
            cursor:"pointer"
          }}>
          Delete
          </button>
        </td>
      </tr>
      ))}
      </tbody>
      </table>

      



      <hr/>
<h3>View Attendance History</h3>

<input
placeholder="Type employee name..."
value={viewName || ""}
onChange={(e)=>setViewName(e.target.value)}
style={{
width:"80%",
padding:"12px",
marginTop:"10px"
}}
/>

{viewName && (
<div style={{
background:"#fff",
border:"1px solid #ccc",
width:"80%",
position:"absolute",
zIndex:10
}}>
{employees
.filter(emp=>emp.name.toLowerCase().includes(viewName.toLowerCase()))
.map(emp=>(
<div key={emp.id}
style={{padding:"6px",cursor:"pointer"}}
onClick={()=>{
setViewName(emp.name+" - "+emp.emp_id);

fetch(`http://127.0.0.1:8000/api/attendance/${emp.id}`)
.then(res=>res.json())
.then(data=>setHistory(data));
}}>
{emp.name} - {emp.emp_id}
</div>
))}
</div>
)}

{history.length > 0 ? (
<div style={{marginTop:"20px"}}>
<h4>Attendance Records</h4>
<table style={{width:"100%", borderCollapse:"collapse", marginTop:"15px"}}>
<thead>
<tr style={{background:"#f2f2f2"}}>
<th style={th}>Date</th>
<th style={th}>Status</th>
</tr>
</thead>
<tbody>
{history.map((record, index)=>(
<tr key={index}>
<td style={td}>{record.date}</td>
<td style={td}>{record.status}</td>
</tr>
))}
</tbody>
</table>
</div>
) : history.length === 0 && viewName && viewName.includes(" - ") ? (
<div style={{
marginTop:"20px",
padding:"20px",
background:"#fff3cd",
border:"1px solid #ffc107",
borderRadius:"8px",
textAlign:"center"
}}>
<p style={{margin:0, color:"#856404", fontSize:"16px"}}>
⚠️ No attendance records found for this employee
</p>
</div>
) : null}

    
  </div>
  </div>
  );
}

export default App;


