import Card from "react-bootstrap/Card";

function ReviewCard(props) {
  return (
    <Card className="h-100">
      <Card.Body>
        <Card.Title>Disco {props.item_id}</Card.Title>

        <Card.Text>
          <strong>Nota:</strong> {props.nota} / 5<br />
          <strong>Comentário:</strong> {props.comentario}<br />
          <strong>Data:</strong> {props.data}
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

export default ReviewCard;