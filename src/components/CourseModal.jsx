import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import CheckList from './CheckList'
import CourseImage from './CourseImage'
import CourseForm from './CourseForm'
import { SERVER_URL } from '../courseOptions'
import './CourseModal.css'

// shows a course's details, and lets the user edit or delete it
function CourseModal({ course, onClose, onUpdated, onDeleted }) {
  const [mode, setMode] = useState('view')
  const [message, setMessage] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const closeButton = useRef(null)
  const box = useRef(null)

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

  // switch views and start back at the top of the box
  const changeMode = (newMode) => {
    setMode(newMode)
    box.current.scrollTop = 0
  }

  const handleSaved = (updatedCourse) => {
    onUpdated(updatedCourse)
    setMessage({ type: 'success', text: 'Your changes were saved.' })
    changeMode('view')
  }

  const handleDelete = async () => {
    setDeleting(true)
    setMessage(null)

    try {
      const response = await fetch(`${SERVER_URL}/api/courses/${course._id}`, { method: 'DELETE' })
      const result = await response.json()

      if (response.status === 200 && result.success) {
        onDeleted(result.course)
        return
      }
      setMessage({ type: 'error', text: `The server could not delete the course: ${result.message}` })
    } catch (error) {
      console.log(error)
      setMessage({ type: 'error', text: 'Sorry, the course could not be deleted. Please try again.' })
    }

    setDeleting(false)
  }

  return (
    <div className="course-modal" onClick={handleBackdropClick}>
      <div className="course-modal-box" role="dialog" aria-modal="true" aria-labelledby="course-modal-title" ref={box}>
        <button type="button" className="course-modal-close" onClick={onClose} ref={closeButton} aria-label="Close course details">
          <svg viewBox="0 0 24 24" aria-hidden="true"><line x1="6" y1="6" x2="18" y2="18" /><line x1="18" y1="6" x2="6" y2="18" /></svg>
        </button>

        {mode === 'edit' ? (
          <div className="course-modal-body">
            <p className="eyebrow">Edit Course</p>
            <h2 id="course-modal-title">{course.title}</h2>
            <p className="course-modal-instructor">Update the details below. Changes are saved to the server.</p>
            <div className="course-modal-form">
              <CourseForm course={course} onSaved={handleSaved} onCancel={() => changeMode('view')} />
            </div>
          </div>
        ) : (
          <>
            <CourseImage course={course} className="course-modal-image" />

            <div className="course-modal-body">
              {message && (
                <p className={`course-modal-message ${message.type}`} role={message.type === 'error' ? 'alert' : 'status'}>
                  {message.text}
                </p>
              )}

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

              {mode === 'delete' ? (
                <div className="course-modal-confirm" role="alertdialog" aria-labelledby="course-modal-confirm-text">
                  <p id="course-modal-confirm-text">Delete "{course.title}"? This removes it from the catalog for everyone.</p>
                  <div className="course-modal-manage-buttons">
                    <button type="button" className="course-modal-delete-button" onClick={handleDelete} disabled={deleting}>
                      {deleting ? 'Deleting...' : 'Yes, Delete'}
                    </button>
                    <button type="button" className="course-modal-text-button" onClick={() => changeMode('view')} disabled={deleting}>
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="course-modal-manage">
                  <p>Manage this course</p>
                  <div className="course-modal-manage-buttons">
                    <button type="button" className="course-modal-text-button" onClick={() => { setMessage(null); changeMode('edit') }}>
                      Edit Course
                    </button>
                    <button type="button" className="course-modal-text-button danger" onClick={() => { setMessage(null); setMode('delete') }}>
                      Delete Course
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default CourseModal
