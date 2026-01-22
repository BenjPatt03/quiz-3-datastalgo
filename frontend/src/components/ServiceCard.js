import { Link } from "react-router-dom";

const getServiceImage = (service) => {
  const name = (service?.service_name || "").toLowerCase();
  if (name === "refrigerant recharge") {
    // Place your image at: frontend/public/images/refrigerant-recharge.jpg
    return "/images/refrigerant-recharge.jpg";
  }
  if (name === "duct cleaning") {
    return "https://images.unsplash.com/photo-1597007728195-3fe37f1b9f1c?auto=format&fit=crop&w=1200&q=70";
  }
  return service?.sample_image;
};

const ServiceCard = ({ service }) => {
  return (
    <Link to={`/service/${service.id}`} className="card service-card">
      <div className="card-image">
        <img
          src={getServiceImage(service)}
          alt={service.service_name}
          onError={(e) => {
            const img = e.currentTarget;
            const step = img.dataset.fallbackStep || "0";

            if (step === "0" && service?.sample_image) {
              img.dataset.fallbackStep = "1";
              img.src = service.sample_image;
              return;
            }

            img.onerror = null;
            img.src = "/images/service-placeholder.svg";
          }}
        />
      </div>
      <div className="card-body">
        <h3>{service.service_name}</h3>
        <p className="muted">{service.description}</p>
        <div className="rating">⭐ {service.rating}</div>
      </div>
    </Link>
  );
};

export default ServiceCard;
