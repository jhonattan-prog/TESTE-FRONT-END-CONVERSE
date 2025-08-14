import React from 'react';

interface Product {
  productName: string;
  descriptionShort: string;
  photo: string;
  price: number;
}

const GlobalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Lato:wght@400;700;900&display=swap');
  :root {
    --primary-color: #F71963;
    --secondary-color: #00A868;
    --text-color: #333333;
    --background-color: #F2F2F2;
    --white: #FFFFFF;
    --black: #000000;
    --gray: #7A7A7A;
    --light-gray: #E6E8EA;
  }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: 'Lato', sans-serif; background-color: var(--background-color); color: var(--text-color); }
  button { cursor: pointer; border: none; font-family: 'Lato', sans-serif; }
  .container { max-width: 1200px; margin: 0 auto; padding: 0 15px; }
`;

const HeaderStyles = `
  .header { background-color: var(--white); padding: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
  .header-content { display: flex; justify-content: space-between; align-items: center; }
  .logo { font-weight: 900; font-size: 24px; color: var(--primary-color); }
  .search-bar { flex-grow: 1; margin: 0 40px; position: relative; }
  .search-bar input { width: 100%; padding: 10px 15px; border: 1px solid var(--light-gray); border-radius: 8px; font-size: 16px; }
  .header-actions { display: flex; align-items: center; gap: 20px; }
  .header-actions svg { width: 24px; height: 24px; color: var(--gray); }
`;

const ProductListStyles = `
  .product-section { padding: 40px 0; }
  .section-title { font-size: 28px; font-weight: 700; margin-bottom: 20px; text-align: center; color: var(--text-color); }
  .product-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 30px; }
  @media (max-width: 992px) { .product-grid { grid-template-columns: repeat(2, 1fr); } }
  @media (max-width: 576px) { .product-grid { grid-template-columns: 1fr; } }
`;

const ProductCardStyles = `
  .product-card { background-color: var(--white); border-radius: 8px; overflow: hidden; text-align: center; transition: transform 0.3s ease, box-shadow 0.3s ease; cursor: pointer; display: flex; flex-direction: column; }
  .product-card:hover { transform: translateY(-5px); box-shadow: 0 8px 16px rgba(0,0,0,0.1); }
  .product-image-container { width: 100%; padding-top: 100%; position: relative; }
  .product-image { position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; }
  .product-info { padding: 15px; flex-grow: 1; display: flex; flex-direction: column; justify-content: space-between; }
  .product-name { font-size: 16px; font-weight: 400; color: var(--gray); margin-bottom: 10px; min-height: 40px; }
  .product-price { font-size: 22px; font-weight: 900; color: var(--text-color); margin-bottom: 15px; }
  .buy-button { background-color: var(--secondary-color); color: var(--white); padding: 12px 20px; border-radius: 5px; font-size: 16px; font-weight: 700; text-transform: uppercase; width: 100%; transition: background-color 0.3s ease; }
  .buy-button:hover { background-color: #008f58; }
`;

const ModalStyles = `
  .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background-color: rgba(0, 0, 0, 0.6); display: flex; justify-content: center; align-items: center; z-index: 1000; }
  .modal-content { background-color: var(--white); padding: 30px; border-radius: 8px; max-width: 800px; width: 90%; display: flex; gap: 30px; position: relative; }
  @media (max-width: 768px) { .modal-content { flex-direction: column; max-height: 90vh; overflow-y: auto; } }
  .modal-close-button { position: absolute; top: 15px; right: 15px; background: transparent; font-size: 24px; color: var(--gray); }
  .modal-image { width: 300px; height: 300px; object-fit: cover; border-radius: 8px; border: 1px solid var(--light-gray); }
  @media (max-width: 768px) { .modal-image { width: 100%; height: auto; } }
  .modal-info { display: flex; flex-direction: column; }
  .modal-product-name { font-size: 28px; font-weight: 700; margin-bottom: 15px; }
  .modal-product-price { font-size: 24px; font-weight: 900; color: var(--text-color); margin-bottom: 20px; }
  .modal-product-description { font-size: 16px; line-height: 1.5; color: var(--gray); margin-bottom: 25px; }
  .modal-buy-button { background-color: var(--secondary-color); color: var(--white); padding: 15px 25px; border-radius: 5px; font-size: 18px; font-weight: 700; text-transform: uppercase; transition: background-color 0.3s ease; align-self: flex-start; }
  .modal-buy-button:hover { background-color: #008f58; }
`;

const FooterStyles = `
  .footer { background-color: var(--black); color: var(--white); padding: 40px 0; text-align: center; }
  .footer-content { font-size: 14px; }
`;

const Header: React.FC = () => (
  <header className="header">
    <div className="container header-content">
      <div className="logo">ECONVERSE</div>
      <div className="search-bar">
        <input type="text" placeholder="O que você está procurando?" />
      </div>
      <div className="header-actions">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
        </svg>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c.51 0 .962-.344 1.087-.849l1.85-6.994a1.125 1.125 0 00-1.087-1.406H4.884c-.511 0-.959.344-1.087.849L2.25 3z" />
        </svg>
      </div>
    </div>
  </header>
);

interface ProductCardProps {
  product: Product;
  onProductClick: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onProductClick }) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price);
  };

  return (
    <article className="product-card" onClick={() => onProductClick(product)}>
        <div className="product-image-container">
            <img src={product.photo} alt={product.productName} className="product-image" />
        </div>
      <div className="product-info">
        <div>
          <h3 className="product-name">{product.productName}</h3>
          <p className="product-price">{formatPrice(product.price)}</p>
        </div>
        <button className="buy-button" onClick={(e) => { e.stopPropagation(); onProductClick(product); }}>Comprar</button>
      </div>
    </article>
  );
};

interface ProductListProps {
  products: Product[];
  onProductClick: (product: Product) => void;
}

const ProductList: React.FC<ProductListProps> = ({ products, onProductClick }) => (
  <section className="product-section">
    <div className="container">
      <h2 className="section-title">Produtos em destaque</h2>
      <div className="product-grid">
        {products.map((product, index) => (
          <ProductCard key={index} product={product} onProductClick={onProductClick} />
        ))}
      </div>
    </div>
  </section>
);

interface ModalProps {
  product: Product | null;
  onClose: () => void;
}

const Modal: React.FC<ModalProps> = ({ product, onClose }) => {
  if (!product) return null;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-button" onClick={onClose}>&times;</button>
        <img src={product.photo} alt={product.productName} className="modal-image" />
        <div className="modal-info">
          <h2 className="modal-product-name">{product.productName}</h2>
          <p className="modal-product-price">{formatPrice(product.price)}</p>
          <p className="modal-product-description">{product.descriptionShort}</p>
          <button className="modal-buy-button">Adicionar ao Carrinho</button>
        </div>
      </div>
    </div>
  );
};

const Footer: React.FC = () => (
    <footer className="footer">
        <div className="container footer-content">
            <p>© 2025 Teste Front-End Jr - Econverse. Todos os direitos reservados.</p>
        </div>
    </footer>
);

const localProductsData = {
  products: [
    { productName: "Tênis Adidas", descriptionShort: "Tênis Adidas masculino para caminhada.", photo: "https://app.econverse.com.br/teste-front-end/junior/tecnologia/fotos-produtos/tenis.png", price: 299 },
    { productName: "Bolsa", descriptionShort: "Bolsa de Ombro Feminina.", photo: "https://app.econverse.com.br/teste-front-end/junior/tecnologia/fotos-produtos/bolsa.png", price: 99 },
    { productName: "Fone", descriptionShort: "Fone de Ouvido Bluetooth.", photo: "https://app.econverse.com.br/teste-front-end/junior/tecnologia/fotos-produtos/fone.png", price: 59 },
    { productName: "Jaqueta", descriptionShort: "Jaqueta Masculina de Couro.", photo: "https://app.econverse.com.br/teste-front-end/junior/tecnologia/fotos-produtos/jaqueta.png", price: 259 },
    { productName: "Óculos", descriptionShort: "Óculos de Sol Unissex.", photo: "https://app.econverse.com.br/teste-front-end/junior/tecnologia/fotos-produtos/oculos.png", price: 129 },
    { productName: "Relógio", descriptionShort: "Relógio Masculino de Pulso.", photo: "https://app.econverse.com.br/teste-front-end/junior/tecnologia/fotos-produtos/relogio.png", price: 359 },
    { productName: "Sandália", descriptionShort: "Sandália Feminina de Salto.", photo: "https://app.econverse.com.br/teste-front-end/junior/tecnologia/fotos-produtos/sandalia.png", price: 89 },
    { productName: "Sapato", descriptionShort: "Sapato Social Masculino.", photo: "https://app.econverse.com.br/teste-front-end/junior/tecnologia/fotos-produtos/sapato.png", price: 189 }
  ]
};

const App: React.FC = () => {
  const [products, setProducts] = React.useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = React.useState<Product | null>(null);

  React.useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://app.econverse.com.br/teste-front-end/junior/tecnologia/lista-produtos/produtos.json');
        if (!response.ok) {
            throw new Error('A resposta da rede não foi bem-sucedida');
        }
        const data = await response.json();
        setProducts(data.products);
      } catch (error) {
        console.error("Erro ao buscar produtos (CORS ou falha de rede), carregando dados locais:", error);
        setProducts(localProductsData.products);
      }
    };

    fetchProducts();
  }, []);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  return (
    <>
      <style>{GlobalStyles}</style>
      <style>{HeaderStyles}</style>
      <style>{ProductListStyles}</style>
      <style>{ProductCardStyles}</style>
      <style>{ModalStyles}</style>
      <style>{FooterStyles}</style>
      
      <Header />
      <main>
        <ProductList products={products} onProductClick={handleProductClick} />
      </main>
      <Footer />
      
      <Modal product={selectedProduct} onClose={handleCloseModal} />
    </>
  );
};

export default App;