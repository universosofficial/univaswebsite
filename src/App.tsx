import React, { useState } from 'react';
import { PRODUCTS, ProductId, ProductItem } from './data/univasosData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ScaleMetrics } from './components/ScaleMetrics';
import { ProductShowcase } from './components/ProductShowcase';
import { TechnologyShowcase } from './components/TechnologyShowcase';
import { SiteFooter } from './components/SiteFooter';
import { CareersModal, ProductModal } from './components/Modals';

export const App: React.FC = () => {
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);
  const [careersOpen, setCareersOpen] = useState(false);

  const handleSelectProductById = (id: ProductId) => {
    const target = document.getElementById(`product-${id}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      const found = PRODUCTS.find((p) => p.id === id);
      if (found) setActiveProduct(found);
    }
  };

  return (
    <>
      <Navbar onOpenCareers={() => setCareersOpen(true)} />
      <main>
        <HeroSection onSelectProduct={handleSelectProductById} />
        <ScaleMetrics />
        <ProductShowcase onOpenProduct={setActiveProduct} />
        <TechnologyShowcase />
      </main>
      <SiteFooter
        onSelectProduct={setActiveProduct}
        onOpenCareers={() => setCareersOpen(true)}
      />

      {activeProduct && (
        <ProductModal
          product={activeProduct}
          onClose={() => setActiveProduct(null)}
        />
      )}
      {careersOpen && <CareersModal onClose={() => setCareersOpen(false)} />}
    </>
  );
};

export default App;
