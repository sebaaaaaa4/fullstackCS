import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App2.jsx'
import axios from 'axios'

axios.get("http://localhost:3001/persons").then( response => {
        const people = response.data;
        createRoot(document.getElementById('root')).render(<App persons={people}/>)
    }
)

// npx json-server --port 3001 db.json