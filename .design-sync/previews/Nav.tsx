import { Nav, ThemeToggle } from 'cascadian-design';

export const Default = () => (
  <Nav
    current="/runs"
    links={[{ href: '/runs', label: 'Runs' }, { href: '/processes', label: 'Processes' }]}
    right={<ThemeToggle />}
  />
);
