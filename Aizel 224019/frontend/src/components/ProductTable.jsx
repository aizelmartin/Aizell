import React from 'react'
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton, Tooltip } from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'

export default function ProductTable({ products = [], onEdit, onDelete }){
return (
<TableContainer component={Paper}>
<Table>
<TableHead>
<TableRow>
<TableCell>Name</TableCell>
<TableCell>Description</TableCell>
<TableCell>Category</TableCell>
<TableCell>Price</TableCell>
<TableCell>Stock</TableCell>
<TableCell align='right'>Actions</TableCell>
</TableRow>
</TableHead>
<TableBody>
{products.map(p => (
<TableRow key={p._id} hover>
<TableCell>{p.name}</TableCell>
<TableCell sx={{ maxWidth: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.description}</TableCell>
<TableCell>{p.category}</TableCell>
<TableCell>{p.price}</TableCell>
<TableCell>{p.stockQuantity}</TableCell>
<TableCell align='right'>
<Tooltip title='Edit'>
<IconButton onClick={()=>onEdit(p)}><EditIcon /></IconButton>
</Tooltip>
<Tooltip title='Delete'>
<IconButton onClick={()=>onDelete(p)}><DeleteIcon /></IconButton>
</Tooltip>
</TableCell>
</TableRow>
))}
</TableBody>
</Table>
</TableContainer>
)
}


