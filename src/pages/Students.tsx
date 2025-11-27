import { useEffect, useState } from 'react';
import { Typography, TextField, Button, Paper, MenuItem, Select, InputLabel, FormControl, Table, TableHead, TableRow, TableCell, TableBody } from '@mui/material';
import axios from '../api/axiosInstance';

export default function Students() {
  const [students, setStudents] = useState<any[]>([]);
  const [batches, setBatches] = useState<any[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [batchId, setBatchId] = useState('');

  const fetchData = async () => {
    const [studRes, batchRes] = await Promise.all([
      axios.get('/students'),
      axios.get('/batches')
    ]);
    setStudents(studRes.data);
    setBatches(batchRes.data);
  };

  const addStudent = async () => {
    if (!name || !email || !batchId) return;
    const res = await axios.post('/students', { name, email, batch: batchId });
    setName(''); setEmail('');
    fetchData();
  };

  useEffect(() => { fetchData(); }, []);

  return (
    <Paper sx={{ p: 2 }}>
      <Typography variant="h5" gutterBottom>Students</Typography>
      <TextField label="Name" value={name} onChange={(e) => setName(e.target.value)} sx={{ mr: 2 }} />
      <TextField label="Email" value={email} onChange={(e) => setEmail(e.target.value)} sx={{ mr: 2 }} />
      <FormControl sx={{ minWidth: 200 }}>
        <InputLabel>Batch</InputLabel>
        <Select value={batchId} label="Batch" onChange={(e) => setBatchId(e.target.value)}>
          {batches.map((b) => <MenuItem key={b._id} value={b._id}>{b.name}</MenuItem>)}
        </Select>
      </FormControl>
      <Button variant="contained" sx={{ ml: 2 }} onClick={addStudent}>Add</Button>

      <Table sx={{ mt: 3 }}>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Batch</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {students.map((s) => (
            <TableRow key={s._id}>
              <TableCell>{s.name}</TableCell>
              <TableCell>{s.email}</TableCell>
              <TableCell>{s.batch?.name || '—'}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}
