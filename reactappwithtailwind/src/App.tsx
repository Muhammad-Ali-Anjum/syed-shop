import React from 'react'
import image from '../public/3e4d700e-e505-4888-b337-ca247df9cf86.jpeg'

function App() {
  let toys = [
    {
      image: image,
      name: 'cactus',
      abouts:'Agar abhi bhi masla ho, to apni App.css aur index.css dono bhej dein, main dekh kar bata dunga.',
      order: 'Order Now'
    },
    {
      image: image,
      name: 'cactus',
      abouts:'Agar abhi bhi masla ho, to apni App.css aur index.css dono bhej dein, main dekh kar bata dunga.',
      order: 'Order Now'
    },
    {
      image: image,
      name: 'cactus',
      abouts:'Agar abhi bhi masla ho, to apni App.css aur index.css dono bhej dein, main dekh kar bata dunga.',
      order: 'Order Now'
    },
    {
      image: image,
      name: 'cactus',
      abouts:'Agar abhi bhi masla ho, to apni App.css aur index.css dono bhej dein, main dekh kar bata dunga.',
      order: 'Order Now'
    }
  ]

  return (
    <>
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
          <div className='w-90 bg-amber-300'>
            {toys.map((toy) => (
              <div key={toy.name} className='toy-card'>
                <img src={toy.image} alt={toy.name} className='w-90 h-70' />
                <h3 className='text-2xl font-bold text-blue-500'>Name: {toy.name}</h3>
                <p>{toy.abouts}</p>
                {/* <button className='text-18 font-bold pl-20 pr-20 pb-1 pt-1 ml-13'>{toy.order}</button> */}
                <a href="#" className='text-18 font-bold pl-20 pr-20 pb-1 pt-1 ml-13'>{toy.order}</a>
              </div>
            ))}
          </div>
        </div>
    </>
  )
}

export default App