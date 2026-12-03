import React, { useState, useEffect } from "react";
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
    let [discos, setDiscos] = useState([]);

    let [discoId, setDiscoId] = useState("");
    let [nota, setNota] = useState("");
    let [comentario, setComentario] = useState("");
    let [data, setData] = useState("");

    const getUser = async (id) => {
        try {
            const response = await fetch("http://localhost:3000/users/" + id, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                },
            });

            const result = await response.json();
            console.log(result);
            setUser(result);

        } catch (error) {
            console.error("Error:", error);
        }
    };

    const getDiscos = async () => {
        try {
            const response = await fetch("http://localhost:3000/discos?page=1&limit=20");
            const result = await response.json();

            let todosDiscos = result.results;

            for (let page = 2; page <= result.totalPages; page++) {
                const responsePage = await fetch(
                    "http://localhost:3000/discos?page=" + page + "&limit=20"
                );

                const resultPage = await responsePage.json();
                todosDiscos = todosDiscos.concat(resultPage.results);
            }

            setDiscos(todosDiscos);

        } catch (error) {
            console.error("Error:", error);
        }
    };

    const deleteUser = async () => {
        if (window.confirm("Tem a certeza que quer apagar este utilizador?")) {
            try {
                const response = await fetch("http://localhost:3000/users/" + params.id, {
                    method: "DELETE",
                    headers: {
                        "Content-Type": "application/json"
                    },
                });

                if (response.ok) {
                    alert("Utilizador apagado com sucesso!");
                    navigate("/users");
                } else {
                    alert("Erro ao apagar utilizador.");
                }

            } catch (error) {
                console.error("Error:", error);
            }
        }
    };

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
                alert("Avaliação submetida com sucesso!");

                setDiscoId("");
                setNota("");
                setComentario("");
                setData("");

                getUser(params.id);
            } else {
                alert("Erro ao submeter avaliação.");
            }

        } catch (error) {
            console.error("Error:", error);
        }
    };

    useEffect(() => {
        getUser(params.id);
        getDiscos();
    }, [params.id]);

    return (
        <div className="container pt-5 pb-5">

            <h2>User</h2>

            {/* Informação do utilizador */}
            <Card className="mt-4 mb-4">
                <Card.Body>
                    <Card.Title>Informação</Card.Title>

                    <Card.Text>
                        <strong>Nome:</strong> {user.nome}<br />
                        <strong>Email:</strong> {user.email}<br />
                        <strong>Idade:</strong> {user.idade}<br />
                        <strong>Cidade:</strong> {user.cidade}<br />
                        <strong>Ativo:</strong> {user.ativo ? "Sim" : "Não"}
                    </Card.Text>

                    <Button
                        variant="danger"
                        className="me-2"
                        onClick={deleteUser}
                    >
                        Apagar user
                    </Button>

                    <Button
                        variant="outline-primary"
                        onClick={() => navigate("/users")}
                    >
                        Voltar aos users
                    </Button>
                </Card.Body>
            </Card>

            {/* Avaliações do utilizador */}
            <h4 className="mb-3">Avaliações do utilizador</h4>

            <Row xs={1} md={2} className="g-4 mb-4">
                {user.avaliacoes && user.avaliacoes.map((avaliacao, index) => {

                    let disco = discos.find(
                        d => d.id === avaliacao.item_id
                    );

                    return (
                        <Col key={index}>
                            <ReviewCard
                                {...avaliacao}
                                titulo={disco ? disco.titulo : "Álbum não encontrado"}
                            />
                        </Col>
                    );
                })}
            </Row>

            {/* Formulário para nova avaliação */}
            <Card>
                <Card.Body>
                    <Card.Title>Adicionar avaliação</Card.Title>

                    <Form onSubmit={submitReview}>

                        <Form.Group className="mb-3">
                            <Form.Label>ID do álbum</Form.Label>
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
                                as="textarea"
                                rows={3}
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

                        <Button variant="primary" type="submit">
                            Submeter avaliação
                        </Button>

                    </Form>
                </Card.Body>
            </Card>

        </div>
    );
}