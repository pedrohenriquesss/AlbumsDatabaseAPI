import React, {useState, useEffect} from "react";
import { useParams, useNavigate } from "react-router-dom";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

import ReviewCard from "../components/ReviewCard";

export default function App() {
  let params = useParams();
  let navigate = useNavigate();
  let [user, setUser] = useState([]);

  let [discoId, setDiscoId] = useState("");
  let [nota, setNota] = useState("");
  let [comentario, setComentario] = useState("");
  let [data, setData] = useState("");

  const getUser = async (id) => {
    try {
      const response = await fetch("http://localhost:3000/users/" + id);
      const result = await response.json();

      console.log(result);
      setUser(result);

    } catch (error) {
      console.error("Error:", error);
    }
  }

  const deleteUser = async () => {
    if (window.confirm("Tem a certeza que quer apagar este utilizador?")) {
      try {
        const response = await fetch("http://localhost:3000/users/" + params.id, {
          method: "DELETE",
        });

        if (response.ok) {
          navigate("/users");
        }

      } catch (error) {
        console.error("Error:", error);
      }
    }
  }

  const submitReview = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:3000/users/" + params.id + "/review/" + discoId,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            nota: Number(nota),
            comentario: comentario,
            data: data
          }),
        }
      );

      const result = await response.json();
      console.log(result);

      if (response.ok) {
        setDiscoId("");
        setNota("");
        setComentario("");
        setData("");
        getUser(params.id);
      }

    } catch (error) {
      console.error("Error:", error);
    }
  }

  useEffect(() => {
    let id = params.id;
    console.log(id);
    getUser(id);

  }, [params.id]);

  return (
    <div className="container pt-5 pb-5">

      <h2>User</h2>

      <Card className="mt-4 mb-4">
        <Card.Body>
          <Card.Title>Informação do user</Card.Title>

          <Card.Text>
            <strong>Nome:</strong> {user.nome}<br />
            <strong>Email:</strong> {user.email}<br />
            <strong>Idade:</strong> {user.idade}<br />
            <strong>Cidade:</strong> {user.cidade}<br />
            <strong>Ativo:</strong> {user.ativo ? "Sim" : "Não"}
          </Card.Text>

          <Button variant="danger" onClick={deleteUser}>
            Apagar user
          </Button>

          <Button
            variant="outline-primary"
            className="ms-2"
            onClick={() => navigate("/users")}
          >
            Back to Users
          </Button>
        </Card.Body>
      </Card>

      <h4>Avaliações do utilizador</h4>
   
        <Row xs={1} md={2} className="g-4 mb-4">
        {user.avaliacoes && user.avaliacoes.map((avaliacao, index) => (
            <Col key={index}>
            <ReviewCard {...avaliacao} />
            </Col>
        ))}
        </Row>

      {(!user.avaliacoes || user.avaliacoes.length === 0) && (
        <p>Este utilizador ainda não tem avaliações.</p>
      )}

      <Card className="mt-4">
        <Card.Body>
          <Card.Title>Submeter avaliação</Card.Title>

          <Form onSubmit={submitReview}>

            <Form.Group className="mb-3">
              <Form.Label>ID do disco</Form.Label>
              <Form.Control
                type="number"
                value={discoId}
                onChange={(e) => setDiscoId(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Nota (1 a 5)</Form.Label>
              <Form.Control
                type="number"
                min="1"
                max="5"
                value={nota}
                onChange={(e) => setNota(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Comentário</Form.Label>
              <Form.Control
                type="text"
                value={comentario}
                onChange={(e) => setComentario(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Data</Form.Label>
              <Form.Control
                type="date"
                value={data}
                onChange={(e) => setData(e.target.value)}
                required
              />
            </Form.Group>

            <Button type="submit" variant="primary">
              Submeter crítica
            </Button>

          </Form>
        </Card.Body>
      </Card>

    </div>
  )
}