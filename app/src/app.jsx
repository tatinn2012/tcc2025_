import React, { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Login from './login/login.jsx';
import chocolate from './assets/chocolate.webp';
import cafe from './assets/cafe.webp';
import arroz from './assets/arroz.webp';
import feijaum from './assets/feijaum.webp';
import guarana from './assets/guarana.png';
import rufs from './assets/rufs.webp'

function App() {
  const [user, setUser] = useState(null);

  const products = [
    { id: 'p1', name: 'café', price: 19.99, img: cafe},
    { id: 'p2', name: 'arroz', price: 14.5, img: arroz },
    { id: 'p3', name: 'feijão', price: 4.99, img: feijaum },
    { id: 'p4', name: 'guaraná', price: 9.5, img: guarana},
    { id: 'p5', name: 'chocolate', price: 29.99, img: chocolate },
    { id: 'p6', name: 'salgadinho ruffles', price: 24.99, img: rufs }
  ];

  const [cart, setCart] = useState({}); // { productId: { ...product, qty } }

  function addToCart(product) {
    setCart(prev => {
      const prevItem = prev[product.id];
      const qty = prevItem ? prevItem.qty + 1 : 1;
      return { ...prev, [product.id]: { ...product, qty } };
    });
  }

  function removeOne(productId) {
    setCart(prev => {
      const item = prev[productId];
      if (!item) return prev;
      if (item.qty <= 1) {
        const { [productId]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [productId]: { ...item, qty: item.qty - 1 } };
    });
  }

  function clearCart() {
    setCart({});
  }

  const totalItems = Object.values(cart).reduce((s, it) => s + it.qty, 0);
  const totalPrice = Object.values(cart).reduce((s, it) => s + it.qty * it.price, 0).toFixed(2);

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">projeto e-commerce</a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
            aria-controls="mainNavbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="mainNavbar">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item active">
                <a className="nav-link" href="#">Home <span className="visually-hidden">(página atual)</span></a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">Link</a>
              </li>
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Dropdown
                </a>
                <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                  <li><a className="dropdown-item" href="#">Ação</a></li>
                  <li><a className="dropdown-item" href="#">Outra ação</a></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li><a className="dropdown-item" href="#">Algo mais aqui</a></li>
                </ul>
              </li>
              <li className="nav-item">
                <a className="nav-link disabled" href="#" tabIndex="-1" aria-disabled="true">Desativado</a>
              </li>
            </ul>

            <form className="d-flex" onSubmit={(e) => e.preventDefault()}>
              <input className="form-control me-2" type="search" placeholder="Pesquisar" aria-label="Pesquisar" />
              <button className="btn btn-outline-success" type="submit">Pesquisar</button>
            </form>

            <div className="d-flex align-items-center ms-3">
              <small className="me-3 text-muted">Olá, {user.email}</small>
              <button className="btn btn-link me-2" onClick={() => setUser(null)}>Sair</button>

              <button
                className="btn btn-outline-primary position-relative"
                type="button"
                data-bs-toggle="offcanvas"
                data-bs-target="#offcanvasCart"
                aria-controls="offcanvasCart"
              >
                Cart
                {totalItems > 0 && (
                  <span className="badge bg-danger position-absolute top-0 start-100 translate-middle">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Carousel */}
      <div id="heroCarousel" className="carousel slide container mt-4" data-bs-ride="carousel">
        <div className="carousel-inner rounded shadow-sm">
          <div className="carousel-item active">
            <img src className="d-block w-100" alt="Promo 1" style={{height:220, objectFit:'contain', background:'#fff'}} />
            <div className="carousel-caption d-none d-md-block text-dark">
              <h5>Promoção do dia</h5>
              <p>Desconto em itens selecionados.</p>
            </div>
          </div>

          <div className="carousel-item">
            <img src className="d-block w-100" alt="Promo 2" style={{height:220, objectFit:'contain', background:'#fff'}} />
            <div className="carousel-caption d-none d-md-block text-dark">
              <h5>Promoção da semana</h5>
              <p>Frete grátis acima de R$50.</p>
            </div>
          </div>

          <div className="carousel-item">
            <img src={reactLogo} className="d-block w-100" alt="Promo 3" style={{height:220, objectFit:'contain', background:'#fff'}} />
            <div className="carousel-caption d-none d-md-block text-dark">
              <h5>Promoção do mês</h5>
              <p>guarana 500ml apenas por 9,50 reais .</p>
            </div>
          </div>
        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      <main className="container my-4">
        <div className="row g-3">
          {products.map(p => (
            <div className="col-sm-6 col-md-4" key={p.id}>
              <div className="card h-100">
                <img src={p.img} className="card-img-top" alt={p.name} style={{height:120,objectFit:'contain'}} />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{p.name}</h5>
                  <p className="card-text">Preço: R${p.price.toFixed(2)}</p>
                  <div className="mt-auto">
                    <button className="btn btn-primary w-100" onClick={() => addToCart(p)}>
                      adicionar ao carrinho
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Offcanvas Cart */}
      <div className="offcanvas offcanvas-end" tabIndex="-1" id="offcanvasCart" aria-labelledby="offcanvasCartLabel">
        <div className="offcanvas-header">
          <h5 id="offcanvasCartLabel">seu carrinho</h5>
          <button type="button" className="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div className="offcanvas-body d-flex flex-column">
          {totalItems === 0 ? (
            <div className="text-muted">compra algum negocio man</div>
          ) : (
            <>
              <ul className="list-group mb-3">
                {Object.values(cart).map(item => (
                  <li className="list-group-item d-flex justify-content-between align-items-center" key={item.id}>
                    <div className="d-flex align-items-center">
                      <img src={item.img} alt="" style={{width:48,height:48,objectFit:'contain', marginRight:12}} />
                      <div>
                        <div>{item.name}</div>
                        <small className="text-muted">R${item.price.toFixed(2)} × {item.qty}</small>
                      </div>
                    </div>
                    <div className="btn-group btn-group-sm">
                      <button className="btn btn-outline-secondary" onClick={() => removeOne(item.id)}>-</button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-auto">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <strong>Total</strong>
                  <span>R${totalPrice}</span>
                </div>
                <div className="d-flex gap-2">
                  <button className="btn btn-success w-100" onClick={() => { alert('pagamento aprovado'); }}>
                    comprar
                  </button>
                  <button className="btn btn-outline-danger" onClick={clearCart}>
                    esvaziar
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default App;