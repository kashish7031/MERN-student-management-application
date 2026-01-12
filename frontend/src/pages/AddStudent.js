import { useState, useRef, useEffect } from 'react';
import { addStudent } from '../services/studentApi';
import { useNavigate } from 'react-router-dom';

const AddStudent = () => {
  const navigate = useNavigate();

  // refs for auto scroll
  const qualModalRef = useRef(null);
  const appModalRef = useRef(null);

  // basic student details
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    mobileNo: '',
    gender: '',
    country: '',
    state: '',
    city: '',
    pincode: '',
    address: ''
  });

  // qualifications
  const [qualifications, setQualifications] = useState([]);
  const [showQualModal, setShowQualModal] = useState(false);
  const [qualForm, setQualForm] = useState({
    qualification: '',
    boardUniversity: '',
    passingYear: '',
    marks: ''
  });

  // applications
  const [applications, setApplications] = useState([]);
  const [showAppModal, setShowAppModal] = useState(false);
  const [appForm, setAppForm] = useState({
    country: '',
    university: '',
    courseName: '',
    campus: ''
  });

  // auto scroll when modals open
  useEffect(() => {
    if (showQualModal && qualModalRef.current) {
      qualModalRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [showQualModal]);

  useEffect(() => {
    if (showAppModal && appModalRef.current) {
      appModalRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [showAppModal]);

  // handlers
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleQualChange = (e) => {
    setQualForm({ ...qualForm, [e.target.name]: e.target.value });
  };

  const handleAppChange = (e) => {
    setAppForm({ ...appForm, [e.target.name]: e.target.value });
  };

  // qualification actions
  const saveQualification = () => {
    if (!qualForm.qualification || !qualForm.boardUniversity) {
      alert('Please fill qualification and board/university');
      return;
    }

    setQualifications([...qualifications, qualForm]);
    setQualForm({
      qualification: '',
      boardUniversity: '',
      passingYear: '',
      marks: ''
    });
    setShowQualModal(false);
  };

  const deleteQualification = (index) => {
    setQualifications(qualifications.filter((_, i) => i !== index));
  };

  // application actions
  const saveApplication = () => {
    if (!appForm.country || !appForm.university) {
      alert('Please fill country and university');
      return;
    }

    setApplications([...applications, appForm]);
    setAppForm({
      country: '',
      university: '',
      courseName: '',
      campus: ''
    });
    setShowAppModal(false);
  };

  const deleteApplication = (index) => {
    setApplications(applications.filter((_, i) => i !== index));
  };

  // submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.firstName || !formData.email || !formData.mobileNo) {
      alert('Please fill required fields');
      return;
    }

    const payload = {
      ...formData,
      qualifications,
      applications
    };

    try {
      await addStudent(payload);
      alert('Student added successfully');
      navigate('/');
    } catch (error) {
      console.log(error);
      alert('Failed to add student');
    }
  };

  return (
    <div className="container">
      <h2>Add Student</h2>

      <form onSubmit={handleSubmit}>
        <input name="firstName" placeholder="First Name *" value={formData.firstName} onChange={handleChange} required />
        <input name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} />
        <input type="email" name="email" placeholder="Email *" value={formData.email} onChange={handleChange} required />
        <input name="mobileNo" placeholder="Mobile Number *" value={formData.mobileNo} onChange={handleChange} required />

        <select name="gender" value={formData.gender} onChange={handleChange} required>
          <option value="">Select Gender *</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>

        <input name="country" placeholder="Country" value={formData.country} onChange={handleChange} />
        <input name="state" placeholder="State" value={formData.state} onChange={handleChange} />
        <input name="city" placeholder="City" value={formData.city} onChange={handleChange} />
        <input name="pincode" placeholder="Pincode" value={formData.pincode} onChange={handleChange} />
        <textarea name="address" placeholder="Address" value={formData.address} onChange={handleChange} />

        {/* QUALIFICATIONS */}
        <h3>Qualifications</h3>
        <button type="button" onClick={() => setShowQualModal(true)}>Add Qualification</button>

        <table>
          <thead>
            <tr>
              <th>Qualification</th>
              <th>Board</th>
              <th>Year</th>
              <th>Marks</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {qualifications.map((q, i) => (
              <tr key={i}>
                <td>{q.qualification}</td>
                <td>{q.boardUniversity}</td>
                <td>{q.passingYear}</td>
                <td>{q.marks}</td>
                <td>
                  <button type="button" onClick={() => deleteQualification(i)}>Delete</button>
                </td>
              </tr>
            ))}
            {qualifications.length === 0 && (
              <tr><td colSpan="5">No qualifications added</td></tr>
            )}
          </tbody>
        </table>

        {/* APPLICATIONS */}
        <h3>Applications</h3>
        <button type="button" onClick={() => setShowAppModal(true)}>Add Application</button>

        <table>
          <thead>
            <tr>
              <th>Country</th>
              <th>University</th>
              <th>Course</th>
              <th>Campus</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((a, i) => (
              <tr key={i}>
                <td>{a.country}</td>
                <td>{a.university}</td>
                <td>{a.courseName}</td>
                <td>{a.campus}</td>
                <td>
                  <button type="button" onClick={() => deleteApplication(i)}>Delete</button>
                </td>
              </tr>
            ))}
            {applications.length === 0 && (
              <tr><td colSpan="5">No applications added</td></tr>
            )}
          </tbody>
        </table>

        <br />
        <button type="submit">Save Student</button>
      </form>

      {/* QUALIFICATION MODAL */}
      {showQualModal && (
        <div className="modal">
          <div className="modal-content" ref={qualModalRef}>
            <h4>Add Qualification</h4>
            <input name="qualification" placeholder="Qualification" value={qualForm.qualification} onChange={handleQualChange} />
            <input name="boardUniversity" placeholder="Board / University" value={qualForm.boardUniversity} onChange={handleQualChange} />
            <input name="passingYear" placeholder="Passing Year" value={qualForm.passingYear} onChange={handleQualChange} />
            <input name="marks" placeholder="Marks" value={qualForm.marks} onChange={handleQualChange} />
            <button type="button" onClick={saveQualification}>Save</button>
            <button type="button" onClick={() => setShowQualModal(false)}>Cancel</button>
          </div>
        </div>
      )}

      {/* APPLICATION MODAL */}
      {showAppModal && (
        <div className="modal">
          <div className="modal-content" ref={appModalRef}>
            <h4>Add Application</h4>
            <input name="country" placeholder="Country" value={appForm.country} onChange={handleAppChange} />
            <input name="university" placeholder="University" value={appForm.university} onChange={handleAppChange} />
            <input name="courseName" placeholder="Course Name" value={appForm.courseName} onChange={handleAppChange} />
            <input name="campus" placeholder="Campus" value={appForm.campus} onChange={handleAppChange} />
            <button type="button" onClick={saveApplication}>Save</button>
            <button type="button" onClick={() => setShowAppModal(false)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddStudent;
