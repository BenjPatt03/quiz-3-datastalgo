import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchServices } from "../features/servicesListSlice";
import Loader from "../components/Loader";
import Message from "../components/Message";
import ServiceCard from "../components/ServiceCard";

const HomePage = () => {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.servicesList);

  useEffect(() => {
    dispatch(fetchServices());
  }, [dispatch]);

  return (
    <section className="page">
      <div className="container">
        <div className="hero">
          <div className="hero-copy">
            <h1 className="hero-title">Find HVAC Experts Fast</h1>
            <p className="hero-subtitle">
              Browse certified technicians for installation, maintenance, duct
              cleaning, thermostat upgrades, and ventilation inspections.
            </p>
          </div>
          <div className="hero-media" aria-hidden="true">
            <img
              className="hero-image"
              src="/hvac-hero.jpg"
              alt=""
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
            <div className="hero-badge">
              Trusted pros • Transparent pricing • Quick scheduling
            </div>
          </div>
        </div>
        <h2 className="page-title">Available HVAC Services</h2>
        <p className="page-subtitle">
          Compare ratings, pricing, and service duration at a glance.
        </p>
        {loading && <Loader />}
        {error && <Message type="error">{error}</Message>}
        {!loading && !error && items.length === 0 && (
          <Message type="info">No services found.</Message>
        )}
        <div className="grid">
          {items.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomePage;
