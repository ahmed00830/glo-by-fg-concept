import { useState } from 'react';
import { BrandPhilosophy } from './components/BrandPhilosophy';
import { CraftsmanshipDetail } from './components/CraftsmanshipDetail';
import { FeaturedPieces } from './components/FeaturedPieces';
import { FinalStatement } from './components/FinalStatement';
import { Footer } from './components/Footer';
import { GloAcademy } from './components/GloAcademy';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PieceModal } from './components/PieceModal';
import { ShowroomExperience } from './components/ShowroomExperience';
import { SignatureCollections } from './components/SignatureCollections';
import {
  HERO_IMAGE,
  type CollectionSlug,
  type ConceptPiece,
} from './data/conceptCatalog';
import { useParallax } from './hooks/useParallax';
import { useScrollReveal } from './hooks/useScrollReveal';

export function App() {
  const [activeCollection, setActiveCollection] = useState<CollectionSlug>('all');
  const [selectedPiece, setSelectedPiece] = useState<ConceptPiece | null>(null);

  useScrollReveal(activeCollection);
  useParallax();

  return (
    <>
      <Navbar />

      <main>
        <Hero imageSrc={HERO_IMAGE} />

        <SignatureCollections
          onSelectCollection={(slug) => setActiveCollection(slug)}
        />

        <FeaturedPieces
          activeCollection={activeCollection}
          onSelectCollection={setActiveCollection}
          onOpenPiece={setSelectedPiece}
        />

        <BrandPhilosophy />

        <GloAcademy />

        <CraftsmanshipDetail />

        <ShowroomExperience />

        <FinalStatement />
      </main>

      <Footer />

      <PieceModal
        piece={selectedPiece}
        onClose={() => setSelectedPiece(null)}
      />
    </>
  );
}

export default App;
