import { useCallback, useEffect, useState } from 'react'
import PageHero from '../components/PageHero'
import SectionTitle from '../components/SectionTitle'
import CourseCard from '../components/CourseCard'
import CourseModal from '../components/CourseModal'
import FilterButton from '../components/FilterButton'
import CourseForm from '../components/CourseForm'
import Cta from '../components/Cta'
import { SERVER_URL, CATEGORIES } from '../courseOptions'
import './Courses.css'

const filters = ['All', ...CATEGORIES]

function Courses() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchText, setSearchText] = useState('')
  const [openCourse, setOpenCourse] = useState(null)
  const [notice, setNotice] = useState(null)

  // pull the course list from the server when the page opens
  useEffect(() => {
    const getCourses = async () => {
      try {
        const response = await fetch(`${SERVER_URL}/api/courses`)
        if (!response.ok) throw new Error(`Server responded with ${response.status}`)
        setCourses(await response.json())
      } catch (error) {
        console.log(error)
        setFailed(true)
      }
      setLoading(false)
    }

    getCourses()
  }, [])

  // a new course goes into state, so the grid updates right away
  const addCourse = (course) => {
    setCourses([...courses, course])
    setSelectedCategory('All')
    setSearchText('')
  }

  // swap in the edited course so the card and popup show the new details
  const updateCourse = (updated) => {
    setCourses(courses.map((course) => (course._id === updated._id ? updated : course)))
    setOpenCourse(updated)
  }

  // take the deleted course out of state and let the user know it worked
  const removeCourse = (deleted) => {
    setCourses(courses.filter((course) => course._id !== deleted._id))
    setOpenCourse(null)
    setNotice(`"${deleted.title}" was deleted from the catalog.`)
  }

  const openDetails = (course) => {
    setNotice(null)
    setOpenCourse(course)
  }

  const closeCourse = useCallback(() => setOpenCourse(null), [])

  const courseImage = (course) => `${SERVER_URL}/${course.img_name}`

  const showingCourses = courses.filter((course) => {
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory
    const matchesSearch = course.title.toLowerCase().includes(searchText.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="courses">
      <PageHero
        eyebrow="Course Catalog"
        title="Learn Money Skills That Last"
        intro="Practical, structured visual modules covering everything you need to build and scale your family budget, pay off liability, and plan long-term investing securely."
      />

      <section className="courses-filter-bar">
        <div className="container">
          <ul className="courses-filter-list">
            {filters.map((category) => (
              <FilterButton
                key={category}
                title={category}
                selected={category === selectedCategory}
                onSelect={() => setSelectedCategory(category)}
              />
            ))}
          </ul>
          <div className="courses-search-box">
            <img src="images/icon-search.svg" alt="" />
            <input
              type="text"
              placeholder="Search courses..."
              aria-label="Search courses"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {loading && (
            <div className="courses-message" role="status">
              <div className="courses-spinner"></div>
              <p>Loading courses... this can take up to a minute while the server wakes up.</p>
            </div>
          )}

          {failed && (
            <p className="courses-message" role="alert">Sorry, the courses could not be loaded. Please try again later.</p>
          )}

          {notice && (
            <div className="courses-notice" role="status">
              <p>{notice}</p>
              <button type="button" onClick={() => setNotice(null)} aria-label="Dismiss message">&times;</button>
            </div>
          )}

          {!loading && !failed && showingCourses.length === 0 && (
            <p className="courses-message">No courses match your search.</p>
          )}

          <div className="courses-grid">
            {showingCourses.map((course) => (
              <CourseCard
                key={course._id}
                title={course.title}
                category={course.category}
                instructor={course.instructor}
                duration={course.duration}
                lessons={course.lessons}
                level={course.level}
                description={course.description}
                image={courseImage(course)}
                onSelect={() => openDetails(course)}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="add-course" className="section border-top">
        <div className="container courses-add">
          <SectionTitle
            eyebrow="Teach With MoneyWise"
            title="Add a Course"
            text="Have a lesson plan that helps people manage money? Share the details below and it will be added to the catalog right away."
          />
          <CourseForm onSaved={addCourse} />
        </div>
      </section>

      <Cta
        eyebrow="Personalized Education Pathway"
        title="Not Sure Where to Start?"
        text="Take our quick 2-minute diagnostic quiz. We will evaluate your current financial literacy stage and match you with the precise learning modules you need next."
        buttonText="Take Our Quiz"
        link="/courses"
        border
      />

      {openCourse && (
        <CourseModal
          course={openCourse}
          image={courseImage(openCourse)}
          onClose={closeCourse}
          onUpdated={updateCourse}
          onDeleted={removeCourse}
        />
      )}
    </div>
  )
}

export default Courses
