import "./App.css";
import { useState, useEffect } from "react";
import Datatable from "./components/DataTable"


import "./styles.css";


function App() {

  const [tabledata, setTabledata] = useState([]);

  useEffect(() => {

    const tabledata = [
      { name: "John Doe", age: 30, email: "john.doe@example.com" },
      { name: "Alice Johnson", age: 28, email: "alice.johnson@example.com" },
      { name: "Bob Martinez", age: 34, email: "bob.martinez@example.com" },
      { name: "Carla Gomez", age: 22, email: "carla.gomez@example.com" },
      { name: "Daniel Kim", age: 41, email: "daniel.kim@example.com" },
      { name: "Eve Zhang", age: 29, email: "eve.zhang@example.com" },
      { name: "Frank O'Neil", age: 37, email: "frank.oneil@example.com" },
      { name: "Grace Lee", age: 26, email: "grace.lee@example.com" },
      { name: "Hiro Tanaka", age: 31, email: "hiro.tanaka@example.com" },
      { name: "Ivy Patel", age: 24, email: "ivy.patel@example.com" },
       { name: "John Doe", age: 30, email: "john.doe@example.com" },
      { name: "Alice Johnson", age: 28, email: "alice.johnson@example.com" },
      { name: "Bob Martinez", age: 34, email: "bob.martinez@example.com" },
      { name: "Carla Gomez", age: 22, email: "carla.gomez@example.com" },
      { name: "Daniel Kim", age: 41, email: "daniel.kim@example.com" },
      { name: "Eve Zhang", age: 29, email: "eve.zhang@example.com" },
      { name: "Frank O'Neil", age: 37, email: "frank.oneil@example.com" },
      { name: "Grace Lee", age: 26, email: "grace.lee@example.com" },
      { name: "Hiro Tanaka", age: 31, email: "hiro.tanaka@example.com" },
      { name: "Ivy Patel", age: 24, email: "ivy.patel@example.com" },
      
    ];

    setTabledata(tabledata);

  }, [])



  return (
    <>

    <div className="container">
    
      <Datatable gettabledata={tabledata} />
    
    </div>


    </>
  );
}

export default App;