import { deck } from '../../data'

export default function Footer() {
  const { footer } = deck.meta

  return (
    <footer
      style={{
        borderTop: 'var(--border-mid)',
        marginTop: '6rem',
        paddingBlock: '2.5rem',
      }}
    >
      <div className="editorial-container">
        <div className="editorial-grid" style={{ alignItems: 'center' }}>
          <div className="col-6">
            <p className="text-caption">{footer.leftLabel}</p>
            <p className="text-caption" style={{ marginTop: '0.25rem' }}>
              {footer.leftDetail}
            </p>
          </div>
          <div className="col-6" style={{ textAlign: 'right' }}>
            <p className="text-caption">{deck.labels.presentation}</p>
            <p
              className="text-caption"
              style={{ marginTop: '0.25rem', color: 'var(--accent-orange)' }}
            >
              {footer.rightDetail}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
