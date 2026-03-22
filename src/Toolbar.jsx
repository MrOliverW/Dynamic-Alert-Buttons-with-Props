import AlertButton from './AlertButton';

// Defining the data array OUTSIDE the component
const buttons = [
  { id: 0, message: 'Downloading!', label: 'Download File' },
  { id: 2, message: 'Sharing!', label: 'Share Document' },
  { id: 3, message: 'Deleting!', label: 'Delete Item' },
  { id: 4, message: 'Saving!', label: 'Save Progress' },
];

function Toolbar() {
  return (
    <div className="toolbar" style={{ display: 'flex', gap: '10px', padding: '20px' }}>
      {/*  Using .map() to render the components dynamically */}
      {buttons.map((button) => (
        <AlertButton 
          key={button.id} 
          message={button.message}
        >
          {button.label}
        </AlertButton>
      ))}
    </div>
  );
}

export default Toolbar;