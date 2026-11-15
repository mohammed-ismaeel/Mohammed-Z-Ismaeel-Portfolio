import './ContactInfoCardStyle.css';

const ContactInfoCard = ({ image, label, value, isLtrValue }) => {
  return (
    <div className="contact-card glass-panel glow-card rounded-2xl p-4 text-start">
      <img src={image} alt="" className="shrink-0" />
      <div className="information">
        <p className="label pb-1 text-slate-400">{label}</p>
        <p
          className="vs text-white font-semibold"
          dir={isLtrValue ? "ltr" : undefined}
          style={isLtrValue ? { unicodeBidi: "isolate", textAlign: "start" } : undefined}
        >
          {value}
        </p>
      </div>
    </div>
  );
};

export default ContactInfoCard;
