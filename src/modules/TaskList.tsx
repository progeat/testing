import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Empty } from 'src/components/Empty';
import { List } from 'src/components/List';
import { deleteTask, tasksSelector, toggleTask } from 'src/store/taskSlice';

export const TaskList = () => {
  const items = useSelector(tasksSelector);
  const dispatch = useDispatch();

  const [isFilterActive, setIsFilterActive] = useState(false);

  const filteredItems = isFilterActive
    ? items.filter((item) => item.done !== true)
    : items;

  const handleDelete = (id: Task['id']) => {
    dispatch(deleteTask(id));
  };

  const handleToggle = (id: Task['id']) => {
    dispatch(toggleTask(id));
  };

  return filteredItems.length > 0 ? (
    <>
      <button onClick={() => setIsFilterActive((prev) => !prev)}>
        {isFilterActive ? 'Показать все' : 'Скрыть выполненные'}
      </button>
      <List
        items={filteredItems}
        onDelete={handleDelete}
        onToggle={handleToggle}
      />
    </>
  ) : (
    <Empty />
  );
};
