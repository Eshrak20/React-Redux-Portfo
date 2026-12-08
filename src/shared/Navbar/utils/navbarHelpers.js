export const isNavItemActive = ({
  item,
  pathname,
  projectMatch,
  blogMatch,
}) => {
  return (
    pathname === item.path ||
    (item.path === "/projects" && projectMatch) ||
    (item.path === "/blogs" && blogMatch) ||
    (item.path === "/courses" && pathname.startsWith("/courses")) ||
    (item.path === "/certifications" && pathname.startsWith("/certifications"))
  );
};
