import { afterEach, expect, test } from 'vitest';
import { cleanup, render, screen } from '@testing-library/svelte';
import Header from './Header.svelte';
afterEach(cleanup);
test('la cabecera mantiene inicio y tema sin menús duplicados', () => {
  const { container } = render(Header);
  expect(screen.getByRole('link',{name:'ReinierTutoriales, inicio'}).getAttribute('href')).toBe('/');
  expect(screen.getByRole('radiogroup',{name:'Tema de apariencia'})).toBeTruthy();
  expect(container.querySelector('nav,details')).toBeNull();
});
