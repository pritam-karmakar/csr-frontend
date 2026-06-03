import Dashboard from "../Components/Dashboard";
import Users from "../Components/Users";
import Roles from "../Components/Roles";
import RolePermissions from "../Components/RolePermissions";
import Modules from "../Components/Modules";
import SubModules from "../Components/SubModules";
import State from "../Components/State";
import Gallery from "../Components/Gallery";
import Location from "../Components/Location";
import Vertical from "../Components/Vertical";
import ProjectList from "../Components/ProjectList";
import FinancialYear from "../Components/FinancialYear";
import District from '../Components/District';
import Block from '../Components/Block';
import Grampanchayet from '../Components/Grampanchayet';
import Village from '../Components/Village';
import Area from '../Components/Area';
import Stakeholder from '../Components/Stakeholder'
import Meetings from '../Components/Meetings'
import Esg from '../Components/Esg'
import ProjectCategory from '../Components/ProjectCategory'
// import Shg from '../Components/Shg'
// import ShgDetails from '../Components/Shg/shgDetaills'
import Esgs from '../Components/Esgs';
import ImplementingPartner from '../Components/ImplementingPartner'
import Reporting from '../Components/Reporting'
import Audits from '../Components/Audits'
import SocialIncidents from '../Components/SocialIncidents'

export const routes = [
  { path: `${process.env.PUBLIC_URL}/dashboard`, Component: <Dashboard /> },
  { path: `${process.env.PUBLIC_URL}/users`, Component: <Users /> },
  { path: `${process.env.PUBLIC_URL}/roles`, Component: <Roles /> },
  { path: `${process.env.PUBLIC_URL}/modules`, Component: <Modules /> },
  { path: `${process.env.PUBLIC_URL}/sub-modules`, Component: <SubModules /> },
  { path: `${process.env.PUBLIC_URL}/role-permission`, Component: <RolePermissions /> },
  { path: `${process.env.PUBLIC_URL}/state`, Component: <State /> },
  { path: `${process.env.PUBLIC_URL}/district`, Component: <District /> },
  { path: `${process.env.PUBLIC_URL}/block`, Component: <Block /> },
  { path: `${process.env.PUBLIC_URL}/grampanchayat`, Component: <Grampanchayet /> },
  { path: `${process.env.PUBLIC_URL}/village`, Component: <Village /> },
  { path: `${process.env.PUBLIC_URL}/area`, Component: <Area /> },
  { path: `${process.env.PUBLIC_URL}/gallery`, Component: <Gallery /> },
  { path: `${process.env.PUBLIC_URL}/location`, Component: <Location /> },
  { path: `${process.env.PUBLIC_URL}/vertical`, Component: <Vertical /> },
  { path: `${process.env.PUBLIC_URL}/project-list`, Component: <ProjectList /> },
  { path: `${process.env.PUBLIC_URL}/meetings`, Component: <Meetings /> },
  { path: `${process.env.PUBLIC_URL}/esg`, Component: <Esg /> },
  { path: `${process.env.PUBLIC_URL}/stakeholder`, Component: <Stakeholder /> },
  { path: `${process.env.PUBLIC_URL}/financial-year`, Component: <FinancialYear /> },
  { path: `${process.env.PUBLIC_URL}/project_category`, Component: <ProjectCategory /> },
  // { path: `${process.env.PUBLIC_URL}/shg`, Component: <Shg /> },
  // { path: `${process.env.PUBLIC_URL}/shg/:shgId`, Component: <ShgDetails /> },
  { path: `${process.env.PUBLIC_URL}/esgs`, Component: <Esgs /> },
  { path: `${process.env.PUBLIC_URL}/implementing-partner`, Component: <ImplementingPartner /> },
  { path: `${process.env.PUBLIC_URL}/reporting`, Component: <Reporting /> },
  { path: `${process.env.PUBLIC_URL}/audits`, Component: <Audits /> },
  { path: `${process.env.PUBLIC_URL}/social-incidents`, Component: <SocialIncidents /> },
];
