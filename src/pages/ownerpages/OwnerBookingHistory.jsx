// BookingHistory.js

import React, { useState, useEffect } from "react";
import axios from "axios";
import "../../styles/ownerstyle/OwnerBookingHistory.css";

const OwnerBookingHistory = () => {
  const [paymentDetails, setPaymentDetails] = useState([]);

  useEffect(() => {
    const fetchPaymentDetails = async () => {
      try {
        const response = await axios.get("http://localhost:8750/api/v1/paymentDetails");
        setPaymentDetails(response.data);
      } catch (error) {
        console.error("Error fetching payment details:", error);
      }
    };

    fetchPaymentDetails();
  }, []);

  return (
    <div className="booking-history">
      <h2>Booking History</h2>
      <table>
        <thead>
          <tr>
            <th>Payment ID</th>
            <th>Booking ID</th>
            <th>Customer ID</th>
            <th>Owner ID</th>
            <th>Vehicle ID</th>
            <th>Vehicle Model</th>
            <th>Price Per Hour</th>
            <th>Total Amount</th>
            <th>Pickup Date</th>
            <th>Dropoff Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {paymentDetails.map((payment) => (
            <tr key={payment.id}>
              <td>{payment.id}</td>
              <td>{payment.bookingId}</td>
              <td>{payment.customerId}</td>
              <td>{payment.ownerId}</td>
              <td>{payment.vehicleId}</td>
              <td>{payment.vehicleModel}</td>
              <td>{payment.pricePerHour}</td>
              <td>{payment.totalAmount}</td>
              <td>{new Date(payment.pickupDate).toLocaleString()}</td>
              <td>{new Date(payment.dropoffDate).toLocaleString()}</td>
              <td>{payment.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OwnerBookingHistory;
