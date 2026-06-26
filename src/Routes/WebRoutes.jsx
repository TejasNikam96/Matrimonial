import { Routes, Route } from "react-router-dom";

import Main from "../component/Main";
import Layout from "../component/Layout";
import Rules from "../component/NavbarMenus/Rules";
import Registration from "../component/NavbarMenus/Registration";
import MatchingSearch from "../component/NavbarMenus/MatchinSearch";
import SingleIdSearch from "../component/NavbarMenus/SingleIdSearch";
import UnmarriedGrooms from "../component/Profile/UnmarriedGrooms";
import UnmarriedBrides from "../component/Profile/UnmarriedBrides";
import DivorcedGrooms from "../component/Profile/DivorsedGrooms";
import DivorcedBrides from "../component/Profile/DivorsedBridals";
import Login from "../component/Login/Login";
import Renewal from "../component/Login/Renewal";
import ContactUs from "../component/ContactUs";
import ProfileDetails from "../component/Profile/ProfileDetails";


function WebRoutes(){

return(
 <Routes>

   <Route path="/" element={<Layout />}>

      <Route index element={<Main />} />

    <Route path="rules" element={<Rules />} />
    <Route path="registration" element={<Registration />} />
     <Route path="search/matching" element={<MatchingSearch />} />
      <Route path="search/single-id" element={<SingleIdSearch />} />

      <Route path ="profile/unmarried-grooms" element ={<UnmarriedGrooms/>} />
      <Route path ="profile/unmarried-brides" element ={<UnmarriedBrides/>} />
      <Route path ="profile/divorsed/grooms" element ={<DivorcedGrooms/>} />
       <Route path ="profile/divorsed/brides" element ={<DivorcedBrides/>} />
       <Route path ="/login" element ={<Login/>} />
       <Route path ="/renewal" element ={<Renewal/>} />
       <Route path ="/contact-us" element ={<ContactUs/>} />
        <Route path ="/profile-details" element ={<ProfileDetails/>} />

   </Route>

 </Routes>
)

}

export default WebRoutes;