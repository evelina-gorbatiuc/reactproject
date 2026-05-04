import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import HomePage from './pages/HomePage'

const ProductsPage = lazy(() => import('./pages/ProductsPage'))
const ProductDetailsPage = lazy(() => import('./pages/ProductDetailsPage'))
const ProfilePage = lazy(() => import('./pages/ProfilePage'))
const ManageItemsPage = lazy(() => import('./pages/ManageItemsPage'))
const LoginPage = lazy(() => import('./pages/LoginPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))
const ProductEditPage = lazy(() => import('./pages/ProductEditPage'))

function Loader() {
  return <div style={{ textAlign: 'center', padding: '4rem', color: '#888' }}>Загрузка...</div>
}

export default function App() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="products/:id" element={<ProductDetailsPage />} />
          <Route path="products/create" element={
            <ProtectedRoute><ProductEditPage /></ProtectedRoute>
          } />
          <Route path="products/:id/edit" element={
            <ProtectedRoute><ProductEditPage /></ProtectedRoute>
          } />
          <Route path="login" element={<LoginPage />} />
          <Route path="profile" element={
            <ProtectedRoute><ProfilePage /></ProtectedRoute>
          } />
          <Route path="manage" element={
            <ProtectedRoute><ManageItemsPage /></ProtectedRoute>
          } />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  )
}