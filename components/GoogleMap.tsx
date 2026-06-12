export default function GoogleMap() {
  return (
    <div className="overflow-hidden rounded-sm w-full h-[450px]">
      <iframe
        src="https://maps.google.com/maps?q=Dunstelkinger+Hauptstra%C3%9Fe+1,+89561+Dischingen&output=embed"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        loading="lazy"
        title="Standort Bauunternehmung Karl Pappe – Dunstelkinger Hauptstraße 1, 89561 Dischingen"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
