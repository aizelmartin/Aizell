import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Container from '@mui/material/Container'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import AddProduct from './pages/AddProduct'
import EditProduct from './pages/EditProduct'

export default function App(){
return (
<div>
<Navbar />
<Container sx={{ mt: 4 }}>
<Routes>
<Route path='/' element={<Dashboard />} />
<Route path='/add' element={<AddProduct />} />
<Route path='/edit/:id' element={<EditProduct />} />
<Route path='*' element={<Navigate to='/' replace />} />
</Routes>
</Container>
</div>
)
}
