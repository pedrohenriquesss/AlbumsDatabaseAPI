import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function EventCard(props) {
  return (
    <Card style={{ width: '18rem' }} className="mb-3">
      <Card.Body>
        <Card.Title>{props.titulo}</Card.Title>
        <Card.Text>
          <strong>Artista:</strong> {props.artista}<br />
          <strong>Formato:</strong> {props.formato}<br />
          <strong>Género:</strong> {props.genero}<br />
          <strong>Ano:</strong> {props.ano_lancamento}<br />
          <strong>Preço:</strong> {props.preco_eur} €
        </Card.Text>
        <Button href={"/event/" + props._id} variant="outline-primary">Abrir álbum</Button>
      </Card.Body>
    </Card>
  );
}

export default EventCard;