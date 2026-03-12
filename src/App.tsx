import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { CatalogPage } from './pages/CatalogPage'
import { CheckoutPage } from './pages/CheckoutPage'
import { ReceiptPage } from './pages/ReceiptPage'
import { SalesHistoryPage } from './pages/SalesHistoryPage'
import { InventoryPage } from './pages/InventoryPage'
import { AddArtworkPage } from './pages/AddArtworkPage'
import { EditArtworkPage } from './pages/EditArtworkPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<CatalogPage />} />
          <Route path="checkout" element={<CheckoutPage />} />
          <Route path="receipt/:id" element={<ReceiptPage />} />
          <Route path="sales" element={<SalesHistoryPage />} />
          <Route path="inventory" element={<InventoryPage />} />
          <Route path="inventory/new" element={<AddArtworkPage />} />
          <Route path="inventory/:id/edit" element={<EditArtworkPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
