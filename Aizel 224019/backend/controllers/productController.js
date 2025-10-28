// @desc Update product
export const updateProduct = async (req, res) => {
  const { name, price, description } = req.body
  const product = await Product.findById(req.params.id)
  if (!product) return res.status(404).json({ message: 'Product not found' })
  product.name = name || product.name
  product.price = price || product.price
  product.description = description || product.description
  const updated = await product.save()
  res.json(updated)
}

// @desc Delete product
export const deleteProduct = async (req, res) => {
  const product = await Product.findById(req.params.id)
  if (!product) return res.status(404).json({ message: 'Product not found' })
  await product.deleteOne()
  res.json({ message: 'Product removed' })
}

