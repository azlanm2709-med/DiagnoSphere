import './Toast.css'

const Toast = ({ type = 'success', message, onClose }) => {
  return (
    <div className={`toast toast-${type}`} role="status" aria-live="polite">
      <div>{message}</div>
      <button type="button" onClick={onClose} aria-label="Close notification">
        ×
      </button>
    </div>
  )
}

export default Toast
