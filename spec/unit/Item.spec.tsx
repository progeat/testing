import { render, screen } from '@testing-library/react';
import { Input } from 'src/components/Input';
import { Item } from 'src/components/Item';
import { NewTaskBar } from 'src/modules/NewTaskBar';
import { JestStoreProvider } from '../utils/JestStoreProvider';

describe('Элемент списка задач', () => {
  const onChange = jest.fn();
  const onDelete = jest.fn();
  const onToggle = jest.fn();

  it('название не должно быть больше 32 символов', () => {
    render(
      <Input
        value="Пример текста превышающее количество 32-ух символов"
        onChange={onChange}
      />
    );

    const hintElement = screen.getByTestId('input-hint-text');

    expect(hintElement).toHaveTextContent(/не должна превышать 32 символа/i);
  });

  it('название не должно быть пустым', () => {
    const { getByRole } = render(<NewTaskBar />, {
      wrapper: JestStoreProvider,
    });

    const addButton = getByRole('button', { name: /добавить/i });

    expect(addButton).toBeDisabled();
  });

  it('нельзя удалять невыполненные задачи', () => {
    const task: Task = {
      id: '1',
      header: 'Task 1',
      done: false,
    };

    render(<Item {...task} onDelete={onDelete} onToggle={onToggle} />);

    const deleteButton = screen.getByRole('button');

    expect(deleteButton).toBeDisabled();
  });

  it('можно удалить выполненную задачу', () => {
    const task: Task = {
      id: '1',
      header: 'Task 1',
      done: true,
    };

    render(<Item {...task} onDelete={onDelete} onToggle={onToggle} />);

    const deleteButton = screen.getByRole('button');

    expect(deleteButton).not.toBeDisabled();
  });

  it('снапшот для не выполненной задачи', () => {
    const task: Task = {
      id: '1',
      header: 'Task 1',
      done: false,
    };

    const { container } = render(
      <Item {...task} onDelete={onDelete} onToggle={onToggle} />
    );

    expect(container).toMatchSnapshot();
  });
});
