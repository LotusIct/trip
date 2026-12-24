import { act, render, screen, fireEvent, within } from '@testing-library/react';
import App from './App';

function navigate(route) {
  act(() => {
    window.history.replaceState(null, '', '#' + route);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });
}

beforeEach(() => {
  window.history.replaceState(null, '', '#/');
  jest.spyOn(window, 'scrollTo').mockImplementation(() => {});
});
afterEach(() => jest.restoreAllMocks());

test('deep-links to itinerary and preserves an edited budget between routes', () => {
  window.history.replaceState(null, '', '#/roteiros/litoral');
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Pausa no litoral');
  expect(screen.getAllByRole('listitem')).toHaveLength(4);
  fireEvent.click(screen.getByRole('button', { name: 'Usar roteiro no orçamento' }));
  navigate('/orcamento');
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Orçamento de viagem');
  expect(screen.getByText('R$ 1.300,00')).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('Noites'), { target: { value: '1' } });
  expect(screen.getByText('R$ 700,00')).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('Hospedagem por noite (R$)'), { target: { value: '300' } });
  expect(screen.getByText('R$ 780,00')).toBeInTheDocument();
  navigate('/roteiros/litoral');
  fireEvent.click(screen.getByRole('button', { name: 'Selecionado no orçamento' }));
  navigate('/orcamento');
  expect(screen.getByText('R$ 780,00')).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('Noites'), { target: { value: '0' } });
  expect(screen.getByRole('status')).toHaveTextContent('Informe noites entre 1 e 30');
  fireEvent.click(screen.getByRole('button', { name: 'Restaurar valores de exemplo' }));
  expect(screen.getByText('R$ 1.300,00')).toBeInTheDocument();
});

test('compares shortlisted scenarios and handles no selections', () => {
  render(<App />);
  navigate('/roteiros');
  fireEvent.click(screen.getByRole('checkbox', { name: 'Comparar Refúgio na serra' }));
  navigate('/comparar');
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Comparar roteiros');
  expect(screen.getByRole('status')).toHaveTextContent('2 roteiros selecionados');
  expect(screen.getByRole('heading', { name: 'Pausa no litoral' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('checkbox', { name: 'Pausa no litoral' }));
  fireEvent.click(screen.getByRole('checkbox', { name: 'Fim de semana no interior' }));
  expect(screen.getByRole('heading', { name: 'Nenhum roteiro selecionado' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('checkbox', { name: 'Refúgio na serra' }));
  expect(screen.getByRole('status')).toHaveTextContent('1 roteiro selecionado');
  navigate('/roteiros');
  expect(screen.getByRole('checkbox', { name: 'Comparar Refúgio na serra' })).toBeChecked();
});

test('tracks checklist across pages and resets all temporary planning state', () => {
  render(<App />);
  navigate('/checklist');
  const items = screen.getAllByRole('checkbox');
  fireEvent.click(items[0]);
  fireEvent.click(items[1]);
  expect(screen.getByRole('progressbar')).toHaveAttribute('value', '2');
  navigate('/');
  expect(screen.getByText(/2 de 6 itens concluídos nesta sessão/)).toBeInTheDocument();
  navigate('/checklist');
  expect(screen.getByRole('progressbar')).toHaveAttribute('value', '2');
  fireEvent.click(screen.getByRole('button', { name: 'Reiniciar planejamento' }));
  expect(screen.getByRole('progressbar')).toHaveAttribute('value', '0');
  navigate('/orcamento');
  expect(screen.getByText('R$ 795,00')).toBeInTheDocument();
});

test('navigation exposes unique routes, accessible current page and recovery', () => {
  const { container } = render(<App />);
  const nav = screen.getByRole('navigation', { name: 'Navegação principal' });
  expect(within(nav).getByRole('link', { name: 'Checklist' })).toHaveAttribute('href', '#/checklist');
  expect(within(nav).getByRole('link', { name: 'Início' })).toHaveAttribute('aria-current', 'page');
  navigate('/sobre');
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Sobre o Patas pelo Brasil');
  expect(within(nav).getByRole('link', { name: 'Sobre' })).toHaveAttribute('aria-current', 'page');
  expect(document.title).toContain('Sobre o projeto');
  expect(screen.getByRole('main')).toHaveFocus();
  expect(screen.getByText(/Todos os roteiros e valores iniciais são fictícios/)).toBeInTheDocument();
  navigate('/roteiros/inexistente');
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Página não encontrada');
  expect(screen.getAllByRole('link', { name: 'Voltar ao início' })[0]).toHaveAttribute('href', '#/');
  expect(container.querySelector('form, img, video, audio, iframe')).toBeNull();
});
