import { applyMiddleware, compose, createStore } from 'redux'
import { thunk } from 'redux-thunk'
import rootReducer from './reducers/index'

const ReactReduxDevTools =
  typeof window !== 'undefined' &&
  window.__REDUX_DEVTOOLS_EXTENSION__ &&
  window.__REDUX_DEVTOOLS_EXTENSION__()

export const store = createStore(
  rootReducer,
  compose(
    applyMiddleware(thunk),
    ...(ReactReduxDevTools ? [ReactReduxDevTools] : []),
  ),
)
