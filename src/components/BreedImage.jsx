import React, { useState, useEffect } from 'react';

function BreedImage({ breed }) {
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!breed) {
      setImageUrl(null);
      setError(null);
      setLoading(false);
      return;
    }
    async function fetchImage() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(
          `https://dog.ceo/api/breed/${breed}/images/random`
        );
        if (!response.ok) {
          throw new Error(`Failed to fetch image: ${response.status}`);
        }
        const data = await response.json();
        setImageUrl(data.message);
      } catch (err) {
        setError(err.message);
        setImageUrl(null);
      } finally {
        setLoading(false);
      }
    }
    fetchImage();
  }, [breed]);

  if (!breed) {
    return <p>Select a breed to see an image.</p>;
  }
  if (loading) {
    return <p>Loading image…</p>;
  }
  if (error) {
    return <p style={{ color: 'red' }}>Error: {error}</p>;
  }
  if (!imageUrl) {
    return null;
  }
  return (
    <div>
      <img
        src={imageUrl}
        alt={`A dog of the ${breed} breed`}
        style={{ maxWidth: '100%', height: 'auto', borderRadius: '8px' }}
      />
    </div>
  );
}

export default BreedImage;
