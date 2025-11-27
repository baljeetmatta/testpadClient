import { useEffect, useState } from 'react';
import { Typography, TextField, Button, Table, TableHead, TableRow, TableCell, TableBody, Paper } from '@mui/material';
import axios from '../api/axiosInstance';

export default function Batches() {
  const [batches, setBatches] = useState<any[]>([]);
  const [name, setName] = useState('');

  const fetchBatches = async () => {
    const res = await axios.get('/batches');
    setBatches(res.data);
  };

  const createBatch = async () => {
    if (!name) return;
    await axios.post('/batches', { name });
    setName('');
    fetchBatches();
  };

  useEffect(() => { fetchBatches(); }, []);

  return (
    <Paper sx={{ p: 2 }}>
      <Typography variant="h5" gutterBottom>Batches</Typography>
      <TextField label="Batch Name" value={name} onChange={(e) => setName(e.target.value)} />
      <Button onClick={createBatch} variant="contained" sx={{ ml: 2 }}>Add</Button>

      <Table sx={{ mt: 3 }}>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Created</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {batches.map((b) => (
            <TableRow key={b._id}>
              <TableCell>{b.name}</TableCell>
              <TableCell>{new Date(b.createdAt).toLocaleString()}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}
