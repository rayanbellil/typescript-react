import React from 'react';

// Define a type (or interface) for the component props
interface GreetingProps {
  name: string;
}

// Type the functional component using React.FC (Functional Component)
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
