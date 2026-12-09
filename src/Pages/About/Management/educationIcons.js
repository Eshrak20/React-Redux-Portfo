import {
  FaGraduationCap,
  FaLaptopCode,
  FaSchool,
  FaUniversity,
} from "react-icons/fa";
import { SiCodeforces, SiLaravel } from "react-icons/si";

export const educationIcons = {
  FaUniversity,
  FaSchool,
  FaGraduationCap,
  FaLaptopCode,
  SiLaravel,
  SiCodeforces,
};

export const getEducationPeriod = ({ start_year: startYear, end_year: endYear }) =>
  `${startYear ?? ""} - ${endYear ?? "Present"}`;
