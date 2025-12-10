import myImage from './assets/filters_quality.png';

function ImageComponent() {
  return (
    <div>
      <img src={myImage} alt="Demo" />
    </div>
  );
}
function App() {
  return (
    <div>
      <h1>Hello React!</h1>
      <ImageComponent />
    </div>
  );
}

export default App;
