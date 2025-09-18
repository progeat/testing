import { configureStore } from '@reduxjs/toolkit';
import { render, screen } from '@testing-library/react';
import ue from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { TaskList } from 'src/modules/TaskList';
import taskListReducer from 'src/store/taskSlice';

const userEvent = ue.setup({
  advanceTimers: jest.advanceTimersByTime,
});

describe('Список задач', () => {
  const tasks = [
    { id: '1', header: 'task 1', done: true },
    { id: '2', header: 'task 2', done: false },
    { id: '3', header: 'task 3', done: false },
  ];

  const renderTaskListWithPreloadedData = (preloadedState: any) => {
    const store = configureStore({
      reducer: { taskList: taskListReducer },
      preloadedState: {
        taskList: { list: preloadedState, notification: '' },
      },
    });

    return {
      ...render(
        <Provider store={store}>
          <TaskList />
        </Provider>
      ),
    };
  };

  beforeEach(() => {
    jest.useFakeTimers();
  });

  // не содержит выполненные задачи
  // после нажатия на кнопку фильтрации
  it('с включенным фильтром', async () => {
    renderTaskListWithPreloadedData(tasks);

    expect(screen.getAllByRole('listitem')).toHaveLength(3);

    const filterButton = screen.getByRole('button', {
      name: /Скрыть выполненные/i,
    });

    expect(filterButton).toBeInTheDocument();

    await userEvent.click(filterButton);

    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });

  // показывает как выполненные, так и не выполненные задачи
  // после повторного нажатия на кнопку фильтрации
  it('с выключенным фильтром', async () => {
    renderTaskListWithPreloadedData(tasks);

    expect(screen.getAllByRole('listitem')).toHaveLength(3);

    const filterButton = screen.getByRole('button', {
      name: /Скрыть выполненные/i,
    });

    expect(filterButton).toBeInTheDocument();

    await userEvent.dblClick(filterButton);

    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });

  it('с отсутствием задач', () => {
    renderTaskListWithPreloadedData([]);

    const emptyElement = screen.getByText(/Вы пока не создали/i);

    expect(emptyElement).toBeInTheDocument();
    expect(screen.queryAllByRole('listitem')).toHaveLength(0);
  });
});
