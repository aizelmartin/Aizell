import React, { useEffect, useState } from 'react'
import { Typography, Box, CircularProgress, Alert } from '@mui/material'
import { useParams, useNavigate } from 'react-router-dom'
import ProductForm from '../components/ProductForm'
import api from '../api/api'

export default function EditProduct(){
const { id } = useParams()
const navigate = useNavigate()
const [product, setProduct] = useState(null)
const [loading, setLoading] = useState(true)
const [error, setError] = useState('')

useEffect(()=>{
const fetchProduct = async () => {
try{
const res = await api.get(`/products/${id}`)
setProduct(res.data)
}catch(err){ setError('Failed to load product') }
finally{ setLoading(false) }
}
fetchProduct()
}, [id])

const handleSubmit = async (data) => {
try{
await api.put(`/products/${id}`, data)
navigate('/')
}catch(err){
console.error(err)
alert('Failed to update product')
}
}

if(loading) return <CircularProgress />
if(error) return <Alert severity='error'>{error}</Alert>

return (
<Box>
<Typography variant='h4' gutterBottom>Edit Product</Typography>
<ProductForm initial={product} onSubmit={handleSubmit} submitLabel='Update Product' />
</Box>
)
}
