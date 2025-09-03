import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

export const socialLinks = [
  {
    id: 1,
    name: "Facebook",
    url: "https://facebook.com",
    Icon: FaFacebookF, // notice uppercase Icon (not JSX)
  },
  {
    id: 2,
    name: "Twitter",
    url: "https://twitter.com",
    Icon: FaTwitter,
  },
  {
    id: 3,
    name: "LinkedIn",
    url: "https://linkedin.com",
    Icon: FaLinkedinIn,
  },
  {
    id: 4,
    name: "Instagram",
    url: "https://instagram.com",
    Icon: FaInstagram,
  },
];

export const navLinks = [
  { title: 'Home',id: "home", },
  { title: 'About', id: "about", },
  { title: 'Blog', id: "blog", },
  { title: 'Contact', id: "contact", },
   { title: 'Merch', id: "merch", },
  { title: 'Membership', id: "Membership", },
];