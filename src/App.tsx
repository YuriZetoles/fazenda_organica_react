import './App.css'
import Card from './components/card'
import Header from './components/header'
import Nav from './components/nav'
import Footer from './components/footer'


function App() {
  const cards = [
    { id: 1, image: '/images/uva.png', title: 'Produção de uva', description: 'Produção de uva em ambiente controlado e orgânico.' },
    { id: 2, image: '/images/gado.jpg', title: 'Gado de corte', description: 'Rebanho selecionado para carne de qualidade.' },
    { id: 3, image: '/images/laranja.png', title: 'Produção de laranja', description: 'Pomares com manejo sustentável.' },
    { id: 4, image: '/images/ovelha.png', title: 'Caprinos', description: 'Criação com práticas regenerativas.' },
    { id: 5, image: '/images/galinha.png', title: 'Produção de ovos', description: 'Galinha caipira em sistema livre.' },
    { id: 6, image: '/images/tomate.png', title: 'Produção de tomate', description: 'Tomates frescos e sem agrotóxicos.' }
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
