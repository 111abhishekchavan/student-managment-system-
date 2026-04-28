import React, { useState, useEffect } from 'react';
import { Search, Plus, Edit2, Trash2, UserCircle } from 'lucide-react';
import api from '../api/axios';
import StudentFormModal from '../components/StudentFormModal';

const StudentsList = () => {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const { data } = await api.get(`/students${search ? `?search=${search}` : ''}`);
      setStudents(data);
    } catch (error) {
      console.error('Failed to fetch students:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchStudents();
    }, 500); // debounce search
    return () => clearTimeout(timer);
  }, [search]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await api.delete(`/students/${id}`);
        fetchStudents();
      } catch (error) {
        console.error('Failed to delete student:', error);
      }
    }
  };

  const openAddModal = () => {
    setEditingStudent(null);
    setIsModalOpen(true);
  };

  const openEditModal = (student) => {
    setEditingStudent(student);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-8 pb-10 h-full flex flex-col">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 shrink-0">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Students Directory</h1>
          <p className="text-gray-400 mt-1">Manage and view all enrolled students.</p>
        </div>
        
        <button onClick={openAddModal} className="btn-primary shrink-0">
          <Plus size={20} />
          Add New Student
        </button>
      </header>

      <div className="glass-panel p-2 flex items-center gap-3 shrink-0">
        <div className="pl-4 text-gray-500">
          <Search size={20} />
        </div>
        <input
          type="text"
          placeholder="Search students by name, email, or course..."
          className="bg-transparent border-none outline-none text-white w-full py-2 placeholder-gray-500"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="glass-panel overflow-hidden flex-1 flex flex-col">
        <div className="overflow-y-auto flex-1 p-0">
          <table className="w-full text-left border-collapse">
            <thead className="bg-dark-900/50 backdrop-blur-md sticky top-0 z-10 text-xs uppercase text-gray-400 font-medium">
              <tr>
                <th className="px-6 py-4 rounded-tl-2xl">Student</th>
                <th className="px-6 py-4">Course</th>
                <th className="px-6 py-4">Year</th>
                <th className="px-6 py-4">Enrolled</th>
                <th className="px-6 py-4 text-right rounded-tr-2xl">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-700/50">
              {loading ? (
                <tr>
                  <td colSpan="5" className="px-6 py-10 text-center text-gray-500">
                    <div className="flex justify-center mb-2">
                      <div className="w-6 h-6 border-2 border-brand-500 border-t-transparent rounded-full animate-spin"></div>
                    </div>
                    Loading directory...
                  </td>
                </tr>
              ) : students.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-10 text-center text-gray-500">
                    No students found. Try adjusting your search or add a new student.
                  </td>
                </tr>
              ) : (
                students.map((student) => (
                  <tr key={student.id} className="hover:bg-dark-700/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-600 flex items-center justify-center text-gray-300">
                          <UserCircle size={24} />
                        </div>
                        <div>
                          <p className="text-white font-medium">{student.name}</p>
                          <p className="text-gray-400 text-sm">{student.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-brand-500/10 text-brand-400 border border-brand-500/20">
                        {student.course}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-300">Year {student.year}</td>
                    <td className="px-6 py-4 text-gray-400 text-sm">
                      {new Date(student.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => openEditModal(student)}
                          className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-dark-700 transition-colors"
                          title="Edit"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button 
                          onClick={() => handleDelete(student.id)}
                          className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-400/10 transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <StudentFormModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        student={editingStudent}
        onSave={fetchStudents}
      />
    </div>
  );
};

export default StudentsList;
