import { useState } from "react"
import './index.css'

const FAQ_DATA = [
  {
    id: 1,
    question: "What is the MERN stack?",
    answer: "The MERN stack is a popular, JavaScript-based technology stack consisting of MongoDB, Express.js, React.js, and Node.js for building full-stack applications."
  },
  {
    id: 2,
    question: "What is the difference between React and React Native?",
    answer: "React is a JavaScript library for building web user interfaces, while React Native is a framework used to build native mobile applications for iOS and Android using React."
  },
  {
    id: 3,
    question: "What is Redux used for?",
    answer: "Redux is a pattern and library for managing and updating global application state, often used with React to handle complex data across many components."
  },
  {
    id: 4,
    question: "Why use MongoDB in MERN?",
    answer: "MongoDB is a NoSQL database that stores data in flexible, JSON-like documents, making it a perfect match for the JavaScript-heavy environment of Node and React."
  }
];

const FAQItem = ({ question, answer }) => {
  const [showAns, setAns] = useState(false);

  return (
    <div className={`faq-item ${showAns ? 'active' : ''}`}>
      <div className="faq-question" onClick={() => setAns(!showAns)}>
        <p>{question}</p>
        <button className="toggle-btn">
          {showAns ? '−' : '+'}
        </button>
      </div>
      {showAns && (
        <div className="faq-answer">
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
};

const Queries = () => {
  return (
    <div className="faq-container">
      <h2 className="faq-title">Frequently Asked Questions</h2>
      <div className="faq-list">
        {FAQ_DATA.map(item => (
          <FAQItem key={item.id} {...item} />
        ))}
      </div>
    </div>
  );
}

export default Queries;