import { BrowserRouter, Routes, Route } from 'react-router'
import {CartProvider} from './context/CartProvider.jsx'
import { AuthProvider } from './context/AuthProvider.jsx'
import { lazy } from 'react'
import Layout from './components/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import VendorPage from './pages/VendorPage.jsx'
import CartPage from './pages/CartPage.jsx'
import OrdersPage from './pages/OrdersPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import LoginPage from './Pages/LoginPage.jsx'
import RegisterPage from './Pages/RegisterPage.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import BecomeVendorPage from './Pages/BecomeVendorPage.jsx'
import RoleRoute from './components/RoleRoute.jsx'

const DashboardPage = lazy(() => import('./Pages/DashboardPage.jsx'))
const AdminPage = lazy(() => import('./Pages/AdminPage.jsx'))
const SeedPage = lazy(() => import('./Pages/SeedPage.jsx'))

// App only wires things together: the router, the provider and the route table.
function App() {
  return (
    <BrowserRouter>
  <AuthProvider>
    <CartProvider>
<Routes>
  <Route element={<Layout />}>
    <Route index element={<HomePage />} />
    <Route path="vendor/:id" element={<VendorPage />} />
    <Route path="login" element={<LoginPage />} />
    <Route path="register" element={<RegisterPage />} />

    <Route element={<ProtectedRoute />}>
      <Route path="cart" element={<CartPage />} />
      <Route path="orders" element={<OrdersPage />} />
      <Route path="become-vendor" element={<BecomeVendorPage />} />
    </Route>

    <Route element={<RoleRoute roles={['vendor']} />}>
      <Route path="dashboard" element={<DashboardPage />} />
    </Route>

    <Route element={<RoleRoute roles={['admin']} />}>
      <Route path="admin" element={<AdminPage />} />
      <Route path="seed" element={<SeedPage />} />
    </Route>

    <Route path="*" element={<NotFoundPage />} />
  </Route>
</Routes>
    </CartProvider>
  </AuthProvider>
</BrowserRouter>
  )
}

export default App

