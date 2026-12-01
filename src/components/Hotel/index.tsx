import "./styles.css";

export const Hotel = () => {
  return (
    <div id="hotel" className="container m-auto">
      <div className="flex card">
        <div className="w-full flex flex-col">
          <h1 className="mb-2">Book Your Room</h1>
          <div className="grow-1">
            <div className="hotel-name font-bold">Fake Hotel Inn</div>
            <div className="hotel-address mb-2">
              <a href="">826 Madison Court, Houston, TX 77023</a>
            </div>
            <div className="mb-2">The room block covers [TBD] - [TBD].</div>
            <div className="mb-2">Hotel room block opens [TBD].</div>
          </div>
          <div>
            <a href="" className="btn-link" style={{ display: "inline" }}>
              Reserve a Room
            </a>
          </div>
        </div>
        <div className="w-full">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d176880.26118556887!2d-95.35645691029077!3d29.798613413749315!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sus!4v1795550918952!5m2!1sen!2sus"
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
};
