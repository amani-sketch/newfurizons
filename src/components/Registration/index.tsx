import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./styles.css";
import { faWarning } from "@fortawesome/free-solid-svg-icons";

export const Registration = () => {
  return (
    <div id="registration" className="container m-auto">
      <div className="reg-banner card">
        <div>
          <FontAwesomeIcon icon={faWarning} className="mr-2" />
          <em>
            Register now to take advantage of early bird pricing! Early bird
            pricing ends [TBD].
          </em>
        </div>
      </div>

      <div className="text-center my-8">
        <a href="" id="reg-banner-link">
          Register Now via [regsite]
        </a>
      </div>

      <div className="tiers flex space-x-4">
        {baseTiers.map((t) => (
          <div className="tier card">
            <div className="name">{t.name}</div>
            <div className="price">{t.price}</div>
            <div className="info">{t.info}</div>
          </div>
        ))}
      </div>
      <div className="tiers flex space-x-4">
        {specialTiers.map((t) => (
          <div className="tier card">
            <div className="name">{t.name}</div>
            <div className="price">{t.price}</div>
            <div className="info">{t.info}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

const baseTiers = [
  {
    name: "Attendee",
    price: "$65",
    info: (
      <ul>
        <li>one</li>
        <li className="line-through">two</li>
        <li className="line-through">three</li>
      </ul>
    ),
  },
  {
    name: "Sponsor",
    price: "$120",
    info: (
      <ul>
        <li>one</li>
        <li>two</li>
        <li className="line-through">three</li>
      </ul>
    ),
  },
  {
    name: "Super Sponsor",
    price: "$180",
    info: (
      <ul>
        <li>one</li>
        <li>two</li>
        <li>three</li>
      </ul>
    ),
  },
];
const specialTiers = [
  {
    name: "Lifetime Sponsor",
    price: "$1,500",
    info: (
      <ul>
        <li>one</li>
        <li>two</li>
        <li>three</li>
      </ul>
    ),
  },
  {
    name: "Founder",
    price: "$2,000",
    info: (
      <ul>
        <li>one</li>
        <li>two</li>
        <li>three</li>
        <li>four</li>
      </ul>
    ),
  },
];
