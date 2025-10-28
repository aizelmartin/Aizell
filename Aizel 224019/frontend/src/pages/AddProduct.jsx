import React from 'react'
import { Typography, Box } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import ProductForm from '../components/ProductForm'
import api from '../api/api'

export default function AddProduct(){
const navigate = useNavigate()

const handleSubmit = async (data) => {
try{
await api.post('/products', data)
navigate('/')
}catch(err){
console.error(err)
alert('Failed to add product')
}
}

return (
<Box>
<Typography variant='h4' gutterBottom>Add Product</Typography>
<ProductForm onSubmit={handleSubmit} submitLabel='Add Product' />
</Box>
)
}
