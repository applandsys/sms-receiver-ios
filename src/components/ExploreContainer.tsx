import './ExploreContainer.css';
import React from "react";

type ContainerProps = object

const ExploreContainer: React.FC<ContainerProps> = () => {
  return (
    <div id="container">
      <strong>Premier Bank</strong>
      <p>Login</p>
    </div>
  );
};

export default ExploreContainer;
