export default function RouteMap() {
  // Fußweg-Route in Google Maps: U-Bahn Zippererstraße → Soul Hub (Simmeringer Hauptstraße 56, 1110 Wien)
  const src =
    "https://maps.google.com/maps?saddr=U-Bahn+Zippererstraße,+1110+Wien&daddr=Simmeringer+Hauptstraße+56,+1110+Wien&dirflg=w&output=embed";

  return (
    <iframe
      title="Route von U-Bahn Zippererstraße zum Soul Hub"
      src={src}
      className="h-full w-full"
      style={{ border: 0 }}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  );
}