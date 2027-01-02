import { BsFillLungsFill } from "react-icons/bs";
import { FaTooth, FaHeart } from "react-icons/fa6";
import { LuBone } from "react-icons/lu";

const healthData = [
  {
    id: "heart", title: "Heart", icon: FaHeart, x: 55, y: 24, checkedDaysAgo: 4,
    score: { week: 92, month: 89 },
    note: "Resting heart rate 68 bpm. Blood pressure in the normal range.",
  },
  {
    id: "lungs", title: "Lungs", icon: BsFillLungsFill, x: 43, y: 22, checkedDaysAgo: 6, card: true,
    score: { week: 58, month: 64 },
    note: "Oxygen saturation 95%. A follow-up breathing test is advised.",
  },
  {
    id: "teeth", title: "Teeth", icon: FaTooth, x: 50, y: 10.5, checkedDaysAgo: 2, card: true,
    score: { week: 88, month: 85 },
    note: "No new cavities. Next cleaning due this month.",
  },
  {
    id: "bone", title: "Bone", icon: LuBone, x: 43.5, y: 73, checkedDaysAgo: 9, card: true,
    score: { week: 72, month: 76 },
    note: "Mild knee stiffness. Continue physiotherapy.",
  },
];

export const statusFor = (score) => {
  if (score >= 80) return { label: "Good", color: "#15803d" };
  if (score >= 65) return { label: "Fair", color: "#e08a00" };
  return { label: "Needs check", color: "#a52a2a" };
};

export default healthData;