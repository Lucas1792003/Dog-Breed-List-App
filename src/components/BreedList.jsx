import React from 'react';

function BreedList({ breeds, onSelectBreed }) {
  if (!breeds || breeds.length === 0) {
    return <p>No breeds available.</p>;
  }
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
      {breeds.map((breed) => (
        <button
          key={breed}
          type="button"
          onClick={() => onSelectBreed(breed)}
          style={{
            padding: '0.5rem 1rem',
            border: '1px solid #ccc',
            borderRadius: '4px',
            cursor: 'pointer',
            backgroundColor: '#f6f6f6',
          }}
        >
          {breed}
        </button>
      ))}
    </div>
  );
}

export default BreedList;
