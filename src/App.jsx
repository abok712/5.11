import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <nav>
        <h2>Student<span>Hub.</span></h2>
        <div>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <main id="home">
        <div className="hero">
          <div className="tag">WELCOME TO STUDENTHUB</div>
          <h1>Learn More.<br />
            <span>Achieve More.</span>
          </h1>
          <p>
            Your personal space for learning, growth
            and achieving your academic goals.
          </p>
          <button onClick={() => setCount(count + 1)}>
            Get Started →
          </button>
        </div>

        <div className="stats">
          <div>
            <h2>120+</h2>
            <p>Students</p>
          </div>
          <div>
            <h2>25+</h2>
            <p>Courses</p>
          </div>
          <div>
            <h2>98%</h2>
            <p>Success rate</p>
          </div>
        </div>

        <div className="counter">
          <h3>Button clicks: {count}</h3>
          <p>Try clicking Get Started!</p>
        </div>
      </main>

      <footer id="contact">
        © 2026 StudentHub. All rights reserved.
      </footer>
    </div>
  )
}

export default App