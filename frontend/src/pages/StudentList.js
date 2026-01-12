import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getStudents, deleteStudent } from '../services/studentApi';

const StudentList = () => {
  const [students, setStudents] = useState([]);

  const [filters, setFilters] = useState({
    firstName: '',
    lastName: '',
    gender: '',
    email: '',
    mobileNo: '',
    country: '',
    state: '',
    city: '',
    pincode: '',
    address: ''
  });

  // remove empty filter values
  const getCleanFilters = () => {
    const cleanFilters = {};

    Object.keys(filters).forEach((key) => {
      if (filters[key] && filters[key].trim() !== '') {
        cleanFilters[key] = filters[key];
      }
    });

    return cleanFilters;
  };

  // fetch students
  const fetchStudents = async (customFilters = {}) => {
    try {
      const response = await getStudents(customFilters);
      setStudents(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  // load all students on page load
  useEffect(() => {
    fetchStudents();
  }, []);

  // handle filter change
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  // apply filters
  const applyFilters = () => {
    const cleanFilters = getCleanFilters();
    fetchStudents(cleanFilters);
  };

  // delete student
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this student?');
    if (!confirmDelete) return;

    try {
      await deleteStudent(id);
      fetchStudents();
    } catch (error) {
      console.log(error);
      alert('Failed to delete student');
    }
  };

  return (
    <div>
      <h2>Student List</h2>

      <Link to="/add">Add Student</Link>

      {/* FILTERS */}
      <h4>Filters</h4>

      <input name="firstName" placeholder="First Name" onChange={handleFilterChange} />
      <input name="lastName" placeholder="Last Name" onChange={handleFilterChange} />
      <input name="email" placeholder="Email" onChange={handleFilterChange} />
      <input name="mobileNo" placeholder="Mobile No" onChange={handleFilterChange} />
      <input name="country" placeholder="Country" onChange={handleFilterChange} />
      <input name="state" placeholder="State" onChange={handleFilterChange} />
      <input name="city" placeholder="City" onChange={handleFilterChange} />
      <input name="pincode" placeholder="Pincode" onChange={handleFilterChange} />
      <input name="address" placeholder="Address" onChange={handleFilterChange} />

      <select name="gender" onChange={handleFilterChange}>
        <option value="">Select Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>

      <br />
      <button onClick={applyFilters}>Apply Filters</button>

      <br /><br />

      {/* STUDENT TABLE */}
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>Gender</th>
            <th>Country</th>
            <th>State</th>
            <th>City</th>
            <th>Pincode</th>
            <th>Address</th>
            <th>Qualifications</th>
            <th>Applications</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student._id}>
              <td>{student.firstName}</td>
              <td>{student.lastName}</td>
              <td>{student.email}</td>
              <td>{student.mobileNo}</td>
              <td>{student.gender}</td>
              <td>{student.country}</td>
              <td>{student.state}</td>
              <td>{student.city}</td>
              <td>{student.pincode}</td>
              <td>{student.address}</td>

              {/* QUALIFICATIONS */}
              <td>
                {student.qualifications && student.qualifications.length > 0 ? (
                  <ul>
                    {student.qualifications.map((q, i) => (
                      <li key={i}>
                        {q.qualification} ({q.boardUniversity})
                      </li>
                    ))}
                  </ul>
                ) : (
                  'N/A'
                )}
              </td>

              {/* APPLICATIONS */}
              <td>
                {student.applications && student.applications.length > 0 ? (
                  <ul>
                    {student.applications.map((a, i) => (
                      <li key={i}>
                        {a.courseName} - {a.university}
                      </li>
                    ))}
                  </ul>
                ) : (
                  'N/A'
                )}
              </td>

              <td>
                <Link to={`/edit/${student._id}`}>Edit</Link>
              </td>

              <td>
                <button onClick={() => handleDelete(student._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {students.length === 0 && (
            <tr>
              <td colSpan="14">No students found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default StudentList;
