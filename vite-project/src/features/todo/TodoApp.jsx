import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTodo, toggleTodo, deleteTodo, updateTodo } from './todoSlice';
import { Container, Row, Col, Form, Button, ListGroup, InputGroup, Card, Badge } from "react-bootstrap";


export function TodoApp() {
  const [text, setText] = useState('');
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');

  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (text.trim() === '') return;
    dispatch(addTodo(text));
    setText('');
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card className="shadow-lg">
            <Card.Body>
              <h2 className="text-center mb-4 fw-bold text-primary">📝 Todo List</h2>

              {/* Input Section */}
              <InputGroup className="mb-4">
                <Form.Control
                  type="text"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Add a new task"
                  className="py-3 fs-5"
                />
                <Button variant="primary" onClick={handleAdd}>
                  Add
                </Button>
              </InputGroup>

              {/* Todo List */}
              {todos.length === 0 ? (
                <p className="text-center text-muted">No todos yet. Add something! 🚀</p>
              ) : (
                <ListGroup variant="flush">
                  {todos.map((todo) => (
                    <ListGroup.Item
                      key={todo.id}
                      className={`d-flex justify-content-between align-items-center py-3 ${
                        todo.completed ? 'bg-light' : ''
                      }`}
                    >
                      {editId === todo.id ? (
                        <InputGroup>
                          <Form.Control
                            type="text"
                            size="lg"
                            value={editText}
                            onChange={(e) => setEditText(e.target.value)}
                            className="fs-5"
                          />
                          <Button
                            variant="success"
                            onClick={() => {
                              dispatch(updateTodo({ id: todo.id, newText: editText }));
                              setEditId(null);
                              setEditText('');
                            }}
                          >
                            ✅
                          </Button>
                          <Button variant="secondary" onClick={() => setEditId(null)}>
                            ❌
                          </Button>
                        </InputGroup>
                      ) : (
                        <>
                          <div
                            onClick={() => dispatch(toggleTodo(todo.id))}
                            style={{
                              textDecoration: todo.completed ? 'line-through' : 'none',
                              cursor: 'pointer',
                              flexGrow: 1,
                            }}
                            className="text-wrap fs-5"
                          >
                            {todo.text}{' '}
                            {todo.completed && (
                              <Badge bg="success" className="ms-2">
                                Done
                              </Badge>
                            )}
                          </div>
                          <div>
                            <Button
                              variant="outline-warning"
                              size="sm"
                              className="me-2"
                              onClick={() => {
                                setEditId(todo.id);
                                setEditText(todo.text);
                              }}
                            >
                              ✏️
                            </Button>
                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={() => dispatch(deleteTodo(todo.id))}
                            >
                              🗑️
                            </Button>
                          </div>
                        </>
                      )}
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
