import React, { useState, useEffect } from 'react'
import { Box, TextField, Button, Grid } from '@mui/material'

export default function ProductForm({ initial = {}, onSubmit, submitLabel='Save' }){
const [form, setForm] = useState({
name: '', description: '', price: 0, category: '', stockQuantity: 0
})

useEffect(()=>{
if(initial && Object.keys(initial).length) setForm({
name: initial.name || '',
description: initial.description || '',
price: initial.price ?? 0,
category: initial.category || '',
stockQuantity: initial.stockQuantity ?? 0
})
}, [initial])

const handleChange = (e) => {
const { name, value } = e.target
setForm(prev => ({ ...prev, [name]: name === 'price' || name === 'stockQuantity' ? Number(value) : value }))
}

const handleSubmit = (e) => {
e.preventDefault()
onSubmit(form)
}

return (
<Box component='form' onSubmit={handleSubmit} noValidate>
<Grid container spacing={2}>
<Grid item xs={12} md={6}>
<TextField label='Product Name' name='name' value={form.name} onChange={handleChange} required fullWidth />
</Grid>
<Grid item xs={12} md={6}>
<TextField label='Category' name='category' value={form.category} onChange={handleChange} fullWidth />
</Grid>
<Grid item xs={12}>
<TextField label='Description' name='description' value={form.description} onChange={handleChange} fullWidth multiline rows={3} />
</Grid>
<Grid item xs={12} md={6}>
<TextField label='Price' name='price' type='number' value={form.price} onChange={handleChange} required fullWidth inputProps={{ min: 0, step: '0.01' }} />
</Grid>
<Grid item xs={12} md={6}>
<TextField label='Stock Quantity' name='stockQuantity' type='number' value={form.stockQuantity} onChange={handleChange} fullWidth inputProps={{ min: 0, step: '1' }} />
</Grid>
<Grid item xs={12}>
<Button type='submit' variant='contained'>{submitLabel}</Button>
</Grid>
</Grid>
</Box>
)
}
