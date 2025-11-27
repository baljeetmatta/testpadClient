import { useEffect, useState } from "react";
import {
  Typography, TextField, Button, Paper, Grid, FormControl,
  InputLabel, Select, MenuItem, List, ListItem, ListItemText,
  Divider, IconButton
} from "@mui/material";
import { Delete } from "@mui/icons-material";
import axios from "../api/axiosInstance";

export default function Tests() {
  const [courses, setCourses] = useState<any[]>([]);
  const [tests, setTests] = useState<any[]>([]);
  const [questions, setQuestions] = useState<any[]>([]);
  const [selectedTest, setSelectedTest] = useState<any>(null);
  const [sectionTitle, setSectionTitle] = useState("");
  const [selectedQuestionId, setSelectedQuestionId] = useState("");
  const [newTest, setNewTest] = useState({ title: "", course: "" });

  const fetchAll = async () => {
    const [testRes, courseRes, questionRes] = await Promise.all([
      axios.get("/tests"),
      axios.get("/courses"),
      axios.get("/questions"),
    ]);
    setTests(testRes.data);
    setCourses(courseRes.data);
    setQuestions(questionRes.data);
  };

  useEffect(() => { fetchAll(); }, []);

  const createTest = async () => {
    if (!newTest.title || !newTest.course) return;
    const res = await axios.post("/tests", newTest);
    setSelectedTest(res.data);
    fetchAll();
  };

  const deleteTest = async (id: string) => {
    await axios.delete(`/tests/${id}`);
    setSelectedTest(null);
    fetchAll();
  };

  const addSection = async () => {
    if (!sectionTitle) return;
    const res = await axios.post(`/tests/${selectedTest._id}/sections`, { title: sectionTitle, questions: [] });
    setSelectedTest(res.data);
    setSectionTitle("");
  };

  const deleteSection = async (sectionIndex: number) => {
    const res = await axios.delete(`/tests/${selectedTest._id}/sections/${sectionIndex}`);
    setSelectedTest(res.data);
  };

  const addQuestionToSection = async (sectionIndex: number) => {
    if (!selectedQuestionId) return;
    const res = await axios.post(
      `/tests/${selectedTest._id}/sections/${sectionIndex}/questions`,
      { questionId: selectedQuestionId }
    );
    setSelectedTest(res.data);
    setSelectedQuestionId("");
  };

  const removeQuestionFromSection = async (sectionIndex: number, questionId: string) => {
    const res = await axios.delete(`/tests/${selectedTest._id}/sections/${sectionIndex}/questions/${questionId}`);
    setSelectedTest(res.data);
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>Test Builder</Typography>

      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid item xs={4}>
          <TextField label="Test Title" fullWidth
            value={newTest.title} onChange={(e) => setNewTest({ ...newTest, title: e.target.value })} />
        </Grid>
        <Grid item xs={4}>
          <FormControl fullWidth>
            <InputLabel>Course</InputLabel>
            <Select value={newTest.course} label="Course"
              onChange={(e) => setNewTest({ ...newTest, course: e.target.value })}>
              {courses.map((c) => <MenuItem key={c._id} value={c._id}>{c.title}</MenuItem>)}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={4}>
          <Button variant="contained" sx={{ mt: 1 }} onClick={createTest}>Create Test</Button>
        </Grid>
      </Grid>

      <Typography variant="h6">Existing Tests</Typography>
      <List>
        {tests.map((t) => (
          <ListItem key={t._id}
            button
            onClick={() => setSelectedTest(t)}
            selected={selectedTest?._id === t._id}
            secondaryAction={
              <IconButton edge="end" color="error" onClick={() => deleteTest(t._id)}>
                <Delete />
              </IconButton>
            }>
            <ListItemText primary={t.title} secondary={t.course?.title} />
          </ListItem>
        ))}
      </List>

      {selectedTest && (
        <>
          <Divider sx={{ my: 2 }} />
          <Typography variant="h6">Editing Test: {selectedTest.title}</Typography>

          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={8}>
              <TextField label="Section Title" fullWidth
                value={sectionTitle} onChange={(e) => setSectionTitle(e.target.value)} />
            </Grid>
            <Grid item xs={4}>
              <Button variant="outlined" sx={{ mt: 1 }} onClick={addSection}>Add Section</Button>
            </Grid>
          </Grid>

          {selectedTest.sections?.map((section: any, idx: number) => (
            <Paper key={idx} sx={{ p: 2, mt: 3 }}>
              <Typography variant="h6">
                Section {idx + 1}: {section.title}
                <IconButton color="error" size="small" onClick={() => deleteSection(idx)} sx={{ ml: 1 }}>
                  <Delete fontSize="small" />
                </IconButton>
              </Typography>

              <FormControl fullWidth sx={{ mt: 2 }}>
                <InputLabel>Select Question</InputLabel>
                <Select
                  value={selectedQuestionId}
                  label="Select Question"
                  onChange={(e) => setSelectedQuestionId(e.target.value)}
                >
                  {questions.map((q) => (
                    <MenuItem key={q._id} value={q._id}>
                      {q.title} ({q.type})
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <Button variant="contained" sx={{ mt: 2 }} onClick={() => addQuestionToSection(idx)}>
                Add Question
              </Button>

              <Typography sx={{ mt: 2 }}><strong>Questions:</strong></Typography>
              <ul>
                {section.questions.map((q: any) => (
                  <li key={q._id}>
                    {q.title}
                    <IconButton color="error" size="small"
                      onClick={() => removeQuestionFromSection(idx, q._id)}>
                      <Delete fontSize="small" />
                    </IconButton>
                  </li>
                ))}
              </ul>
            </Paper>
          ))}
        </>
      )}
    </Paper>
  );
}
