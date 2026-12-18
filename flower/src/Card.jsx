// The love note that slides in after the flower blooms.
export default function Card({ onClose }) {
  return (
    <section className="card" role="dialog" aria-label="Lhynette" onPointerDown={e => e.stopPropagation()}>
      <button type="button" className="close" aria-label="Close card" onClick={onClose}>
        ×
      </button>
      <h2>To Lhynette,</h2>
      <p>bebi iloveyou, remmember andito lang ako lagi and wag ka mahihiya mag open up ha?</p>
      <p>susupport and i cocomfort kita lagi, sorry minsan and always remmember bebi, iloveyouusomuchh muwahh muwahh</p>
      <svg className="sign" viewBox="0 0 24 22" aria-hidden="true">
        <path d="M12 21 C 4 15 0 11 0 6.5 A 6 6 0 0 1 12 4 A 6 6 0 0 1 24 6.5 C 24 11 20 15 12 21Z" />
      </svg>
    </section>
  )
}
