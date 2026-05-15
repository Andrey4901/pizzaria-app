import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom'; 
import { Container, Row, Col } from 'react-bootstrap';

import ProductCard from './components/ProductCard';
import ProductDetailPage from './components/ProductDetailPage';
import AdminMenu from './components/AdminMenu';
import Login from './components/Login'; 
import { products as initialProducts } from './components/dummyData';

const App = () => {
  const [productList, setProductList] = useState(initialProducts);
  const [cart, setCart] = useState([]); 
  const [currentUser, setCurrentUser] = useState(null); 

  return (
    <Routes>
      {/* ROTA DA TELA DE LOGIN */}
      <Route path="/login" element={<Login onLogin={setCurrentUser} />} />

      {/* ROTA PROTEGIDA: Tela Inicial */}
      <Route path="/" element={
        currentUser ? (
          <div style={{ backgroundColor: 'var(--color-body-bg)', minHeight: '100vh' }}>
            <AdminMenu 
              products={productList} setProducts={setProductList} 
              cart={cart} setCart={setCart} 
              currentUser={currentUser} setCurrentUser={setCurrentUser} 
            />
            
            <Container className="py-4">
              <Row>
                {productList.map((product) => (
                  <Col key={product.id} sm={12} md={6} lg={4} className="mb-4">
                    <ProductCard product={product} />
                  </Col>
                ))}
              </Row>
            </Container>
          </div>
        ) : <Navigate to="/login" /> 
      } />

      {/* ROTA PROTEGIDA: Detalhes do Produto */}
      <Route path="/product/:id" element={
        currentUser ? (
          <ProductDetailPage products={productList} cart={cart} setCart={setCart} />
        ) : <Navigate to="/login" />
      } />
    </Routes>
  );
};

export default App;