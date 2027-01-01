import { FaTooth, FaEye, FaHeart } from "react-icons/fa";
import { FaUserDoctor } from "react-icons/fa6";
import { LuBicepsFlexed } from "react-icons/lu";
import { BiInjection } from "react-icons/bi";
import { addDays } from "../utils/date";

export const appointmentTypes = {
  dentist: { label: "Dentist", icon: FaTooth, doctor: "Dr. Cameron Williamson" },
  physio: { label: "Physiotherapy", icon: LuBicepsFlexed, doctor: "Dr. Kevin Jones" },
  checkup: { label: "Health checkup", icon: BiInjection, doctor: "Dr. Priya Sharma" },
  eye: { label: "Ophthalmologist", icon: FaEye, doctor: "Dr. Anita Rao" },
  cardio: { label: "Cardiologist", icon: FaHeart, doctor: "Dr. James Carter" },
  neuro: { label: "Neurologist", icon: FaUserDoctor, doctor: "Dr. Sara Khan" },
};

const samples = [
  [-2, "checkup", "10:00", "10:30"],
  [-1, "eye", "12:00", "12:30"],
  [0, "dentist", "09:00", "11:00"],
  [0, "physio", "11:00", "12:00"],
  [1, "checkup", "11:00", "11:30"],
  [1, "eye", "14:00", "14:45"],
  [3, "cardio", "12:00", "13:00"],
  [3, "neuro", "16:00", "17:00"],
  [6, "physio", "10:00", "11:00"],
  [9, "dentist", "15:00", "15:30"],
];

export const sampleAppointments = (today) =>
  samples.map(([offset, type, start, end], i) => ({
    id: `sample-${i}`,
    date: addDays(today, offset),
    type,
    start,
    end,
    doctor: appointmentTypes[type].doctor,
  }));