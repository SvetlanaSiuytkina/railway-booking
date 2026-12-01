import './LastTickets.css';
import iconWifi from '../../assets/page2/wi-fi.png';
import iconExpress from '../../assets/page2/express.png';
import iconCoffee from '../../assets/page2/coffee.png';

const MOCK_LAST_TICKETS = [
  {
    id: 1,
    fromCity: 'Санкт-Петербург',
    fromStation: 'Курский вокзал',
    toCity: 'Самара',
    toStation: 'Московский вокзал',
    price: 2500,
    features: { wifi: true, express: true, coffee: true },
  },
  {
    id: 2,
    fromCity: 'Москва',
    fromStation: 'Курский вокзал',
    toCity: 'Казань',
    toStation: 'Московский вокзал',
    price: 3500,
    features: { wifi: true, express: true, coffee: true },
  },
  {
    id: 3,
    fromCity: 'Казань',
    fromStation: 'Курский вокзал',
    toCity: 'Нижний Новгород',
    toStation: 'Московский вокзал',
    price: 3800,
    features: { wifi: false, express: true, coffee: true },
  },
];

function LastTickets() {
  const formatPrice = (price) => {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  };

  return (
    <div className="last-tickets">
      <h3 className="last-tickets__title">Последние билеты</h3>
      
      <div className="last-tickets__list">
        {MOCK_LAST_TICKETS.map((ticket) => (
          <div key={ticket.id} className="last-ticket-card">
            <div className="last-ticket-card__top">
              <div className="last-ticket-card__city">
                <span className="last-ticket-card__city-name">{ticket.fromCity}</span>
                <span className="last-ticket-card__station">{ticket.fromStation}</span>
              </div>
              <div className="last-ticket-card__city" style={{ textAlign: 'right' }}>
                <span className="last-ticket-card__city-name">{ticket.toCity}</span>
                <span className="last-ticket-card__station">{ticket.toStation}</span>
              </div>
            </div>

            <div className="last-ticket-card__bottom">
              <div className="last-ticket-card__features">
                {ticket.features.wifi && <img src={iconWifi} alt="Wi-Fi" className="last-ticket-card__feature-icon" />}
                {ticket.features.express && <img src={iconExpress} alt="Экспресс" className="last-ticket-card__feature-icon" />}
                {ticket.features.coffee && <img src={iconCoffee} alt="Кофе" className="last-ticket-card__feature-icon" />}
              </div>

              <div className="last-ticket-card__price-block">
                <span className="last-ticket-card__price-label">от</span>
                <span className="last-ticket-card__price">{formatPrice(ticket.price)}</span>
                <span className="last-ticket-card__currency">₽</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LastTickets;