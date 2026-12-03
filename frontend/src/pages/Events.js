import React, { useState, useEffect } from "react";
import CardGroup from "react-bootstrap/CardGroup";
import Row from "react-bootstrap/Row";
import Button from "react-bootstrap/Button";

import EventCard from "../components/EventCard";

export default function App() {

  let [events, setEvents] = useState([]);
  let [page, setPage] = useState(1);
  let [totalPages, setTotalPages] = useState(1);

  const getEvents = async () => {
      try {
          const response = await fetch(
              "http://localhost:3000/discos?page=" + page + "&limit=20",
              {
                  method: "GET",
                  headers: {
                      "Content-Type": "application/json"
                  },
              }
          );

          const data = await response.json();

          setEvents(data.results);
          setTotalPages(data.totalPages);

      } catch (error) {
          console.error("Error:", error);
      }
  };

  useEffect(() => {
      getEvents();
  }, [page]);

  return (
      <div className="container pt-5 pb-5">

          <h2>Álbuns</h2>

          <p>
              Página {page} de {totalPages}
          </p>

          <CardGroup>
              <Row xs={1} md={2} className="d-flex justify-content-around">
                  {events.map((event) => {
                      return (
                          <EventCard
                              key={event._id}
                              {...event}
                          />
                      );
                  })}
              </Row>
          </CardGroup>

          <div className="d-flex justify-content-between mt-4">

              <Button
                  variant="outline-primary"
                  disabled={page === 1}
                  onClick={() => setPage(page - 1)}
              >
                  Página anterior
              </Button>

              <Button
                  variant="outline-primary"
                  disabled={page === totalPages}
                  onClick={() => setPage(page + 1)}
              >
                  Próxima página
              </Button>

          </div>

      </div>
  );
}