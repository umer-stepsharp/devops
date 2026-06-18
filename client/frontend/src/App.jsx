import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState('')

  // Fetch data from the server when the frontend loads
  useEffect(() => {
    fetch('http://localhost:4000/api/message')
      .then(response => response.json())
      .then(data => {
        setMessage(data.message);
      })
      .catch(error => {
        console.error('Error fetching message:', error);
      });
  }, [])

  return (
    <>
    <h1>Welcome to Umer's Vite + React App</h1>
    <h2>data: {message}</h2>
    </>
  )
}

export default App
