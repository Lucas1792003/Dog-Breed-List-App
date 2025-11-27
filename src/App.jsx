import React, { useState, useEffect } from 'react';
import BreedList from './components/BreedList.jsx';
import BreedImage from './components/BreedImage.jsx';

function App() {
  const [breeds, setBreeds] = useState([]);
  const [selectedBreed, setSelectedBreed] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchBreeds() {
      try {
        const response = await fetch('https://dog.ceo/api/breeds/list/all');
        if (!response.ok) {
          throw new Error(`Failed to fetch breeds: ${response.status}`);
        }
        const data = await response.json();
        const breedNames = Object.keys(data.message);
        breedNames.sort();
        setBreeds(breedNames);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchBreeds();
  }, []);

  const handleSelectBreed = (breedName) => {
    setSelectedBreed(breedName);
  };

  return (
    <div
      style={{
        fontFamily: 'Arial, sans-serif',
        padding: '1rem',
        backgroundColor: '#ffffff',
        color: '#000000',
        minHeight: '100vh'
      }}
    >
      <h1>Dog Breed Gallery</h1>
      {loading && <p>Loading breeds…</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {!loading && !error && (
        <>
          <BreedList breeds={breeds} onSelectBreed={handleSelectBreed} />
          <div style={{ marginTop: '1rem' }}>
            <BreedImage breed={selectedBreed} />
          </div>
        </>
      )}
    </div>
  );
}

export default App;
