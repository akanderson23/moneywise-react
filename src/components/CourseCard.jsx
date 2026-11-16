import './CourseCard.css'

function CourseCard({ title, category, instructor, duration, lessons, level, description, image, onSelect }) {
  return (
    <div className="course-card">
      <button type="button" className="course-card-image-button" onClick={onSelect} tabIndex={-1} aria-hidden="true">
        <img src={image} alt="" className="course-card-image" />
      </button>
      <div className="course-card-info">
        <div className="course-card-top">
          <p className="course-card-category">{category}</p>
          <span className="course-card-level">{level}</span>
        </div>
        <h3><button type="button" onClick={onSelect}>{title}</button></h3>
        <p className="course-card-instructor">Instructor: {instructor}</p>
        <p className="course-card-description">{description}</p>
        <div className="course-card-meta">
          <span><img src="images/icon-clock.svg" alt="" />{duration}</span>
          <span><img src="images/icon-book-open.svg" alt="" />{lessons} Lessons</span>
        </div>
        <button type="button" className="btn btn-navy btn-full" onClick={onSelect}>View Details</button>
      </div>
    </div>
  )
}

export default CourseCard
