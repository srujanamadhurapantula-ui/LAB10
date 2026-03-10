import { useState } from "react";
import styled from "styled-components";

function StudentRegistration() {
    const [student, setStudent] = useState({
        sno: "",
        sname: "",
        sdept: ""
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        setStudent({ ...student, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // ✅ Corrected validation condition
        if (!student.sno || !student.sname || !student.sdept) {
            setError("All fields are required");
            return;
        }

        setError("");
        alert("Student Registered Successfully");
        console.log(student);

        // ✅ Clear form after successful registration
        setStudent({ sno: "", sname: "", sdept: "" });
    };

    return (
        <Page>
            <Form onSubmit={handleSubmit}>
                <Title>Student Registration</Title>

                {error && <Error>{error}</Error>}

                <Input
                    type="number"
                    name="sno"
                    placeholder="Student Number"
                    value={student.sno}
                    onChange={handleChange}
                />

                <Input
                    type="text"
                    name="sname"
                    placeholder="Student Name"
                    value={student.sname}
                    onChange={handleChange}
                />

                <Select name="sdept" value={student.sdept} onChange={handleChange}>
                    <option value="">Select Department</option>
                    <option value="CSE">CSE</option>
                    <option value="ECE">ECE</option>
                    <option value="EEE">EEE</option>
                    <option value="IT">IT</option>
                </Select>

                <Button type="submit">Register</Button>
            </Form>
        </Page>
    );
}

export default StudentRegistration;

/* ===== Internal CSS using styled-components ===== */

const Page = styled.div`
  min-height: 100vh;
  min-width: 100vw;
  background: #b817a8;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Form = styled.form`
  background: yellow;
  padding: 30px;
  width: 400px;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(247, 68, 8, 0.92);
`;

const Title = styled.h2`
  text-align: center;
  margin-bottom: 20px;
`;

const Error = styled.p`
  color: red;
  text-align: center;
  margin-bottom: 10px;
`;

const Input = styled.input`
  width: 100%;
  padding: 10px;
  margin-bottom: 12px;
`;

const Select = styled.select`
  width: 100%;
  padding: 10px;
  margin-bottom: 15px;
`;

const Button = styled.button`
  width: 100%;
  padding: 10px;
  background: #b817a8;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
`;
