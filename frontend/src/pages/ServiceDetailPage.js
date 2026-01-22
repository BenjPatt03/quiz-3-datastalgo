import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";
import { fetchServiceDetail } from "../features/serviceDetailSlice";
import Loader from "../components/Loader";
import Message from "../components/Message";

const getServiceImage = (service) => {
  const name = (service?.service_name || "").toLowerCase();
  if (name === "refrigerant recharge") {
    // Place your image at: frontend/public/images/refrigerant-recharge.jpg
    return "/images/refrigerant-recharge.jpg";
  }
  if (name === "duct cleaning") {
    return "https://images.unsplash.com/photo-1597007728195-3fe37f1b9f1c?auto=format&fit=crop&w=1600&q=70";
  }
  return service?.sample_image;
};

const ServiceDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);
  const { item, loading, error } = useSelector((state) => state.serviceDetail);

  useEffect(() => {
    if (token) {
      dispatch(fetchServiceDetail(id));
    }
  }, [dispatch, id, token]);

  if (!token) {
    return (
      <section className="page">
        <div className="container">
          <Message type="warning">
            Please <Link to="/login">log in</Link> to view service details.
          </Message>
        </div>
      </section>
    );
  }

  return (
    <section className="page">
      <div className="container">
        <Link className="back-link" to="/">
          ← Back to services
        </Link>
        {loading && <Loader />}
        {error && <Message type="error">{error}</Message>}
        {item && (
          <div className="detail-card">
            <div className="detail-image">
              <img
                src={getServiceImage(item)}
                alt={item.service_name}
                onError={(e) => {
                  const img = e.currentTarget;
                  const step = img.dataset.fallbackStep || "0";

                  if (step === "0" && item?.sample_image) {
                    img.dataset.fallbackStep = "1";
                    img.src = item.sample_image;
                    return;
                  }

                  img.onerror = null;
                  img.src = "/images/service-placeholder.svg";
                }}
              />
            </div>
            <div className="detail-body">
              <h1>{item.service_name}</h1>
              <p>{item.description}</p>
              <div className="detail-grid">
                <div>
                  <span className="label">Rating</span>
                  <strong>⭐ {item.rating}</strong>
                </div>
                <div>
                  <span className="label">Price</span>
                  <strong>${item.price}</strong>
                </div>
                <div>
                  <span className="label">Duration</span>
                  <strong>{item.duration_of_service}</strong>
                </div>
                <div>
                  <span className="label">Expert</span>
                  <strong>{item.name_of_the_expert}</strong>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ServiceDetailPage;
