import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardBody, CardTitle, CardText, Col, Row, Container } from 'reactstrap';

const ProjectCard = ({ project }) => {
  const { projectId, projectName, description } = project;

  const colors = [
    { background: '#E1F5FE', text: '#0277BD' },
    { background: '#F8BBD0', text: '#C2185B' },
    { background: '#F0F4C3', text: '#827717' },
    { background: '#DCEDC8', text: '#33691E' },
  ];

  const randomColor = colors[Math.floor(Math.random() * colors.length)];

  return (
    <Col lg={3} md={4} sm={12} className="mb-4">
      <Link to={`/project/4/${projectId}`} className="text-decoration-none">
        <Card className="h-100 border-0 shadow project-card" style={{ backgroundColor: randomColor.background }}>
          <CardBody className="d-flex flex-column p-4 text-center">
            <CardTitle tag="h5" className="font-weight-bold text-capitalize mb-3">
              {projectName}
            </CardTitle> 
            <CardText className="flex-grow-1 mb-3 text-dark"> 
              {description}
            </CardText>
            <button className="btn btn-primary btn-sm">
              Learn More
            </button>
          </CardBody>
        </Card>
      </Link>
    </Col>
  );
};

const Index = ({ projects }) => {
  return (
    <Container>
      <Row className="general-widget">
        <Col>
          <h2 className="text-center mb-4">Children Wellbeing and Education</h2>
        </Col>
      </Row>
      <Row>
        {projects.map((project) => (
          <ProjectCard key={project.projectId} project={project} />
        ))}
      </Row>
    </Container>
  );
};

export default Index;
