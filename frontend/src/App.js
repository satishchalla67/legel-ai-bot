import FileUpload from './FileUpload';
import ChatBox from './ChatBox';

function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '50px' }}>
      <h1>Legal AI Assistant</h1>
      <FileUpload />
      <hr style={{ width: '100%', margin: '20px 0' }} />
      <ChatBox />
    </div>
  );
}

export default App;