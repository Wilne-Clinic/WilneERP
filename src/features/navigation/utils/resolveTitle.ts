import { INavigation, NavigationSections } from "./metadata";

const DefaultTitle = "";

const flattenRoutes = (items: INavigation[]): INavigation[] => {
  let flatList: INavigation[] = [];

  for (const item of items) {
    flatList.push(item);
    if (item.children && item.children.length > 0) {
      flatList = flatList.concat(flattenRoutes(item.children));
    }
  }

  return flatList;
};

export const resolveTitle = (pathname: string) => {
  const allRoutes = NavigationSections.flatMap((section) => flattenRoutes(section.items));

  const matched = allRoutes.filter((route) => (
    (pathname === route.href) || pathname.startsWith(`${route.href}/`)
  ));

  if (matched.length === 0) {
    return DefaultTitle;
  }

  return matched.sort((a, b) => b.href.length - a.href.length)[0].title;
};
