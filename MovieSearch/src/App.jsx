import './App.css'

function App() {
  return (
    <>
      <Text string="Hello"/>
      <Text string="Mate"/>
    </>
  )
}
function Text({string}){
  return(
    <div>
      <p>{string}</p>
    </div>
  )
}
export default App
