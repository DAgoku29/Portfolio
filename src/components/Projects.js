import { Container, Row, Col } from "react-bootstrap";
import { ProjectCard } from "./ProjectCard";
import projImg3 from "../assets/img/project-img3.png";
import colorSharp2 from "../assets/img/color-sharp2.png";
import 'animate.css';
import TrackVisibility from 'react-on-screen';
import modenx from "../assets/img/modenX.png";
import Bb from "../assets/img/Block Breaker.jpg";
import numguess from "../assets/img/Numberguessing.jpg";
import flutter from "../assets/img/Flutter.jpg";
import task from "../assets/img/TaskScheduler.png";

export const Projects = () => {

  const projects = [
    {
      title: "modenX",
      description: "Customer shopping Experience Enhancement",
      imgUrl: modenx,
    },
    {
      title: "Block Breaker",
      description: "Game",
      imgUrl: Bb,
    },
    {
      title: "Number Wizard Game",
      description: "Number guessing game",
      imgUrl: numguess,
    },
    {
      title: "Flutter App",
      description: " App Design & Development",
      imgUrl: flutter,
    },
    {
      title: "Task Scheduler",
      description: "Organize your tasks efficiently",
      imgUrl: task,
      codeUrl: "https://github.com/DAgoku29/task_scheduler",
    },
    {
      title: "New Project Coming soon...",
      description: "Design & Development",
      imgUrl: projImg3,
    },
  ];

  return (
    <section className="project" id="projects">
      <Container>
        <Row>
          <Col size={12}>
            <TrackVisibility>
              {({ isVisible }) =>
                <div className={isVisible ? "animate__animated animate__fadeIn" : ""}>
                  <h2>Projects</h2>
                  <p>Here are some of the projects I’ve worked on, showcasing my skills in web development, mobile applications, and software development. Each project reflects my focus on building practical solutions, writing clean code, and creating user-friendly experiences.</p>
                  <Row className={isVisible ? "animate__animated animate__slideInUp" : ""}>
                    {projects.map((project) => (
                      <ProjectCard key={project.title} {...project} />
                    ))}
                  </Row>
                </div>}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
      <img className="background-image-right" src={colorSharp2} alt="Background" />
    </section>
  )
}
