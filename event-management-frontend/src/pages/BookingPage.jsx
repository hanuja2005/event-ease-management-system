import { useParams } from "react-router-dom";

function BookingPage() {
  const { eventId } = useParams();
  return (
    <h1 className="text-2xl text-center mt-20">
      🎟️ Booking Page for Event ID: {eventId}
    </h1>
  );
}

export default BookingPage;
