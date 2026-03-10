import { useRef } from "react";

function UncontrolledForm() {
    const name = useRef();
    const handleSubmit = () => {
        alert("Given name value is: " + name.current.value);
    };
    return (
        <div>
            <h3>Uncontrolled Component</h3>
            <input type="text" ref={name} className="border border-gray-400 p-2 rounded mr-2" />
            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={handleSubmit}>Click</button>

        </div>
    );
}

export default UncontrolledForm;
