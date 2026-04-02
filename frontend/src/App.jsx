import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [students, setStudents] = useState([])
  const [formData, setFormData] = useState({
    name: '',
    studentId: '',
    email: '',
    phone: '',
    class: '',
    gpa: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

  // Fetch all students
  useEffect(() => {
    fetchStudents()
  }, [])

  const fetchStudents = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`${API_URL}/api/students`)
      setStudents(response.data.data || [])
      setError('')
    } catch (err) {
      setError('Failed to fetch students')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      await axios.post(`${API_URL}/api/students`, formData)
      
      // Reset form
      setFormData({
        name: '',
        studentId: '',
        email: '',
        phone: '',
        class: '',
        gpa: '',
      })
      
      // Refresh list
      await fetchStudents()
      setError('')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add student')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        setLoading(true)
        await axios.delete(`${API_URL}/api/students/${id}`)
        await fetchStudents()
        setError('')
      } catch (err) {
        setError('Failed to delete student')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
  }

  return (
    <div className="container">
      <div className="content">
        <h1>📚 Student Management System</h1>
        
        {error && <div className="error-message">{error}</div>}
        
        <div className="form-section">
          <h2>Add New Student</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
              <input
                type="text"
                name="studentId"
                placeholder="Student ID"
                value={formData.studentId}
                onChange={handleInputChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleInputChange}
              />
              <input
                type="text"
                name="class"
                placeholder="Class"
                value={formData.class}
                onChange={handleInputChange}
              />
              <input
                type="number"
                name="gpa"
                placeholder="GPA"
                step="0.01"
                min="0"
                max="4"
                value={formData.gpa}
                onChange={handleInputChange}
              />
            </div>
            <button type="submit" disabled={loading}>
              {loading ? 'Adding...' : 'Add Student'}
            </button>
          </form>
        </div>

        <div className="list-section">
          <h2>Student List</h2>
          {loading && <p className="loading">Loading...</p>}
          {students.length === 0 && !loading ? (
            <p className="no-data">No students found</p>
          ) : (
            <table className="student-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Student ID</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Class</th>
                  <th>GPA</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {students.map(student => (
                  <tr key={student._id}>
                    <td>{student.name}</td>
                    <td>{student.studentId}</td>
                    <td>{student.email}</td>
                    <td>{student.phone || '-'}</td>
                    <td>{student.class || '-'}</td>
                    <td>{student.gpa || '-'}</td>
                    <td>
                      <button 
                        onClick={() => handleDelete(student._id)}
                        className="delete-btn"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
