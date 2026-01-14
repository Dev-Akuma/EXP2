import { Button, TextField, Card, CardContent } from '@mui/material'
import React from 'react'
import './App.css'

function App() {
  return (
    <Card style={{width:300, margin:"20px auto"}}>
      <CardContent>
        <h1> Material UI Component</h1>
        <TextField label="Enter Text" variant="outlined" fullWidth margin="normal" />
        <Button variant="contained" color="primary" fullWidth>
          Submit
        </Button>
      </CardContent>
    </Card>
  );
}

export default App;
