import React, {useState} from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

const cardsArray = [
  { id: 1, title: 'Card 1', content: 'This is the content of Card 1' },
  { id: 2, title: 'Card 2', content: 'This is the content of Card 2' },
  { id: 3, title: 'Card 3', content: 'This is the content of Card 3' },
];

function Card({ title, content }) {
  return (
    <div className="card">
      <h2 className="card-title">{title}</h2>
      <p className="card-content">{content}</p>
    </div>
  );
}

function App() {
  const [cards] = useState(cardsArray);

  return (
    <div className="app">
      {cards.map(card => (
        <Card key={card.id} title={card.title} content={card.content} />
      ))}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);