import { render, screen } from '@testing-library/react';
import { App } from 'src/App';
import * as taskSliceModule from 'src/store/taskSlice';
import { JestStoreProvider } from '../utils/JestStoreProvider';

describe('Оповещение при вополнении задачи', () => {
  it('появляется и содержит заголовок задачи', () => {
    jest
      .spyOn(taskSliceModule, 'getNotification')
      .mockReturnValue('Задача "Любая задача" завершена');

    render(<App />, {
      wrapper: JestStoreProvider,
    });

    expect(
      screen.getByText('Задача "Любая задача" завершена')
    ).toBeInTheDocument();
  });

  it('одновременно может отображаться только одно', async () => {
    jest
      .spyOn(taskSliceModule, 'getNotification')
      .mockReturnValue('Задача "Task 2" завершена');

    render(<App />, {
      wrapper: JestStoreProvider,
    });

    expect(screen.getByText('Задача "Task 2" завершена')).toBeInTheDocument();
    expect(
      screen.queryByText('Задача "Любая задача" завершена')
    ).not.toBeInTheDocument();
  });
});
