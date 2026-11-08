import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'

function prepareCloneForPdf(clonedElement, doc) {
  clonedElement.style.width = `${Math.max(clonedElement.scrollWidth, 800)}px`
  clonedElement.style.maxWidth = 'none'
  clonedElement.style.overflow = 'visible'
  clonedElement.style.boxShadow = 'none'

  clonedElement.querySelectorAll('*').forEach((node) => {
    if (!(node instanceof HTMLElement)) return
    node.style.overflow = 'visible'
    node.style.textOverflow = 'clip'
    node.style.whiteSpace = 'normal'
    node.style.wordBreak = 'break-word'
    node.style.overflowWrap = 'anywhere'
  })

  clonedElement.querySelectorAll('.avv-form-grid').forEach((grid) => {
    if (grid instanceof HTMLElement) {
      grid.style.gridTemplateColumns = '1fr'
    }
  })

  clonedElement.querySelectorAll('.avv-form-group.full-width').forEach((group) => {
    if (group instanceof HTMLElement) {
      group.style.gridColumn = 'span 1'
    }
  })

  clonedElement.querySelectorAll('input').forEach((input) => {
    if (!(input instanceof HTMLInputElement)) return
    if (input.type === 'checkbox' || input.type === 'hidden') return

    const valueBox = doc.createElement('div')
    valueBox.textContent = input.value || '—'
    valueBox.setAttribute(
      'style',
      [
        'padding:0.6rem',
        'border:1px solid #cbd5e1',
        'border-radius:6px',
        'font-size:0.95rem',
        'line-height:1.4',
        'color:#334155',
        'background:#f8fafc',
        'min-height:1.5rem',
        'white-space:normal',
        'word-break:break-word',
        'overflow:visible',
      ].join(';')
    )
    input.replaceWith(valueBox)
  })
}

export async function createAvvPdfDataUrl(element) {
  const exportWidth = Math.max(element.scrollWidth, element.offsetWidth, 800)

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#ffffff',
    logging: false,
    width: exportWidth,
    windowWidth: exportWidth,
    scrollX: 0,
    scrollY: 0,
    onclone: (_document, clonedElement) => {
      prepareCloneForPdf(clonedElement, _document)
    },
  })

  const imageData = canvas.toDataURL('image/jpeg', 0.92)
  const pdf = new jsPDF('p', 'mm', 'a4')
  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()
  const margin = 8
  const usableWidth = pageWidth - margin * 2
  const imageWidth = usableWidth
  const imageHeight = (canvas.height * imageWidth) / canvas.width

  let heightLeft = imageHeight
  let position = margin

  pdf.addImage(imageData, 'JPEG', margin, position, imageWidth, imageHeight)
  heightLeft -= pageHeight - margin * 2

  while (heightLeft > 0) {
    position = margin - (imageHeight - heightLeft)
    pdf.addPage()
    pdf.addImage(imageData, 'JPEG', margin, position, imageWidth, imageHeight)
    heightLeft -= pageHeight - margin * 2
  }

  return pdf.output('datauristring')
}

export function sanitizePdfFilename(companyName) {
  const safeName = (companyName || 'Auftraggeber')
    .replace(/[^\w\-äöüÄÖÜß]+/gi, '_')
    .replace(/_+/g, '_')
    .replace(/^_|_$/g, '')
    .slice(0, 60)

  return `AVV_${safeName || 'Auftraggeber'}_unterzeichnet.pdf`
}
