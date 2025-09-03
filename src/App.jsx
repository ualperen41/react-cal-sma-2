import { useEffect, useState } from "react";
import Form from "../components/form";
import api from "../api/axios";
import ListItem from "../components/Listitem";
const App = () => {
  const [todos, setTodos] = useState([]);
  useEffect(() => {
    // ekrana basılacak todo'ları tuttuğumuz state

    //axios ile
    api.get("/todos").then((res) => setTodos(res.data));
  }, []);
  return (
    <>
      <div className="app-container">
        <header>
          <h1>TODO APP</h1>
          <p>Pratik için basit bir CRUD uygulaması</p>
        </header>
        <Form />

        <div>
          {todos.map((todo) => (
            <ListItem key={todo.id} todo={todo} />
          ))}
        </div>
      </div>
    </>
  );
};

export default App;
