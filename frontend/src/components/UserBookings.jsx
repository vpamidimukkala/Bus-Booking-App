import {useState, useEffect} from "react"
import axios from "axios"

const UserBookings = ({token, userId}) =>{

    const [bookings, setBookings] = useState([])
    const  [bookingError, setBookingError] = useState([])


    useEffect (()=>{
        const fetchBookings = async() =>{
            if(!token || !userId){
                return
            }
            try {
                const response = await axios.get(`http://127.0.0.1:8000/api/user/${userId}/bookings/`,
                    {
                        headers : {
                            Authorization : `Token ${token}`
                        }
                    }
                )
                console.log("Booking data = ", response.data)
                setBookings(response.data)
                console.log("Checking for user bookings = ", response.data)
            } catch (error) {
                console.log('Fetching details failed', error)
                setBookingError(
                    error.response?.data?.message
                )
            }
        }
        fetchBookings()
    },[userId, token])
    
    return(
        <div>
            {bookings.map((item)=>{
                return(
                    <div className="booking-card" key={item.id}>
                        {item.user}
                        {item.bus}
                        {item.seat}
                        {item.booking_time}
                    </div>             
                )
            })}
        </div>
    )
}

export default UserBookings