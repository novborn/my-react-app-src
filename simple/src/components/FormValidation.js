import { useState } from "react";

function FormValidation() {

  const [formData, setFormData] = useState({
    name:"",
    email:"",
    phone:""
  });

  const handleChange = ((event)=>{

    const { name, value } = event.target;

    setFormData((prevData)=>({
      ...prevData,
      [name]:value

    }));

  });

  const submitFormHandler = (event) => {
    event.preventDefault();
    console.log(formData);
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 text-center bg-white rounded-lg shadow-md border-2 border-gray-300">

      <h4 className="my-10 text-3xl font-bold text-center text-green-500">
        Tailwind Working
      </h4>

      <form onSubmit={submitFormHandler}>
        <div className="mb-4 mx-auto">
          <input
            type="text"
            name="name"   
            value={formData.name}
            onChange={handleChange}
            className="border-2 border-gray-300 rounded px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Enter your name"
          />
        </div>
        <div className="mb-4 mx-auto">
          <input
            type="email"
            name="email"   
            value={formData.email}
            onChange={handleChange}
            className="border-2 border-gray-300 rounded px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Enter your email"
          />
        </div>
          <div className="mb-4 mx-auto">
          <input
            type="number"
            name="phone"   
            value={formData.phone}
            onChange={handleChange}
            className="border-2 border-gray-300 rounded px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Enter your phone"
          />
        </div>

        <button
          type="submit"
          className="font-bold text-white bg-green-500 px-4 py-2 rounded hover:bg-green-600 transition duration-300"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default FormValidation;