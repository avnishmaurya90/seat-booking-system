import logo from './logo.svg';
import './App.css';
import Header from './components/Header';
import React, { useState } from 'react';

const SEAT_PRICE = 200;
const seatLayout = [
  {
    row: "A",
    seats: [
      { id: "A1", number: 1, status: false, price: SEAT_PRICE },
      { id: "A2", number: 2, status: false, price: SEAT_PRICE },
      { id: "A3", number: 3, status: false, price: SEAT_PRICE },
      { id: "A4", number: 4, status: false, price: SEAT_PRICE },
      { id: "A5", number: 5, status: false, price: SEAT_PRICE }
    ]
  },
  {
    row: "B",
    seats: [
      { id: "B1", number: 1, status: false, price: SEAT_PRICE },
      { id: "B2", number: 2, status: false, price: SEAT_PRICE },
      { id: "B3", number: 3, status: false, price: SEAT_PRICE },
      { id: "B4", number: 4, status: false, price: SEAT_PRICE },
      { id: "B5", number: 5, status: false, price: SEAT_PRICE }
    ]
  },
  {
    row: "C",
    seats: [
      { id: "C1", number: 1, status: false, price: SEAT_PRICE },
      { id: "C2", number: 2, status: false, price: SEAT_PRICE },
      { id: "C3", number: 3, status: false, price: SEAT_PRICE },
      { id: "C4", number: 4, status: false, price: SEAT_PRICE },
      { id: "C5", number: 5, status: false, price: SEAT_PRICE }
    ]
  }
];


function App() {
  const MAX_SEATS = 5;
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [seats, setSeats] = useState(seatLayout);
  const bookedSeat = (id) => {
    setSeats(prevState =>
      prevState.map(row => ({
        ...row,
        seats: row.seats.map(seat =>
          seat.id === id
            ? { ...seat, status: true }
            : seat
        )
      }))
    );
    setSelectedSeats(prevSelected => {    
      if (prevSelected.includes(id)) {
        return prevSelected.filter(id => id !== id);
      }
      if (prevSelected.length >= MAX_SEATS) {
        alert("You can select maximum 5 seats");
        return prevSelected;
      }    
      return [...prevSelected, id];
    });
  };
  // const totalPrice = seats
  //   .flatMap(row => row.seats)
  //   .filter(seat => seat.status)
  //   .reduce((total, seat) => total + seat.price, 0);
  const totalPrice = seats.reduce((total, row) => {
    row.seats.forEach(seat => {
      if (seat.status) {
        total += seat.price
      }
    })
    return total;
  },
    0)
  return (
    <div className="app-wrapper">
      <div className="booking-card">
        <Header />
        <div className="seat-section">
          {
            seats.map((row) => (
              <React.Fragment key={row.row}>
                <div className="row-label">{row.row}</div>
                <div className="seat-row">
                  {row.seats.map((seat) => { 
                    return (
                      <button
                        className={`seat ${seat.status ? 'booked' : 'available'}`}
                        key={`${row.row} ${seat.number}`}
                        disabled={seat.status === 'booked'} onClick={() => bookedSeat(seat.id)}>
                        {seat.number}
                      </button>
                    )

                  })}
                </div>
              </React.Fragment>
            )
            )
          }

        </div>
        <div className="legend">
          <span><i className="dot available"></i>Available</span>
          <span><i className="dot selected"></i>Selected</span>
          <span><i className="dot booked"></i>Booked</span>
        </div>

        <div className="checkout">
          <div className="price">
            <p>Total</p>
            <h3>₹{totalPrice}</h3>
          </div>
          <button className="cta-btn">Proceed</button>
        </div>
      </div>
    </div>

  );
}

export default App;
