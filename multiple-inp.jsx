import { useState } from "react";
import "./App.css";

const App = () => {
  let [data, setData] = useState({
    eid: "",
    title: "",
    desc: "",
    dl: "",
    status: "pending",
  });
  let [arr, setArr] = useState([]);
  let [ind, setIndex] = useState(-1);
  let fun = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
  let add = () => {
    setArr([...arr, data]);
    setData({ eid: "", title: "", desc: "", dl: "", status: "pending" });
  };
  let mc = (ind) => {
    arr[ind].status = "completed";
    setArr([...arr]);
  };
  let edit = (obj, i) => {
    setData(obj);
    setIndex(i);
  };
  let upd = () => {
    arr[ind] = data;
    setArr([...arr]);
    setData({ eid: "", title: "", desc: "", dl: "", status: "pending" });
    setIndex(-1);
  };
  let del = (i) => {
    arr.splice(i, 1);
    setArr([...arr]);
  };
  return (
    <div>
      <div className="form">
        <select name="eid" value={data.eid} onChange={fun}>
          <option value="" disabled>
            ---select eid---
          </option>
          <option value="e101">e101-naveen</option>
          <option value="e102">e102-naresh</option>
          <option value="e103">e103-kusuma</option>
          <option value="e104">e104-kamala</option>
        </select>

        <input
          type="text"
          placeholder="Enter Title"
          name="title"
          onChange={fun}
          value={data.title}
        />
        <textarea
          name="desc"
          onChange={fun}
          value={data.desc}
          placeholder="Enter desc"
        ></textarea>
        <input type="date" value={data.dl} name="dl" onChange={fun} />
        {ind == -1 ? (
          <button onClick={add}>Add Task</button>
        ) : (
          <button onClick={upd}>update</button>
        )}
      </div>

      {arr.length > 0 && (
        <table border={1} >
          <tr>
            <th>SNO</th>
            <th>Eid</th>
            <th> Title</th>
            <th>Desc</th>
            <th>End date</th>
            <th>Status</th>
          </tr>
          {arr.map((obj, ind) => {
            return (
              <tr>
                <td>{ind + 1}</td>
                <td>{obj.eid}</td>
                <td>{obj.title}</td>
                <td>{obj.desc}</td>
                <td>{obj.dl}</td>
                <td>{obj.status}</td>

                {obj.status == "pending" && (
                  <>
                    {" "}
                    <td>
                      <button onClick={() => edit(obj, ind)}>edit</button>
                    </td>
                    <td>
                      <button onClick={() => del(ind)}>Delete</button>
                    </td>
                    <td>
                      <button onClick={() => mc(ind)}>Completed</button>
                    </td>
                  </>
                )}
              </tr>
            );
          })}
        </table>
      )}
    </div>
  );
};

export default App;
