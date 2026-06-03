import { Link } from "react-router-dom";
import { NavLink } from "reactstrap";
import { ChevronDown } from 'react-feather'
import { LI, UL } from "../../../AbstractElements";
import {Href} from "../../../Constant"
const Appliacation = () => {
  return (
    <LI attrLI={{ className: "onhover-dropdown" }}>
      <span className="f-w-600">Application</span>
      <span><ChevronDown className="middle" /></span>
      <UL attrUL={{ className: "onhover-show-div left-dropdown" }}>
        <LI attrLI={{ className: "flyout-right" }}>
          <NavLink href={Href}>Project </NavLink>
          <UL>
            <LI><Link to={Href}>Project List</Link></LI>
            <LI><Link to={Href}>Project Create</Link></LI>
          </UL>
        </LI>
        <LI><NavLink>File manager</NavLink></LI>
        <LI attrLI={{ className: "flyout-right" }}>
          <NavLink href={Href}> Ecommerce</NavLink>
          <UL>
            <LI><Link to={Href}>Product</Link></LI>
            <LI><Link to={Href}>Product Page</Link></LI>
            <LI><Link to={Href}> Product List</Link></LI>
            <LI><Link to={Href}> Payment Details</Link></LI>
            <LI><Link to={Href}> Order History</Link></LI>
            <LI><Link to={Href}>Invoice</Link></LI>
            <LI><Link to={Href}>Cart</Link></LI>
            <LI><Link to={Href}> Wishlist</Link></LI>
            <LI><Link to={Href}> Checkout</Link></LI>
            <LI><Link to={Href}> Pricing </Link></LI>
          </UL>
        </LI>
        <LI attrLI={{ className: "flyout-right" }}>
          <NavLink href={Href}> Email</NavLink>
          <UL>
            <LI><Link to={Href}>Mail Inbox</Link></LI>
            <LI><Link to={Href}>Read Mail</Link></LI>
            <LI><Link to={Href}>Compose</Link></LI>
          </UL>
        </LI>
        <LI attrLI={{ className: "flyout-right" }}>
          <NavLink href={Href}>Chat </NavLink>
            <UL>
              <LI><Link to={Href}>Chat App</Link></LI>
              <LI><Link to={Href}>Video Chat</Link></LI>
            </UL>
        </LI>
        <LI attrLI={{ className: "flyout-right" }}>
          <NavLink href={Href}>Users</NavLink>
          <UL>
            <LI><Link to={Href}>User Profile</Link></LI>
            <LI><Link to={Href}>Users Edit</Link></LI>
            <LI><Link to={Href}>User Cards</Link></LI>
          </UL>
        </LI>
        <LI><Link to={Href}>Bookmarks</Link></LI>
        <LI><Link to={Href}>Contacts</Link></LI>
        <LI><Link to={Href}>Social App</Link>
        </LI>
      </UL>
    </LI>
  );
};

export default Appliacation;
