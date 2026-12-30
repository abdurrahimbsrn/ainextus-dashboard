import { render, screen } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  global.fetch = jest.fn((url) =>
    Promise.resolve({
      ok: true,
      json: () =>
        Promise.resolve(
          String(url).endsWith('/api/models')
            ? [{ id: 1, name: 'test-model', size: 1024, container: 'test', status: 'available', downloaded: true, running: false }]
            : { runningModels: 0, diskUsage: 0 }
        ),
    })
  );
});

test('lists the models returned by the server', async () => {
  render(<App />);
  expect(await screen.findByText('test-model')).toBeInTheDocument();
});
