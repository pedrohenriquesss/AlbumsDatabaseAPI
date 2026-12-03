import React, {useState, useEffect} from "react";
import { useParams, useNavigate } from "react-router-dom";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";

export default function App() {
  let params = useParams();
  let navigate = useNavigate();
  let [event, setEvent] = useState([]);

  const getEvent = async (id) => {
    try {
      const response = await fetch("http://localhost:3000/discos/" + id, {
        method: "GET",
        headers: {
        "Content-Type": "application/json"
        },
      });

      const data = await response.json();
      console.log(data);
      setEvent(data);

    } catch (error) {
      console.error("Error:", error);
    }
  }

  useEffect(() => {
    let id = params.id;
    console.log(id);
    getEvent(id);

  }, [params.id]);

  return (
    <div className="container pt-5 pb-5">

      <h2>Álbum</h2>

      <Card className="mt-4 mb-4">
        <Card.Body>
          <Card.Title>Informação</Card.Title>

          <Card.Text>
            <strong>Título:</strong> {event.titulo}<br />
            <strong>Artista:</strong> {event.artista}<br />
            <strong>Formato:</strong> {event.formato}<br />
            <strong>Género:</strong> {event.genero}<br />
            <strong>Ano de lançamento:</strong> {event.ano_lancamento}<br />
            <strong>Número de faixas:</strong> {event.numero_faixas}<br />
            <strong>Estado:</strong> {event.estado}<br />
            <strong>Preço:</strong> {event.preco_eur} €
          </Card.Text>

          <Button
            variant="outline-primary"
            onClick={() => navigate("/events")}
          >
            Voltar aos álbuns
          </Button>
        </Card.Body>
      </Card>

      <Card>
        <Card.Body>
          <Card.Title>Avaliações</Card.Title>

          <Card.Text>
            <strong>Classificação média:</strong> {event.average_score != null ? event.average_score + " / 5" : "Sem avaliações"}<br />
            <strong>Total de avaliações:</strong> {event.total_avaliacoes ?? 0}
          </Card.Text>
        </Card.Body>
      </Card>

    </div>
  )
}