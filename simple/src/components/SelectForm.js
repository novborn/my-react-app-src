
import { useState } from "react";

function SelectForm() {
  const [selectedOption, setSelectedOption] = useState("");

    const handleSeletForm = ((event)=>{

        if(event.target.value === ""){
            alert("Please select a course");
        }

        setSelectedOption(event.target.value);

    })


  
  return (
   <>
   <select onChange={handleSeletForm}>
        <option value="">Select Course</option>
        <option value="MBA">MBA</option>
        <option value="MCA">MCA</option>
        <option value="BCA">BCA</option>
        <option value="BBA">BBA</option>
   </select>

    <h4>Selected Course: {selectedOption}</h4>
   
   </>
  );
}

export default SelectForm;