import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBooks, sortBooks } from "./Slice";

function App() {
  const dispatch = useDispatch();
  const { loading, error, list, sortBy, order } = useSelector(
    (state) => state.books
  );

  useEffect(() => {
    dispatch(fetchBooks());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <select
        onChange={(e) =>
          dispatch(sortBooks({ field: e.target.value, order }))
        }
      >
        <option value="title">Title</option>
        <option value="author">Author</option>
        <option value="publisher">Publisher</option>
      </select>

      <select
        onChange={(e) =>
          dispatch(sortBooks({ field: sortBy, order: e.target.value }))
        }
      >
        <option value="asc">Ascending</option>
        <option value="desc">Descending</option>
      </select>

      <table border="1" style={{ marginTop: "20px", width: "100%" }}>
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Publisher</th>
          </tr>
        </thead>
        <tbody>
          {list.map((book, i) => (
            <tr key={i}>
              <td>{book.title}</td>
              <td>{book.author_name?.[0]}</td>
              <td>{book.publisher?.[0]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
