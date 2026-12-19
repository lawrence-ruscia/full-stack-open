export const Notification = ({ message }) => {
  const { type, text } = message;
  if (text === null) {
    return null;
  }

  const notifStyle = {
    color: type === 'success' ? 'green' : 'red',
    border: '2px solid',
    borderColor: type === 'success' ? 'green' : 'red',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
    backgroundColor: 'lightgrey',
  };

  return <div style={notifStyle}>{text}</div>;
};
