import Swal from 'sweetalert2'
import 'sweetalert2/dist/sweetalert2.min.css'

const popup = {
  customClass: {
    popup: 'juhen-alert',
    confirmButton: 'btn btn-primary',
    title: 'juhen-alert-title',
    htmlContainer: 'juhen-alert-text',
  },
  buttonsStyling: false,
}

export function showSuccess(title: string, text: string) {
  return Swal.fire({
    ...popup,
    icon: 'success',
    title,
    text,
    confirmButtonText: 'OK',
  })
}

export function showError(title: string, text: string) {
  return Swal.fire({
    ...popup,
    icon: 'error',
    title,
    text,
    confirmButtonText: 'OK',
  })
}
