import { showSuccess, showError } from './message'
export const copyToClipboard = (text: string) => {
  navigator.clipboard
    .writeText(text)
    .then(() => {
      showSuccess('Copied to clipboard')
    })
    .catch(() => {
      showError('Failed to copy to clipboard')
    })
}
