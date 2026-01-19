import { Link } from 'react-router-dom'

export function HallCard({ hall }) {
  return (
    <Link to={`/hall/${hall.id}`} className="card hallCard">
      <div className="hallImageWrap">
        <img className="hallImage" src={hall.imageUrl} alt={hall.name} loading="lazy" />
      </div>
      <div className="hallBody">
        <div className="hallTitleRow">
          <h3 className="hallName">{hall.name}</h3>
          <span className="badge">{hall.capacity} guests</span>
        </div>
        <div className="muted">
          {hall.city} • {hall.address}
        </div>
        <div className="priceRow">
          <div>
            <div className="muted small">Afternoon</div>
            <div className="price">₹{hall.priceAfternoon.toLocaleString()}</div>
          </div>
          <div>
            <div className="muted small">Night</div>
            <div className="price">₹{hall.priceNight.toLocaleString()}</div>
          </div>
        </div>
      </div>
    </Link>
  )
}

