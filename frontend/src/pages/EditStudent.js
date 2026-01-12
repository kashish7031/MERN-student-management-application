import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getStudentById, updateStudent } from '../services/studentApi';

const EditStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // main form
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

  // load student
  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const res = await getStudentById(id);
        const data = res.data;

        setFormData({
          firstName: data.firstName || '',
          lastName: data.lastName || '',
          email: data.email || '',
          mobileNo: data.mobileNo || '',
          gender: data.gender || '',
          country: data.country || '',
          state: data.state || '',
          city: data.city || '',
          pincode: data.pincode || '',
          address: data.address || ''
        });

        setQualifications(data.qualifications || []);
        setApplications(data.applications || []);
      } catch (error) {
        console.log(error);
        alert('Failed to load student');
      }
    };

    fetchStudent();
  }, [id]);

  // handlers
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleQualChange = (e) => {
    const { name, value } = e.target;
    setQualForm({ ...qualForm, [name]: value });
  };

  const handleAppChange = (e) => {
    const { name, value } = e.target;
    setAppForm({ ...appForm, [name]: value });
  };

  // qualification actions
  const saveQualification = () => {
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
    const updated = qualifications.filter((q, i) => i !== index);
    setQualifications(updated);
  };

  // application actions
  const saveApplication = () => {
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
    const updated = applications.filter((a, i) => i !== index);
    setApplications(updated);
  };

  // submit update
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      qualifications,
      applications
    };

    try {
      await updateStudent(id, payload);
      alert('Student updated successfully');
      navigate('/');
    } catch (error) {
      console.log(error);
      alert('Failed to update student');
    }
  };

  return (
    <div>
      <h2>Edit Student</h2>

      <form onSubmit={handleSubmit}>
        <input name="firstName" value={formData.firstName} onChange={handleChange} placeholder="First Name" />
        <input name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Last Name" />
        <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" />
        <input name="mobileNo" value={formData.mobileNo} onChange={handleChange} placeholder="Mobile No" />

        <select name="gender" value={formData.gender} onChange={handleChange}>
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>

        <input name="country" value={formData.country} onChange={handleChange} placeholder="Country" />
        <input name="state" value={formData.state} onChange={handleChange} placeholder="State" />
        <input name="city" value={formData.city} onChange={handleChange} placeholder="City" />
        <input name="pincode" value={formData.pincode} onChange={handleChange} placeholder="Pincode" />
        <textarea name="address" value={formData.address} onChange={handleChange} placeholder="Address" />

        {/* QUALIFICATIONS */}
        <h3>Qualifications</h3>
        <button type="button" onClick={() => setShowQualModal(true)}>Add Qualification</button>

        <ul>
          {qualifications.map((q, i) => (
            <li key={i}>
              {q.qualification} - {q.boardUniversity}
              <button type="button" onClick={() => deleteQualification(i)}>Delete</button>
            </li>
          ))}
        </ul>

        {/* APPLICATIONS */}
        <h3>Applications</h3>
        <button type="button" onClick={() => setShowAppModal(true)}>Add Application</button>

        <ul>
          {applications.map((a, i) => (
            <li key={i}>
              {a.university} - {a.courseName}
              <button type="button" onClick={() => deleteApplication(i)}>Delete</button>
            </li>
          ))}
        </ul>

        <button type="submit">Update Student</button>
      </form>

      {/* Qualification Modal */}
      {showQualModal && (
        <div style={{ border: '1px solid black', padding: '10px' }}>
          <input name="qualification" placeholder="Qualification" value={qualForm.qualification} onChange={handleQualChange} />
          <input name="boardUniversity" placeholder="Board" value={qualForm.boardUniversity} onChange={handleQualChange} />
          <input name="passingYear" placeholder="Year" value={qualForm.passingYear} onChange={handleQualChange} />
          <input name="marks" placeholder="Marks" value={qualForm.marks} onChange={handleQualChange} />
          <button type="button" onClick={saveQualification}>Save</button>
          <button type="button" onClick={() => setShowQualModal(false)}>Cancel</button>
        </div>
      )}

      {/* Application Modal */}
      {showAppModal && (
        <div style={{ border: '1px solid black', padding: '10px' }}>
          <input name="country" placeholder="Country" value={appForm.country} onChange={handleAppChange} />
          <input name="university" placeholder="University" value={appForm.university} onChange={handleAppChange} />
          <input name="courseName" placeholder="Course" value={appForm.courseName} onChange={handleAppChange} />
          <input name="campus" placeholder="Campus" value={appForm.campus} onChange={handleAppChange} />
          <button type="button" onClick={saveApplication}>Save</button>
          <button type="button" onClick={() => setShowAppModal(false)}>Cancel</button>
        </div>
      )}
    </div>
  );
};

export default EditStudent;
