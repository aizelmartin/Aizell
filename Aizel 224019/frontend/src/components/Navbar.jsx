import React from 'react'
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material'
import { Link as RouterLink, useLocation } from 'react-router-dom'

export default function Navbar(){
const loc = useLocation()
return (
<AppBar position='static'>
<Toolbar>
<Typography variant='h6' component={RouterLink} to='/' sx={{ textDecoration:'none', color:'inherit', mr: 2 }}>
E commerce Admin
</Typography>
<Box sx={{ flexGrow: 1 }} />
<Button color='inherit' component={RouterLink} to='/' variant={loc.pathname === '/' ? 'outlined' : 'text'}>Dashboard</Button>
<Button color='inherit' component={RouterLink} to='/add' sx={{ ml:1 }} variant={loc.pathname === '/add' ? 'outlined' : 'text'}>Add Product</Button>
</Toolbar>
</AppBar>
)
}
