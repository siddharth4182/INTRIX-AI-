import { useEffect, useState } from 'react';

export type Route =
  | 'home'
  | 'designer'
  | 'styles'
  | 'projects'
  | 'assistant'
  | 'budget'
  | 'store'
  | 'about';

const VALID: Route[] = [
  'home',
  'designer',
  'styles',
  'projects',
  'assistant',
  'budget',
  'store',
  'about',
];

function parse(): Route {
  const hash = window.location.hash.replace(/^#\/?/, '').split('?')[0];
  return VALID.find((route) => route === hash) ?? 'home';
}

export function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(parse);

  useEffect(() => {
    const onChange = () => {
      setRoute(parse());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };

    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return route;
}

export function navigate(route: Route) {
  window.location.hash = `#/${route}`;
}
