import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function UserCard(props) {
    return (
        <Card style={{ width: '18rem' }} className="mb-3">
            <Card.Body>
                <Card.Title>{props.nome}</Card.Title>
                <Card.Text>
                    <strong>Email:</strong> {props.email}<br />
                    <strong>Idade:</strong> {props.idade}<br />
                    <strong>Cidade:</strong> {props.cidade}
                </Card.Text>

                <Button href={"/user/" + props._id} variant="outline-primary">
                    Abrir user
                </Button>
            </Card.Body>
        </Card>
    );
}

export default UserCard;