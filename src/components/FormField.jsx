import './FormField.css'

function FormField({ label, id, error, hint, children }) {
  return (
    <div className={error ? 'form-field has-error' : 'form-field'}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <p className="form-field-error" id={`${id}-error`}>{error}</p>}
      {!error && hint && <p className="form-field-hint">{hint}</p>}
    </div>
  )
}

export default FormField
