
import { Provider } from 'react-redux'
import './App.css'
import { store } from './components/store/store'
import TodoList from './components/TodoList'


const App: React.FC = () => (
  <Provider store={store}>
    <div className="App">
      <TodoList />
    </div>
  </Provider>
);

export default App;