import { MdWidgets, MdHistory } from "react-icons/md";
import { FaCalendarAlt } from "react-icons/fa";
import { CiSquarePlus } from "react-icons/ci";
import { FcStatistics } from "react-icons/fc";
import { IoChatbubbleEllipsesOutline } from "react-icons/io5";
import { FaPhone } from "react-icons/fa6";

const general = [
  { logo: MdWidgets, title: "Dashboard", target: "overview" },
  { logo: MdHistory, title: "History", action: "history" },
  { logo: FaCalendarAlt, title: "Calendar", target: "calendar" },
  { logo: CiSquarePlus, title: "Appointments", target: "schedule" },
  { logo: FcStatistics, title: "Statistics", target: "activity" },
];

const tools = [
  { logo: IoChatbubbleEllipsesOutline, title: "Chat" },
  { logo: FaPhone, title: "Support" },
];

export default { general, tools };
