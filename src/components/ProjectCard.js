import { Col } from "react-bootstrap";

export const ProjectCard = ({ title, description, imgUrl, codeUrl }) => {
  return (
    <Col size={12} sm={6} md={4}>
      <div className="proj-imgbx">
        <img src={imgUrl} alt={title} />
        <div className="proj-txtx">
          <h4>{title}</h4>
          <span>{description}</span>
        </div>
      </div>
      {codeUrl && (
        <a className="project-code-link" href={codeUrl} target="_blank" rel="noopener noreferrer" aria-label={`View code for ${title}`}>
          View code
        </a>
      )}
    </Col>
  )
}
