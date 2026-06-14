import Container from '../components/layout/Container';
import TaskInput from '../features/todos/components/TaskInput';
import TaskFilters from '../features/todos/components/TaskFilters';
import TaskList from '../features/todos/components/TaskList';

export default function Home() {
  return (
    <Container className="py-4 xs:py-5 sm:py-6 md:py-8 lg:py-10">
      <h2 className="text-lg xs:text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-3 xs:mb-4 sm:mb-6 lg:mb-8">
        All Tasks
      </h2>
      <TaskInput />
      <TaskFilters />
      <TaskList />
    </Container>
  );
}
