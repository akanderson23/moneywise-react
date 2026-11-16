import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import CheckList from './CheckList'
import './CourseModal.css'

function CourseModal({ course, image, onClose }) {
  const closeButton = useRef(null)

  // close with the escape key and stop the page behind from scrolling
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    closeButton.current.focus()

    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  // clicking the dark area outside the box closes it
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <div className="course-modal" onClick={handleBackdropClick}>
      <div className="course-modal-box" role="dialog" aria-modal="true" aria-labelledby="course-modal-title">
        <button type="button" className="course-modal-close" onClick={onClose} ref={closeButton} aria-label="Close course details">
          <svg viewBox="0 0 24 24" aria-hidden="true"><line x1="6" y1="6" x2="18" y2="18" /><line x1="18" y1="6" x2="6" y2="18" /></svg>
        </button>

        <img src={image} alt="" className="course-modal-image" />

        <div className="course-modal-body">
          <div className="course-modal-top">
            <p className="eyebrow">{course.category}</p>
            <span className="course-modal-level">{course.level}</span>
          </div>
          <h2 id="course-modal-title">{course.title}</h2>
          <p className="course-modal-instructor">Instructor: {course.instructor}</p>
          <p className="course-modal-description">{course.description}</p>

          <div className="course-modal-meta">
            <span><img src="images/icon-clock.svg" alt="" />{course.duration}</span>
            <span><img src="images/icon-book-open.svg" alt="" />{course.lessons} Lessons</span>
          </div>

          <h3>What's Included</h3>
          <CheckList
            items={[
              `${course.lessons} short video lessons`,
              'Downloadable worksheets and templates',
              'Certificate of completion',
            ]}
          />

          <div className="course-modal-buttons">
            <Link to="/pricing" className="btn btn-navy">Enroll Free</Link>
            <button type="button" className="btn btn-outline-dark" onClick={onClose}>Keep Browsing</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CourseModal
