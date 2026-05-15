import React from 'react'
import ReactDom from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { store } from './redux/store'


// 1. TanStack Query ഇമ്പോർട്ട് ചെയ്യുക
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

// 2. ഒരു ക്ലയന്റ് ഇൻസ്റ്റൻസ് ഉണ്ടാക്കുക
const queryClient = new QueryClient();

ReactDom.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* 3. QueryClientProvider കൊണ്ട് App-നെ പൊതിയുക */}
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <App />
      </Provider>
    </QueryClientProvider>
  </React.StrictMode>
)