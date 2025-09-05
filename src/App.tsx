import './App.css'
import Card from './components/card'
import Header from './components/header'
import Nav from './components/nav'
import Footer from './components/footer'


function App() {
  const cards = [
    { id: 1, image: '/images/uva.png', title: 'Produção de uva', description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Etiam eu egestas felis, et auctor neque. Vestibulum vel lorem velit. Sed ut fermentum odio.' },
    { id: 2, image: '/images/gado.jpg', title: 'Gado de corte', description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Etiam eu egestas felis, et auctor neque. Vestibulum vel lorem velit. Sed ut fermentum odio.' },
    { id: 3, image: '/images/laranja.png', title: 'Produção de laranja', description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Etiam eu egestas felis, et auctor neque. Vestibulum vel lorem velit. Sed ut fermentum odio.' },
    { id: 4, image: '/images/ovelha.png', title: 'Caprinos', description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Etiam eu egestas felis, et auctor neque. Vestibulum vel lorem velit. Sed ut fermentum odio.' },
    { id: 5, image: '/images/galinha.png', title: 'Produção de ovos', description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Etiam eu egestas felis, et auctor neque. Vestibulum vel lorem velit. Sed ut fermentum odio.' },
    { id: 6, image: '/images/tomate.png', title: 'Produção de tomate', description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Etiam eu egestas felis, et auctor neque. Vestibulum vel lorem velit. Sed ut fermentum odio.' }
  ];

  return (
    <div className='app'>
      <Nav />
      <Header />

      <div className="cards-wrapper">
        <div className="cards-container">
          {cards.map((c) => (
            <Card key={c.id} image={c.image} title={c.title} description={c.description} />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default App
