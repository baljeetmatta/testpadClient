import { useEffect, useState } from "react";
import {
  Typography, TextField, Button, Paper, Grid, Select, MenuItem,
  FormControl, InputLabel, Table, TableHead, TableRow, TableCell,
  TableBody, IconButton
} from "@mui/material";
import { Edit, Delete, Save, Cancel } from "@mui/icons-material";
import axios from "../api/axiosInstance";

export default function Questions() {
  const [courses, setCourses] = useState<any[]>([]);
  const [questions, setQuestions] = useState<any[]>([]);
  const [form, setForm] = useState({
    title: "", description: "", marks: "", clo: "",
    difficulty: "Beginner", type: "MCQ", course: ""
  });
  const [editingId, setEditingId] = useState<string | null>(null);

  const fetchData = async () => {
    const [qRes, cRes] = await Promise.all([
      axios.get("/questions"), axios.get("/courses")
    ]);
    setQuestions(qRes.data);
    setCourses(cRes.data);
  };

  const createQuestion = async () => {
    if (!form.title || !form.course) return;
    await axios.post("/questions", form);
    setForm({ title: "", description: "", marks: "", clo: "", difficulty: "Beginner", type: "MCQ", course: "" });
    fetchData();
  };

  const updateQuestion = async () => {
    if (!editingId) return;
    await axios.put(`/questions/${editingId}`, form);
    setEditingId(null);
    setForm({ title: "", description: "", marks: "", clo: "", difficulty: "Beginner", type: "MCQ", course: "" });
    fetchData();
  };

  const deleteQuestion = async (id: string) => {
    await axios.delete(`/questions/${id}`);
    fetchData();
  };

  const startEdit = (q: any) => {
    setEditingId(q._id);
    setForm({
      title: q.title,
      description: q.description,
      marks: q.marks,
      clo: q.clo,
      difficulty: q.difficulty,
      type: q.type,
      course: q.course?._id || "",
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm({ title: "", description: "", marks: "", clo: "", difficulty: "Beginner", type: "MCQ", course: "" });
  };

  useEffect(() => { fetchData(); }, []);

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>Question Bank</Typography>

      <Grid container spacing={2}>
        <Grid item xs={6}>
          <TextField label="Title" fullWidth value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })} />
        </Grid>
        <Grid item xs={6}>
          <FormControl fullWidth>
            <InputLabel>Type</InputLabel>
            <Select value={form.type} label="Type"
              onChange={(e) => setForm({ ...form, type: e.target.value })}>
              <MenuItem value="MCQ">MCQ</MenuItem>
              <MenuItem value="Subjective">Subjective</MenuItem>
              <MenuItem value="Coding">Coding</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={6}>
          <FormControl fullWidth>
            <InputLabel>Difficulty</InputLabel>
            <Select value={form.difficulty} label="Difficulty"
              onChange={(e) => setForm({ ...form, difficulty: e.target.value })}>
              <MenuItem value="Beginner">Beginner</MenuItem>
              <MenuItem value="Intermediate">Intermediate</MenuItem>
              <MenuItem value="Expert">Expert</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={6}>
          <FormControl fullWidth>
            <InputLabel>Course</InputLabel>
            <Select value={form.course} label="Course"
              onChange={(e) => setForm({ ...form, course: e.target.value })}>
              {courses.map((c) => <MenuItem key={c._id} value={c._id}>{c.title}</MenuItem>)}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={4}>
          <TextField label="Marks" fullWidth value={form.marks}
            onChange={(e) => setForm({ ...form, marks: e.target.value })} />
        </Grid>
        <Grid item xs={4}>
          <TextField label="CLO" fullWidth value={form.clo}
            onChange={(e) => setForm({ ...form, clo: e.target.value })} />
        </Grid>
        <Grid item xs={12}>
          <TextField label="Description" multiline fullWidth rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </Grid>
        <Grid item xs={12}>
          <Button variant="contained" onClick={editingId ? updateQuestion : createQuestion}>
            {editingId ? "Update" : "Add"} Question
          </Button>
          {editingId && (
            <Button variant="outlined" color="secondary" sx={{ ml: 2 }} onClick={cancelEdit}>
              Cancel
            </Button>
          )}
        </Grid>
      </Grid>

      <Table sx={{ mt: 4 }}>
        <TableHead>
          <TableRow>
            <TableCell>Title</TableCell>
            <TableCell>Type</TableCell>
            <TableCell>Difficulty</TableCell>
            <TableCell>Marks</TableCell>
            <TableCell>Course</TableCell>
            <TableCell align="right">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {questions.map((q) => (
            <TableRow key={q._id}>
              <TableCell>{q.title}</TableCell>
              <TableCell>{q.type}</TableCell>
              <TableCell>{q.difficulty}</TableCell>
              <TableCell>{q.marks}</TableCell>
              <TableCell>{q.course?.title}</TableCell>
              <TableCell align="right">
                <IconButton color="primary" onClick={() => startEdit(q)}><Edit /></IconButton>
                <IconButton color="error" onClick={() => deleteQuestion(q._id)}><Delete /></IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}
