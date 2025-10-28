import React, { useEffect, useState } from 'react';
import { Box, Typography, Paper, CircularProgress, Alert, Snackbar } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';
import ProductTable from '../components/ProductTable';
import ConfirmDialog from '../components/ConfirmDialog';

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const navigate = useNavigate();

  // ✅ Fetch Products
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await api.get('/products');
      setProducts(res.data);
    } catch (err) {
      setError(err.message || 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ✅ Edit product handler
  const handleEdit = (product) => {
    navigate(`/edit/${product._id}`);
  };

  // ✅ Delete confirmation trigger
  const handleDelete = (product) => {
    setDeleteTarget(product);
  };

  // ✅ Confirm deletion and update UI
  const confirmDelete = async () => {
    try {
      await api.delete(`/products/${deleteTarget._id}`);
      setProducts((prev) => prev.filter((p) => p._id !== deleteTarget._id));
      setSnackbar({ open: true, message: 'Deleted successfully', severity: 'success' });
    } catch (err) {
      setSnackbar({ open: true, message: 'Delete failed', severity: 'error' });
    } finally {
      setDeleteTarget(null);
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Products
      </Typography>

      {loading ? (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <CircularProgress />
        </Paper>
      ) : error ? (
        <Alert severity="error">{error}</Alert>
      ) : (
        <ProductTable products={products} onEdit={handleEdit} onDelete={handleDelete} />
      )}

      {/* ✅ Confirm delete dialog */}
      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete product"
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      >
        Are you sure you want to delete "{deleteTarget?.name}"?
      </ConfirmDialog>

      {/* ✅ Snackbar for alerts */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
      >
        <Alert severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};
export default Dashboard;
