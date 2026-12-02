import './App.css'
import OnChange from './components/OnChange'
import OnClick from './components/OnClick'
import OnSubmit from './components/OnSubmit'
import OnKeyDown from './components/OnKeyDown'
import products from './data/products'


function App() {
  return (
    <>
      <OnChange products={products} />
      <OnSubmit />
      <OnKeyDown />
      <OnClick />
    </>
  );
}

export default App