import {
    FolderOpen,
    GraduationCap,
    BadgeCheck,
    Home,
    Info,
    Mail,
    MessageSquare,
    Newspaper,
} from "lucide-react";

export const navItems = [
  {
    label: "Home",
    path: "/",
    icon: Home,
  },
  {
    label: "About",
    path: "/about",
    icon: Info,
  },
  {
    label: "Projects",
    path: "/projects",
    icon: FolderOpen,
  },
  {
    label: "Courses",
    path: "/courses",
    icon: GraduationCap,
  },
  {
    label: "Certifications",
    path: "/certifications",
    icon: BadgeCheck,
  },
  {
    label: "Testimonial",
    path: "/testimonial",
    icon: MessageSquare,
  },
  {
    label: "Contact",
    path: "/contact",
    icon: Mail,
  },
  {
    label: "Blogs",
    path: "/blogs",
    icon: Newspaper,
  },
];
