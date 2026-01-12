import axios from 'axios';

const API_URL = 'http://localhost:5000/api/students';

// add student
export const addStudent = (data) => {
  return axios.post(`${API_URL}/add`, data);
};

// get all students (with filters)
export const getStudents = (filters) => {
  return axios.get(API_URL, { params: filters });
};

// get student by id
export const getStudentById = (id) => {
  return axios.get(`${API_URL}/${id}`);
};

// update student
export const updateStudent = (id, data) => {
  return axios.put(`${API_URL}/${id}`, data);
};

// delete student
export const deleteStudent = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};
