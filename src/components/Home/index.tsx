import { Link } from "react-router";
import "./styles.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendar,
  faHotel,
  faIdCardClip,
} from "@fortawesome/free-solid-svg-icons";
import tgIcon from "../../assets/tg.webp";
import xIcon from "../../assets/x.svg";
import bskyIcon from "../../assets/bsky.webp";

export const Home = () => {
  return (
    <div id="home">
      <div className="banner">
        <div className="container m-auto">
          <h1>New Furizons</h1>
          <p>A premier furry convention held [TBD] - [TBD] in Houston, TX</p>
        </div>
      </div>
      <div className="container m-auto">
        <section className="card-container mt-16 flex gap-4">
          {cards.map((c) => (
            <div className="card  flex flex-col">
              <div className="card-icon">{c.icon}</div>
              <h3 className="card-title font-bold">{c.title}</h3>
              <p className="card-body grow my-4">{c.body}</p>
              <div className="text-center">
                <Link to={c.link.url} className="card-link btn-link btn-gold">
                  {c.link.text}
                </Link>
              </div>
            </div>
          ))}
        </section>
        <section className="my-4">
          <div id="contact" className="card">
            <h2>Contact</h2>
            <p className="mb-4">
              Want to stay up to date on all the latest New Furizons news? Check
              out our social media links below!
            </p>
            <div className="flex">
              <a href="https://t.me/newfurizons" className="contact-link">
                <img src={tgIcon} />
                https://t.me/newfurizons
              </a>
              <a href="https://x.com/furizons" className="contact-link">
                <img src={xIcon} />
                https://x.com/furizons
              </a>
              <a href="" className="contact-link">
                <img src={bskyIcon} />
                Coming Soon
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

const cards = [
  {
    title: "Registration",
    icon: <FontAwesomeIcon icon={faIdCardClip} />,
    body: "Register early to take advantage of limited time pricing! ",
    link: {
      url: "/registration",
      text: "Register",
    },
  },
  {
    title: "Hotel",
    icon: <FontAwesomeIcon icon={faHotel} />,
    body: "Our room block is expected to open [TBD].",
    link: {
      url: "/hotel",
      text: "Book a Room",
    },
  },
  {
    title: "Events",
    icon: <FontAwesomeIcon icon={faCalendar} />,
    body: <p>New Furizons promises three days of fabulous furry fun!</p>,
    link: {
      url: "/events",
      text: "Browse Events",
    },
  },
];
