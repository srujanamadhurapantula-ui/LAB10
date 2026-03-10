import React from 'react';
import StudentRegistration from './components/StudentRegistration';
import UncontrolledForm from './UncontrolledForm';

function App() {
  return (
    <div className="p-4 font-sans max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-center">Experiment 4</h1>

      <div className="flex flex-col gap-12 items-center">
        <div className="w-full">
          <h3 className="text-xl font-bold mb-4 border-b pb-2">
            Styled Components Registration Form
          </h3>
          <StudentRegistration />
        </div>

        <div className="w-full">
          <h3 className="text-xl font-bold mb-4 border-b pb-2">
            Uncontrolled Components
          </h3>
          <UncontrolledForm />
        </div>
      </div>
    </div>
  );
}

export default App;