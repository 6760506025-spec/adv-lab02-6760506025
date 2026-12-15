import { useState } from 'react'

export default function useForm(initialValues, validate, onValid) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})

  const handleChange = ({ target: { name, value } }) => {
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) {
      const completed = await onValid(values)
      if (completed) setValues(initialValues)
    }
  }

  return { values, errors, handleChange, handleSubmit }
}
