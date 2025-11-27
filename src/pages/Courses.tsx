import { useEffect, useState } from 'react';
import { Typography, TextField, Button, Paper, Table, TableHead, TableRow, TableCell, TableBody } from '@mui/material';
import axios from '../api/axiosInstance';

export default function Courses() {
  const [courses, setCourses] = useState<any[]>([]);
  const [title, setTitle] = useState('');

  const fetchCourses = async () => {
    const res = await axios.get('/courses');
    setCourses(res.data);
  };

  const addCourse = async () => {
    if (!title) return;
    await axios.post('/courses', { title });
    setTitle('');
    fetchCourses();
  };

  useEffect(() => { fetchCourses(); }, []);

  return (
    <Paper sx={{ p: 2 }}>
      <Typography variant="h5" gutterBottom>Courses</Typography>
      <TextField label="Course Title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <Button variant="contained" sx={{ ml: 2 }} onClick={addCourse}>Add</Button>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Title</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {courses.map((course) => (
            <TableRow key={course._id}>
              <TableCell>{course.title}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}
