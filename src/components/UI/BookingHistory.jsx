import React, { useState, useEffect, Fragment } from "react";
import axios from "axios";
import "../../styles/BookingHistory.css";

const BookingHistory = () => {
    const [paymentDetails, setPaymentDetails] = useState([]);
    const [userEmail, setUserEmail] = useState(""); // State to store user email
    const [authenticated, setAuthenticated] = useState(false); // State to check authentication status

    useEffect(() => {
        // Function to fetch user details if token exists
        const fetchUserDetails = async () => {
            const token = localStorage.getItem("token"); // Assuming token is stored in localStorage
            if (token) {
                try {
                    const response = await axios.get("http://localhost:4000/api/v1/users/customerProfile", {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    });
                    setUserEmail(response.data.emailId); // Set user email from response
                    setAuthenticated(true); // Set authenticated state to true
                } catch (error) {
                    console.error("Error fetching user details:", error);
                    setAuthenticated(false); // Set authenticated state to false if error occurs
                }
            }
        };

        fetchUserDetails(); // Fetch user details on component mount
    }, []);

    useEffect(() => {
        // Function to fetch booking history if user is authenticated
        const fetchBookingHistory = async () => {
            if (authenticated) {
                try {
                    const response = await axios.get(`http://localhost:8750/api/v1/payment-details/booking-history/${userEmail}`);
                    setPaymentDetails(response.data); // Set payment details fetched from API
                } catch (error) {
                    console.error("Error fetching booking history:", error);
                }
            }
        };

        fetchBookingHistory();
    }, [authenticated, userEmail]);

    return (
        <Fragment>
            <br /><hr />
            <div className="head"><h2>Booking History</h2></div><hr />
            <div className="booking-history">
                {paymentDetails.length > 0 ? (
                    <table>
                        <thead>
                            <tr>
                                <th>Payment ID</th>
                                <th>Booking ID</th>
                                <th>Customer ID</th>
                                {/* <th>Owner ID</th> */}
                                <th>Vehicle ID</th>
                                <th>Vehicle Model</th>
                                <th>Price Per Hour</th>
                                <th>Total Amount Paid</th>
                                <th>Pickup Date</th>
                                <th>Dropoff Date</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paymentDetails.map((payment) => (
                                <tr key={payment.id} className="payment-row">
                                    <td>{payment.paymentId} {console.log(payment.paymentId)}</td>
                                    <td>{payment.bookingId}</td>
                                    <td>{payment.customerId}</td>
                                    {/* <td>{payment.ownerId}</td> */}
                                    <td>{payment.vehicleId}</td>
                                    <td>{payment.vehicleModel}</td>
                                    <td>{payment.pricePerHour}</td>
                                    <td>{payment.totalAmountPaid}</td>
                                    <td>{new Date(payment.pickupDate).toLocaleString()}</td>
                                    <td>{new Date(payment.dropoffDate).toLocaleString()}</td>
                                    <td>{payment.paymentStatus}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <p>No entries found in booking history.</p>
                )}
            </div>
        </Fragment>
    );
};

export default BookingHistory;
