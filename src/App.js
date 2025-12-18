import React from 'react';
import Header from './components/Header';
import CarDetails from './components/CarDetails';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <CarDetails />
      </main>
      <Footer />
    </div>
  );
}

export default App;