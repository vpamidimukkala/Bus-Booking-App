import {useState, useEffect} from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'

const BusSeats = ({token}) =>{

    const [bus, setBus] = useState(null)
    const [seats, setSeats] = useState([])

    const navigate = useNavigate()

    const {busId} = useParams()

    console.log('Checking Bus id number =', busId)

    useEffect(()=>{
        const fetchBusDetails = async () =>{
            try {
                const response = await axios(`http://127.0.0.1:8000/api/buses/${busId}/`)
                setBus(response.data)
                setSeats(response.data.seats || [])
            } catch (error) {
                console.log("Error in fetching Bus Deatils", error)
            }
        }
        fetchBusDetails()
    },[busId])

    const handleBook = async (seatId) =>{
        if(! token){
            alert("Please Login to Book your seats")
            navigate('/login')
            return
        }
        try {
            const response = await axios.post('http://127.0.0.1:8000/api/booking/',
                {seat : seatId},
                {
                    headers : {
                        Authorization : `Token ${token}`
                    }
                }
            )
            alert("Booking Successful")
            setSeats((prevSeats)=>
                prevSeats.map((seat)=>
                    seat.id === seatId ? {...seat, is_booked : true} : seat
                )
            )

        } catch (error) {
            alert(error.response?.data?.error || "Booking Failed") 
        }
    }

    return(
        <div>
            {bus && (
                <div>
                    <div>
                        <div>{bus.bus_name}</div>
                        <div>{bus.number}</div>
                        <div>{bus.origin}</div>
                        <div>{bus.destination}</div>
                        <div>{bus.start_time}</div>
                        <div>{bus.reach_time}</div>
                    </div>
                </div>
            )}
            <div>
                {seats.map((seat)=>{ 
                    return(
                        <div key={seat.id}>
                            <button onClick={()=>handleBook(seat.id)}
                            style={{color:seat.is_booked? 'red':'green'}}
                            >
                                Seat Number {seat.seat_number}
                            </button>
                        </div>
                    )
                 })}
            </div>
        </div>
    )
}

export default BusSeats