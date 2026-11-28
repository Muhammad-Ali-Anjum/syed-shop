// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import Header from './component/Header';
// import Footer from './component/Footer';
// import Home from './page/Home';
// import About from './page/About';
// import Contact from './page/Contact';
// import './App.css';

// function App() {
//   return (
//     <BrowserRouter>
//       <div className="app-container">
        
//         {/* Header hamesha top par rahega */}
//         <Header />
        
//         {/* Main Content: Yahan pages change honge */}
//         <main className="main-content">
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/about" element={<About />} />
//             <Route path='/contact'><Contact/></Route>
//           </Routes>
//         </main>

//         <Footer />
        
//       </div>
//     </BrowserRouter>
//   );
// }

// export default App;


// import React from 'react'

// let name="syeed "
// let age=12;
// let obj={
//   name:"syeed",
//   age:20,
//   class:12,
//   section:"A"
// }
// let {name, age,clas,section}=obj;


// function App() {
//   return (
//     <>
//     <h1>Name {name}</h1>
//     <p>age {age}</p>
//     <h2>Personal Inforamtion</h2>
//     <p>name {name}</p>
//     <p>Age {age}</p>
//     <p>class {clas}</p>
//     <p>Setion {section}</p>

//     </>
//   )
// }

// export default App
import React from 'react'

function App() {
  let toys = [
    {
      image:'',
      name:'cactus',
      order: 'order Now'
    }
  ]
    return (
    <div className='main-shop'>
  <div className='toys'>
    {
      toys.map((toy) => (
      <img src={toy.image} alt={toy.name} className='toy-image'>
        <h3 key={toy.name}>Name {toy.name}</h3>
      )
    )
    }
    </div>      
    </div>
  )
}
export default App
