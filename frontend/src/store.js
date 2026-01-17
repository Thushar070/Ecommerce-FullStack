import {createStore,combineReducers,applyMiddleware} from 'redux'
import {thunk} from 'redux-thunk'
import {productListReducer} from './reducers/productReducers'
import {cartReducer} from './reducers/cartReducers'

const reducer=combineReducers({
  productList:productListReducer,
  cart:cartReducer
})

const store=createStore(reducer,applyMiddleware(thunk))

export default store
