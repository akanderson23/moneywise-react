import { useState } from 'react'
import FormField from './FormField'
import { SERVER_URL, CATEGORIES, LEVELS } from '../courseOptions'
import './CourseForm.css'

const emptyCourse = {
  title: '',
  category: '',
  instructor: '',
  level: '',
  duration: '',
  lessons: '',
  description: '',
}

// only the fields the form edits (the server sets _id and img_name)
const formValues = (course) => ({
  title: course.title,
  category: course.category,
  instructor: course.instructor,
  level: course.level,
  duration: course.duration,
  lessons: String(course.lessons),
  description: course.description,
})

// same rules as the joi schema on the server
const validate = (course) => {
  const errors = {}
  const title = course.title.trim()
  const instructor = course.instructor.trim()
  const description = course.description.trim()
  const lessons = Number(course.lessons)

  if (title.length < 3 || title.length > 60) errors.title = 'Title must be 3 to 60 characters.'
  if (!CATEGORIES.includes(course.category)) errors.category = 'Choose a category.'
  if (instructor.length < 3 || instructor.length > 60) errors.instructor = 'Instructor must be 3 to 60 characters.'
  if (!LEVELS.includes(course.level)) errors.level = 'Choose a level.'
  if (!/^\d{1,2}h [0-5]\dm$/.test(course.duration.trim())) errors.duration = 'Use hours and minutes, like 2h 30m.'
  if (course.lessons === '' || !Number.isInteger(lessons) || lessons < 1 || lessons > 50) errors.lessons = 'Lessons must be a whole number from 1 to 50.'
  if (description.length < 10 || description.length > 200) errors.description = 'Description must be 10 to 200 characters.'

  return errors
}

// adds a new course, or edits one when a course is passed in
function CourseForm({ course: editing, onSaved, onCancel }) {
  const [course, setCourse] = useState(editing ? formValues(editing) : emptyCourse)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)
  const [sending, setSending] = useState(false)

  // the add form and an edit form can be on the page together, so ids need a prefix
  const idPrefix = editing ? `edit-${editing._id}` : 'add'

  // update one field and clear its error while the user fixes it
  const handleChange = (e) => {
    const { name, value } = e.target
    setCourse({ ...course, [name]: value })
    setErrors({ ...errors, [name]: undefined })
    setStatus(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = validate(course)
    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) {
      setStatus({ type: 'error', text: 'Please fix the highlighted fields.' })
      return
    }

    setSending(true)
    setStatus({ type: 'sending', text: editing ? 'Saving your changes...' : 'Adding your course...' })

    try {
      const response = await fetch(editing ? `${SERVER_URL}/api/courses/${editing._id}` : `${SERVER_URL}/api/courses`, {
        method: editing ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...course, lessons: Number(course.lessons) }),
      })
      const result = await response.json()

      if (response.status === 200 && result.success) {
        onSaved(result.course)
        if (!editing) {
          setCourse(emptyCourse)
          setStatus({ type: 'success', text: `"${result.course.title}" was added to the catalog above.` })
        }
      } else {
        setStatus({ type: 'error', text: `The server could not save the course: ${result.message}` })
      }
    } catch (error) {
      console.log(error)
      setStatus({ type: 'error', text: 'Sorry, the course could not be saved. Please try again.' })
    }

    setSending(false)
  }

  // connects each input to its label and error message
  const fieldProps = (name) => ({
    id: `${idPrefix}-${name}`,
    name,
    value: course[name],
    onChange: handleChange,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${idPrefix}-${name}-error` : undefined,
  })

  return (
    <form className={editing ? 'course-form editing' : 'course-form card'} onSubmit={handleSubmit} noValidate>
      <div className="course-form-grid">
        <FormField label="Course Title" id={`${idPrefix}-title`} error={errors.title}>
          <input type="text" placeholder="Saving for a Home" {...fieldProps('title')} />
        </FormField>
        <FormField label="Instructor" id={`${idPrefix}-instructor`} error={errors.instructor}>
          <input type="text" placeholder="Jane Doe, CFP" {...fieldProps('instructor')} />
        </FormField>
        <FormField label="Category" id={`${idPrefix}-category`} error={errors.category}>
          <select {...fieldProps('category')}>
            <option value="" disabled>Choose a category</option>
            {CATEGORIES.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </FormField>
        <FormField label="Level" id={`${idPrefix}-level`} error={errors.level}>
          <select {...fieldProps('level')}>
            <option value="" disabled>Choose a level</option>
            {LEVELS.map((level) => (
              <option key={level}>{level}</option>
            ))}
          </select>
        </FormField>
        <FormField label="Course Length" id={`${idPrefix}-duration`} error={errors.duration} hint="Hours and minutes, like 2h 30m">
          <input type="text" placeholder="2h 30m" {...fieldProps('duration')} />
        </FormField>
        <FormField label="Number of Lessons" id={`${idPrefix}-lessons`} error={errors.lessons} hint="From 1 to 50">
          <input type="number" min="1" max="50" step="1" placeholder="12" {...fieldProps('lessons')} />
        </FormField>
      </div>

      <FormField
        label="Description"
        id={`${idPrefix}-description`}
        error={errors.description}
        hint={`${course.description.trim().length} / 200 characters`}
      >
        <textarea placeholder="What will learners be able to do after this course?" {...fieldProps('description')}></textarea>
      </FormField>

      <div className="course-form-bottom">
        <button type="submit" className={editing ? 'btn btn-navy' : 'btn btn-gold'} disabled={sending}>
          {sending ? 'Saving...' : editing ? 'Save Changes' : 'Add Course'}
        </button>
        {onCancel && (
          <button type="button" className="btn btn-outline-dark" onClick={onCancel} disabled={sending}>Cancel</button>
        )}
        {status && (
          <p className={`course-form-status ${status.type}`} role={status.type === 'error' ? 'alert' : 'status'}>
            {status.text}
          </p>
        )}
      </div>
    </form>
  )
}

export default CourseForm
