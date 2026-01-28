import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import './App.css'

function App() {
  const [count, setCount] = useState('')

  const handleSubmit = (e) => {
      e.preventDefault()
    if(count === '' || !count.includes('@') || !count.includes('.')) {
      alert('Please enter a valid email address 📧')
    } else {
      alert('Thanks for subscribing ☕')
    }
  }

  return (
    <>
      <div>
        <div>
          <div className='box'>
            <img src="/Royal Chai coming soon landing page(1)(1).png"alt="Royal Chai Logo"className="main"/>
            <h1 className='freeman-regular'>Brew the Royal Tradition</h1>
            <h>Exquisite instant chai inspired by the Royal indian households</h>
            <div className='poetsen-one-regular'>Lounching soon</div>
            
<form onSubmit={handleSubmit}>
               <input type="text" placeholder="Enter your email" value={count} onChange={(e) => setCount(e.target.value)}/>
            <button>Submit</button>
            </form>
              <div className="flex">
<i className="fa-brands fa-instagram"> instagram</i>
<i className="fa-brands fa-facebook-f"> facebook</i>
<i className="fa-brands fa-x-twitter">twitter</i>
<i class="fa-brands fa-youtube">youtube</i>
                
                
          </div>
          </div>
        </div>
      </div>
        
    </>
  )
}

export default App
