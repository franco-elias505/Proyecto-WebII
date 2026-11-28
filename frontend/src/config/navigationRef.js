let navigation = null;

export function setNavigation(navigate) {
  navigation = navigate;
  return () => {
    if (navigation === navigate) navigation = null;
  };
}
export const navigateTo = (path, options) => navigation?.(path, options);
