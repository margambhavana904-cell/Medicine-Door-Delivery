import React, { useState } from 'react';
import './App.css';

function App() {
  // State management for page routing, cart list, and delivery form
  const [page, setPage] = useState('home'); 
  const [cart, setCart] = useState([]);
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [timeSlot, setTimeSlot] = useState('Morning Time Slot');

  // Hardcoded product database matching your UI components
  const medicines = [
    {
      id: 1,
      name: "Generic Paracetamol 500mg (10 tabs)",
      strength: "Strength: 10 tabs",
      price: 50.00,
      image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?q=80&w=800&auto-format&fit=crop"
    },
    {
      id: 2,
      name: "Amoxicillin 250mg (14 caps)",
      strength: "Strength: 14 caps",
      price: 35.00,
      image: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?q=80&w=800&auto-format&fit=crop"
    },
    {
      id: 3,
      name: "Daily Multivitamin (30 tabs)",
      strength: "Strength: 30 tabs",
      price: 10.00,
      image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?q=80&w=800&auto-format&fit=crop"
    }
  ];

  // Add an item to the cart array or increase quantity if it's already there
  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // Adjust product quantities inside the checkout bucket
  const updateQuantity = (id, amount) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + amount;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  // Pricing calculations
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = subtotal > 0 ? 376.00 : 0; // Flat base surcharge matching your total metric
  const finalTotal = subtotal + deliveryFee;

  // Total individual count indicator for the nav badge header
  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    if (!address || !phone) {
      alert("Please fulfill your delivery details prior to checkout verification.");
      return;
    }
    alert(`Order Confirmed!\n\nDispatched to: ${address}\nContact: ${phone}\nEstimated Windows: ${timeSlot}`);
    setCart([]);
    setAddress('');
    setPhone('');
    setPage('home');
  };

  return (
    <div style={{ fontFamily: '"Segoe UI", Roboto, sans-serif', backgroundColor: '#fdfdfd', minHeight: '100vh', margin: 0, color: '#333' }}>
      
      {/* GLOBAL APPLICATION TOP NAVIGATION */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', padding: '15px 40px', borderBottom: '1px solid #eaeaea', sticky: 'top', zIndex: 100 }}>
        <h2 style={{ margin: 0, color: '#2c3e50', fontWeight: '600', cursor: 'pointer' }} onClick={() => setPage('home')}>Medicine Door Delivery</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
          <span style={{ cursor: 'pointer', fontWeight: page === 'home' ? '600' : '400', color: page === 'home' ? '#27ae60' : '#555' }} onClick={() => setPage('home')}>Home</span>
          <span style={{ cursor: 'pointer', fontWeight: '400', color: '#555' }} onClick={() => setPage('home')}>All Medicines</span>
          <button 
            onClick={() => setPage('cart')}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: page === 'cart' ? '#27ae60' : '#555', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer', fontWeight: '500', transition: '0.2s' }}
          >
            🛒 Cart ({totalCartItems} {totalCartItems === 1 ? 'item' : 'items'})
          </button>
        </div>
      </nav>

      {/* MARKETING VALUE HERO BANNER */}
      {page === 'home' && (
        <div style={{ backgroundColor: '#27ae60', color: '#fff', textAlign: 'center', padding: '40px 20px', marginBottom: '35px' }}>
          <h1 style={{ margin: '0 0 10px 0', fontSize: '2.2rem', fontWeight: '700' }}>Fast & Safe Medicine Delivery</h1>
          <p style={{ margin: 0, opacity: 0.9, fontSize: '1.05rem' }}>Get medicines delivered safely to your home.</p>
          <button onClick={() => setPage('cart')} style={{ marginTop: '20px', backgroundColor: '#fff', color: '#27ae60', border: 'none', padding: '10px 22px', borderRadius: '4px', fontWeight: '600', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>Order Now</button>
        </div>
      )}

      {/* INTERACTIVE WORKSPACE MAIN FRAMEWORK CONTAINER */}
      <div style={{ maxWidth: '1300px', margin: '0 auto', padding: '0 20px 40px 20px' }}>
        
        <div style={{ display: 'grid', gridTemplateColumns: page === 'home' ? '1fr' : '1.8fr 1.2fr', gap: '30px', alignItems: 'start' }}>
          
          {/* PRIMARY SUB-GRID: AVAILABLE MEDICINES SHOWCASE BLOCK */}
          <div>
            <h3 style={{ borderBottom: '2px solid #27ae60', paddingBottom: '8px', marginBottom: '20px', color: '#2c3e50' }}>Available Medicines</h3>
            <div style={{ display: 'grid', gridTemplateColumns: page === 'home' ? 'repeat(auto-fill, minmax(280px, 1fr))' : '1fr', gap: '20px' }}>
              {medicines.map((med) => (
                <div key={med.id} style={{ display: page === 'home' ? 'block' : 'flex', alignItems: 'center', backgroundColor: '#fff', border: '1px solid #e1e8ed', borderRadius: '8px', padding: '16px', boxShadow: '0 2px 4px rgba(0,0,0,0.02)', gap: '20px' }}>
                  <img src={med.image} alt={med.name} style={{ width: page === 'home' ? '100%' : '80px', height: page === 'home' ? '180px' : '80px', objectFit: 'cover', borderRadius: '6px' }} />
                  <div style={{ flex: 1, marginTop: page === 'home' ? '12px' : 0 }}>
                    <h4 style={{ margin: '0 0 6px 0', color: '#2c3e50', fontSize: '1.05rem' }}>{med.name}</h4>
                    <p style={{ margin: '0 0 12px 0', fontSize: '0.85rem', color: '#7f8c8d' }}>{med.strength}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: '700', fontSize: '1.1rem', color: '#2c3e50' }}>₹{med.price.toFixed(2)}</span>
                      <button 
                        onClick={() => addToCart(med)}
                        style={{ backgroundColor: '#27ae60', color: '#fff', border: 'none', padding: '6px 14px', borderRadius: '4px', cursor: 'pointer', fontWeight: '500' }}
                      >
                        + Add
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SECONDARY SUB-GRID: CART & CHECKOUT FORMS (REVEALED IN CHECKOUT VIEW MODE) */}
          {page === 'cart' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
              
              {/* CURRENT LIVE BASKET OVERVIEW PANEL */}
              <div style={{ backgroundColor: '#fff', border: '1px solid #e1e8ed', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 6px rgba(0,0,0,0.02)' }}>
                <h3 style={{ margin: '0 0 15px 0', color: '#2c3e50', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>Your Detailed Cart</h3>
                {cart.length === 0 ? (
                  <p style={{ color: '#7f8c8d', textAlign: 'center', padding: '20px 0' }}>Your cart is empty. Choose select parameters from our options leftwards.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    {cart.map((item) => (
                      <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '12px', borderBottom: '1px solid #f5f7f8' }}>
                        <div>
                          <h5 style={{ margin: '0 0 4px 0', color: '#2c3e50' }}>{item.name}</h5>
                          <span style={{ fontSize: '0.85rem', color: '#27ae60', fontWeight: '600' }}>₹{(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: '#f8f9fa', padding: '4px 8px', borderRadius: '4px', border: '1px solid #e1e8ed' }}>
                          <button onClick={() => updateQuantity(item.id, -1)} style={{ border: 'none', background: 'none', cursor: 'pointer', fontWeight: '700', color: '#7f8c8d' }}>-</button>
                          <span style={{ minWidth: '20px', textAlign: 'center', fontWeight: '600', fontSize: '0.9rem' }}>{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} style={{ border: 'none', background: 'none', cursor: 'pointer', fontWeight: '700', color: '#27ae60' }}>+</button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* DESTINATION DATA INPUT FORM PANEL */}
              <div style={{ backgroundColor: '#fff', border: '1px solid #e1e8ed', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 6px rgba(0,0,0,0.02)' }}>
                <h3 style={{ margin: '0 0 15px 0', color: '#2c3e50', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>Home Delivery Details</h3>
                <form onSubmit={handleCheckoutSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: '#555', marginBottom: '5px' }}>Delivery Address</label>
                    <input 
                      type="text" 
                      placeholder="Apt/Suite, Street Address, City" 
                      value={address} 
                      onChange={(e) => setAddress(e.target.value)}
                      style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: '#555', marginBottom: '5px' }}>Phone Number</label>
                    <input 
                      type="tel" 
                      placeholder="Phone Number" 
                      value={phone} 
                      onChange={(e) => setPhone(e.target.value)}
                      style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: '#555', marginBottom: '5px' }}>Preferred Time Slot</label>
                    <select 
                      value={timeSlot} 
                      onChange={(e) => setTimeSlot(e.target.value)}
                      style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', backgroundColor: '#fff', boxSizing: 'border-box' }}
                    >
                      <option value="Morning Time Slot">Morning Time Slot (8 AM - 12 PM)</option>
                      <option value="Afternoon Time Slot">Afternoon Time Slot (12 PM - 4 PM)</option>
                      <option value="Evening Time Slot">Evening Time Slot (4 PM - 8 PM)</option>
                    </select>
                  </div>

                  {/* FINANCIAL BREAKDOWN AND DISPATCH ACTION */}
                  <div style={{ marginTop: '15px', backgroundColor: '#f9fbfa', padding: '15px', borderRadius: '6px', border: '1px solid #e2ece7' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '6px' }}>
                      <span>Subtotal:</span>
                      <span>₹{subtotal.toFixed(2)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '10px', paddingBottom: '10px', borderBottom: '1px solid #e1e8ed' }}>
                      <span>Home Delivery Fee:</span>
                      <span>₹{deliveryFee.toFixed(2)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', fontSize: '1.1rem', color: '#2c3e50' }}>
                      <span>Final Total:</span>
                      <span>₹{finalTotal.toFixed(2)}</span>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    style={{ width: '100%', backgroundColor: '#27ae60', color: '#fff', border: 'none', padding: '12px', borderRadius: '4px', fontSize: '1rem', fontWeight: '600', cursor: 'pointer', marginTop: '5px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}
                  >
                    Confirm and Pay
                  </button>
                </form>
              </div>

            </div>
          )}

        </div>
      </div>

    </div>
  );
}

export default App;