import React from 'react'
import { Navbar, Nav, Container, Row, Col, Button, Card } from 'react-bootstrap'

// Les données des 3 cartes
const services = [
  {
    titre: 'Planning',
    texte: 'Organise tes cours et tes révisions dans un joli calendrier clair.',
    icone: '📅',
    couleur: 'rose',
  },
  {
    titre: 'Notes partagées',
    texte: 'Échange tes résumés et tes fiches avec tes camarades.',
    icone: '📝',
    couleur: 'lavande',
  },
  {
    titre: 'Quiz',
    texte: 'Teste tes connaissances avant chaque examen, sans stress.',
    icone: '⭐',
    couleur: 'miel',
  },
]

// La fleur utilisée dans le logo et l'illustration
function Fleur({ taille }) {
  return (
    <svg width={taille} height={taille} viewBox="0 0 34 34" aria-hidden="true">
      <g fill="#e58aab">
        <circle cx="17" cy="8" r="7" />
        <circle cx="26" cy="17" r="7" />
        <circle cx="17" cy="26" r="7" />
        <circle cx="8" cy="17" r="7" />
      </g>
      <circle cx="17" cy="17" r="5" fill="#ffe3a8" />
    </svg>
  )
}

function Illustration() {
  return (
    <svg className="img-fluid" width="400" height="340" viewBox="0 0 400 340" aria-hidden="true">
      <circle cx="210" cy="170" r="160" fill="#f9cfdc" />
      <circle cx="70" cy="80" r="34" fill="#e3d4f5" />
      <circle cx="350" cy="280" r="26" fill="#ffe3a8" />
      <rect x="95" y="90" width="220" height="170" rx="22" fill="#ffffff" />
      <rect x="122" y="122" width="100" height="12" rx="6" fill="#a8366a" />
      <rect x="122" y="156" width="166" height="10" rx="5" fill="#f6dce5" />
      <rect x="122" y="182" width="140" height="10" rx="5" fill="#f6dce5" />
      <rect x="122" y="208" width="154" height="10" rx="5" fill="#f6dce5" />
      <g fill="#e58aab">
        <circle cx="312" cy="66" r="22" />
        <circle cx="340" cy="94" r="22" />
        <circle cx="312" cy="122" r="22" />
        <circle cx="284" cy="94" r="22" />
      </g>
      <circle cx="312" cy="94" r="16" fill="#ffe3a8" />
    </svg>
  )
}

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      {/* 1. Barre de navigation */}
      <Navbar expand="md" className="barre py-3">
        <Container>
          <Navbar.Brand href="#accueil" className="logo d-flex align-items-center gap-2">
            <Fleur taille={34} />
            StudyBloom
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="menu" />
          <Navbar.Collapse id="menu">
            <Nav className="ms-auto gap-md-4">
              <Nav.Link href="#accueil" className="lien actif">Accueil</Nav.Link>
              <Nav.Link href="#services" className="lien">Services</Nav.Link>
              <Nav.Link href="#contact" className="lien">Contact</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* 2. Section principale */}
      <header id="accueil" className="hero py-5">
        <Container>
          <Row className="align-items-center gy-5 py-4">
            <Col md={7}>
              <span className="etiquette">Ton espace d'étude tout doux</span>
              <h1 className="titre display-4 my-4">
                Fais éclore ton <em>potentiel</em>
              </h1>
              <p className="texte lead mb-4">
                Organise tes cours, partage tes notes et prépare tes examens avec
                sérénité, au même endroit.
              </p>
              <Button href="#services" className="bouton px-4 py-3">
                Commencer l'aventure
              </Button>
            </Col>
            <Col md={5} className="text-center">
              <Illustration />
            </Col>
          </Row>
        </Container>
      </header>

      {/* 3. Les 3 cartes */}
      <section id="services" className="py-5">
        <Container className="py-4">
          <h2 className="titre text-center">Nos services</h2>
          <p className="texte text-center mb-5">
            Tout ce qu'il te faut pour réussir en douceur
          </p>
          <Row className="g-4">
            {services.map((service) => (
              <Col md={4} key={service.titre}>
                <Card className="carte h-100 text-center border-0">
                  <Card.Body className="p-4">
                    <div className={`icone ${service.couleur} mx-auto mb-3`} aria-hidden="true">
                      {service.icone}
                    </div>
                    <Card.Title as="h3" className="titre h4">{service.titre}</Card.Title>
                    <Card.Text className="texte">{service.texte}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* 4. Pied de page */}
      <footer id="contact" className="pied text-center py-4 mt-auto">
        <Container>
          <p className="logo text-white mb-1">StudyBloom</p>
          <small>© 2026 StudyBloom. Tous droits réservés.</small>
        </Container>
      </footer>
    </div>
  )
}

export default App
