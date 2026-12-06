import { SERVER_URL } from '../courseOptions'

// uploaded pictures are lost when render restarts, so fall back to the category's picture
function CourseImage({ course, className }) {
  const backup = `${SERVER_URL}/images/course-${course.category.toLowerCase()}.svg`

  const handleError = (e) => {
    if (e.target.src !== backup) e.target.src = backup
  }

  return <img key={course.img_name + course.category} src={`${SERVER_URL}/${course.img_name}`} alt="" className={className} onError={handleError} />
}

export default CourseImage
