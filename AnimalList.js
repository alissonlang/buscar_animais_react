import React from 'react';

export default function AnimalList({ animals, children }) {
  return (
    <div>
      <ul>
        {animals.map(animal => (
          <li key={animal.id}>{animal.name}</li>
        ))}
      </ul>
      {children}
    </div>
  );
}